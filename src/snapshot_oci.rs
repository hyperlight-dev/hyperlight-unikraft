// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

use std::fs::File;
use std::io::Read;
use std::path::{Path, PathBuf};

use hyperlight_host::new_error;
use serde_json::Value;
use sha2::{Digest, Sha256};

use crate::Result;

pub(crate) const STATE_MEDIA: &str = "application/vnd.hyperlight.unikraft.command-state.v1+json";
pub(crate) const GUEST_MEDIA: &str = "application/vnd.hyperlight.unikraft.guest-manifest.v1+json";
pub(crate) const MANIFEST_MEDIA: &str = "application/vnd.oci.image.manifest.v1+json";
pub(crate) const TAG: &str = "org.opencontainers.image.ref.name";
pub(crate) const JSON_LIMIT: usize = 1024 * 1024;

pub(crate) fn digest(bytes: &[u8]) -> String {
    Sha256::digest(bytes)
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

pub(crate) fn read_bounded(path: &Path, limit: usize) -> Result<Vec<u8>> {
    let mut bytes = Vec::new();
    File::open(path)
        .and_then(|file| {
            file.take((limit as u64).saturating_add(1))
                .read_to_end(&mut bytes)
        })
        .map_err(|error| new_error!("read snapshot file {:?}: {}", path, error))?;
    check_size(&bytes, limit)?;
    Ok(bytes)
}

pub(crate) fn check_size(bytes: &[u8], limit: usize) -> Result<()> {
    if bytes.len() > limit {
        return Err(new_error!(
            "snapshot artifact of {} bytes exceeds the {} byte limit",
            bytes.len(),
            limit
        )
        .into());
    }
    Ok(())
}

pub(crate) fn parse_json(bytes: &[u8]) -> Result<Value> {
    serde_json::from_slice(bytes)
        .map_err(|error| new_error!("decode snapshot JSON: {}", error).into())
}

pub(crate) fn blob_path(dir: &Path, descriptor: &Value) -> Result<PathBuf> {
    let hex = descriptor["digest"]
        .as_str()
        .and_then(|s| s.strip_prefix("sha256:"))
        .filter(|s| {
            s.len() == 64
                && s.bytes()
                    .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
        })
        .ok_or_else(|| new_error!("invalid snapshot blob digest"))?;
    Ok(dir.join("blobs/sha256").join(hex))
}

pub(crate) fn read_blob(dir: &Path, descriptor: &Value, limit: Option<usize>) -> Result<Vec<u8>> {
    let size = descriptor["size"]
        .as_u64()
        .and_then(|n| usize::try_from(n).ok())
        .filter(|n| limit.is_none_or(|limit| *n <= limit))
        .ok_or_else(|| new_error!("invalid or oversized snapshot blob descriptor"))?;
    let bytes = read_bounded(&blob_path(dir, descriptor)?, size)?;
    if bytes.len() != size || descriptor["digest"] != format!("sha256:{}", digest(&bytes)) {
        return Err(new_error!("snapshot blob size or checksum mismatch").into());
    }
    Ok(bytes)
}

pub(crate) fn read_index(dir: &Path) -> Result<Value> {
    let marker = parse_json(&read_bounded(&dir.join("oci-layout"), JSON_LIMIT)?)?;
    if marker["imageLayoutVersion"] != "1.0.0" {
        return Err(new_error!("unsupported OCI layout version").into());
    }
    let index = parse_json(&read_bounded(&dir.join("index.json"), JSON_LIMIT)?)?;
    if index["schemaVersion"] != 2 || !index["manifests"].is_array() {
        return Err(new_error!("invalid snapshot OCI index").into());
    }
    Ok(index)
}

pub(crate) fn tagged(index: &Value, tag: &str) -> Result<usize> {
    let manifests = index["manifests"]
        .as_array()
        .ok_or_else(|| new_error!("invalid snapshot index manifests"))?;
    let mut matching = manifests
        .iter()
        .enumerate()
        .filter(|(_, d)| d["annotations"][TAG] == tag);
    match (matching.next(), matching.next()) {
        (Some((i, _)), None) => Ok(i),
        _ => Err(new_error!("snapshot tag {:?} must identify exactly one manifest", tag).into()),
    }
}

pub(crate) fn read_manifest(dir: &Path, descriptor: &Value) -> Result<Value> {
    if descriptor["mediaType"] != MANIFEST_MEDIA {
        return Err(new_error!("unsupported snapshot manifest media type").into());
    }
    let manifest = parse_json(&read_blob(dir, descriptor, Some(JSON_LIMIT))?)?;
    if manifest["schemaVersion"] != 2 || !manifest["layers"].is_array() {
        return Err(new_error!("invalid snapshot OCI manifest").into());
    }
    Ok(manifest)
}

/// Detect command extensions before the raw loader rejects their media types.
pub(crate) fn is_command(dir: &Path, tag: &str) -> Result<bool> {
    let index = read_index(dir)?;
    let manifest = read_manifest(dir, &index["manifests"][tagged(&index, tag)?])?;
    Ok(manifest["layers"]
        .as_array()
        .unwrap()
        .iter()
        .any(|d| d["mediaType"] == STATE_MEDIA || d["mediaType"] == GUEST_MEDIA))
}
