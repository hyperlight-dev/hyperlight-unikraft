// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.
mod common;

use std::path::PathBuf;

use common::{require_rootfs, temp_dir};
use hyperlight_unikraft::{Exec, NetworkPolicy, SandboxBuilder};

// ── Agent (full) tests ───────────────────────────────────────────

#[tokio::test]
async fn agent_hello() {
    let rootfs = require_rootfs("agent");
    let script = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("examples/agent/hello.py");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(1536)
        .boot()
        .unwrap();
    sandbox.run(Exec::File(script)).await.unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("Hello from the Hyperlight agent"),
        "expected agent hello.py output, got: {output:?}",
    );
}

#[tokio::test]
async fn agent_data_science() {
    let rootfs = require_rootfs("agent");
    let script = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("examples/agent/data_science.py");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(1536)
        .boot()
        .unwrap();
    sandbox.run(Exec::File(script)).await.unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("slope") && output.contains("sklearn"),
        "expected data_science.py to run, got: {output:?}",
    );
}

/// A shell pipeline and its timeout: the commands an agent runs through
/// `sh -c`, killed with their process group when they overrun.
#[tokio::test]
async fn agent_shell_pipelines_and_group_kill() {
    let rootfs = require_rootfs("agent");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(1536)
        .boot()
        .unwrap();
    sandbox
        .run(
            r#"
import os, signal, subprocess, threading, time
threading.Thread(target=lambda: None).start()
r = subprocess.run("seq 1 100 | grep 7 | wc -l", shell=True, capture_output=True, text=True)
print("pipeline", r.stdout.strip())
p = subprocess.Popen(["/bin/sh", "-c", "sleep 30 & sleep 30"], start_new_session=True)
time.sleep(0.2)
t0 = time.monotonic()
os.killpg(p.pid, signal.SIGKILL)
print("killed", p.wait(), time.monotonic() - t0 < 5)
"#,
        )
        .await
        .unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("pipeline 19") && output.contains("killed -9 True"),
        "expected the pipeline to run and the group to die, got: {output:?}",
    );
}

#[tokio::test]
async fn agent_shell_subprocess() {
    let rootfs = require_rootfs("agent");
    let script = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("examples/agent/shell_commands.py");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(1536)
        .boot()
        .unwrap();
    sandbox.run(Exec::File(script)).await.unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("Hello from hush shell!"),
        "expected shell_commands.py to run, got: {output:?}",
    );
}

#[tokio::test]
async fn first_socket_in_child_releases_captured_pipes() {
    let mut sandbox = SandboxBuilder::from_initrd(require_rootfs("agent"))
        .scratch_mb(1536)
        .network(NetworkPolicy::AllowAll)
        .boot()
        .unwrap();
    sandbox
        .run(
            r#"
import subprocess, sys
r = subprocess.run(
    [sys.executable, "-c", "import socket; socket.socket().close(); print('done')"],
    # A child that hangs never returns; one that works takes under a second
    # on most hosts, and up to two minutes on the nested-virt Linux arm64
    # runner (#288).
    capture_output=True, text=True, check=True, timeout=300,
)
print(r.stdout.strip())
"#,
        )
        .await
        .unwrap();
    assert_eq!(sandbox.drain_output().trim(), "done");
}

#[tokio::test]
async fn agent_ssl_available() {
    let rootfs = require_rootfs("agent");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(1536)
        .boot()
        .unwrap();
    sandbox
        .run(
            r#"
import ssl
print(f'ssl={ssl.OPENSSL_VERSION}')
print('ca-certs', ssl.create_default_context().cert_store_stats()['x509_ca'] > 0)
import sqlite3
print('sqlite3-ok')
import ctypes
print('ctypes-ok')
"#,
        )
        .await
        .unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("ssl="),
        "SSL module not available: {output:?}"
    );
    assert!(
        output.contains("ca-certs True"),
        "OpenSSL's default verify paths hold no CA: {output:?}"
    );
    assert!(
        output.contains("sqlite3-ok"),
        "sqlite3 not available: {output:?}"
    );
    assert!(
        output.contains("ctypes-ok"),
        "ctypes not available: {output:?}"
    );
}

#[tokio::test]
async fn agent_snapshot_round_trip() {
    let rootfs = require_rootfs("agent");
    let snap_dir = temp_dir("agent-snap");

    // Save
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(1536)
        .boot()
        .unwrap();
    sandbox.snapshot_to(&snap_dir).unwrap();

    // Restore + run hello.py from snapshot
    let mut sandbox = SandboxBuilder::from_snapshot_dir(&snap_dir)
        .unwrap()
        .boot()
        .unwrap();
    let script = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("examples/agent/hello.py");
    sandbox.run(Exec::File(script)).await.unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("Hello from the Hyperlight agent"),
        "expected agent hello.py to work after snapshot restore, got: {output:?}",
    );
    assert!(
        output.contains("numpy"),
        "expected numpy available after restore, got: {output:?}",
    );
}

#[tokio::test]
async fn agent_verify_all_packages() {
    let rootfs = require_rootfs("agent");
    let script =
        PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("examples/agent/verify_packages.py");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(1536)
        .boot()
        .unwrap();
    sandbox.run(Exec::File(script)).await.unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("ALL") && output.contains("packages verified"),
        "expected all packages to verify, got: {output:?}",
    );
    assert!(
        !output.contains("FAILED"),
        "some packages failed to import: {output:?}",
    );
}

#[tokio::test]
async fn agent_pip_install() {
    let rootfs = require_rootfs("agent");
    let script = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("examples/agent/pip_install.py");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(1536)
        .network(NetworkPolicy::AllowAll)
        .boot()
        .unwrap();
    sandbox.run(Exec::File(script)).await.unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("Success!"),
        "expected pip_install.py to install and import six, got: {output:?}",
    );
}

// ── Agent custom rootfs test ─────────────────────────────────────

#[tokio::test]
async fn agent_custom_packages() {
    let rootfs = require_rootfs("agent-custom");
    let script =
        PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("examples/agent/custom/custom_packages.py");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(256)
        .boot()
        .unwrap();
    sandbox.run(Exec::File(script)).await.unwrap();
    let output = sandbox.drain_output();
    assert!(
        output.contains("pydantic=") && output.contains("yaml="),
        "expected custom rootfs to have pydantic and pyyaml, got: {output:?}",
    );
    assert!(
        output.contains("custom-rootfs-ok"),
        "expected custom rootfs test to pass, got: {output:?}",
    );
}
