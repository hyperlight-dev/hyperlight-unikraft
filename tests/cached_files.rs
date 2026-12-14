// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

//! A read-only mount made with [`Mount::cached`]: the guest keeps what it
//! reads of the mount's files, in pieces, and reads them again without
//! host calls.  Whatever changes a file (the host, or the guest through a
//! writable mount of the same directory) is seen at the next open, or the
//! next read of a part not held; until then a descriptor reads what is
//! held of the file as it was, and never another file's bytes.  A
//! snapshot must hold none of it.
//!
//! The guest is the Python rootfs.  A test tells a read served by the
//! cache from one served by the host by counting host calls in the
//! sandbox's profile: `fs_read_cache` fetches a piece into the cache,
//! `fs_read_bytes` is a read the host serves as on any mount.
// The cache is the guest's and the same on every host; the tests write
// their files with Unix calls.
#![cfg(unix)]
mod common;

use std::io::{self, Seek, SeekFrom, Write};
use std::os::unix::fs::FileExt;
use std::path::Path;
use std::sync::Arc;
use std::time::Duration;

use common::{require_rootfs, temp_dir};
use hyperlight_unikraft::{
    AppSandbox, DirEntry, Error, FileStat, FsBackend, FsFuture, Mount, SandboxBuilder,
    save_snapshot,
};

/// How many times the host function (or entry) `label` ran, by the profile.
fn calls(sandbox: &AppSandbox, label: &str) -> u64 {
    sandbox
        .profile()
        .report()
        .lines()
        .find_map(|line| {
            let rest = line.strip_prefix(label)?;
            // The label is the whole first column: "host fs_read" is not
            // "host fs_read_bytes".
            if !rest.starts_with(' ') {
                return None;
            }
            rest.split_whitespace().next()?.parse().ok()
        })
        .unwrap_or(0)
}

/// `len` bytes that differ from place to place and by `seed`.
fn pattern(len: usize, seed: u8) -> Vec<u8> {
    (0..len)
        .map(|i| (i as u32).wrapping_mul(2654435761).to_le_bytes()[1] ^ seed)
        .collect()
}

fn boot(mounts: Vec<Mount>) -> AppSandbox {
    SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .mounts(mounts)
        .profile(true)
        .echo_output(false)
        .boot()
        .unwrap()
}

/// Run `script` after the helpers every test uses: `rd(fd, off, n)` reads
/// through small reads, the kind that are cached.
async fn run(sandbox: &mut AppSandbox, script: &str) -> String {
    let prelude = r#"
import os, hashlib, builtins
def rd(fd, off, n):
    out = b''
    while n > 0:
        b = os.pread(fd, min(n, 4096), off)
        if not b:
            break
        out += b; off += len(b); n -= len(b)
    return out
def sha(b):
    return hashlib.sha256(b).hexdigest()
"#;
    if let Err(e) = sandbox.run(format!("{prelude}\n{script}")).await {
        panic!("{e:?}: {}", sandbox.drain_output());
    }
    sandbox.drain_output()
}

fn sha(bytes: &[u8]) -> String {
    use std::fmt::Write;
    // The guest's hashlib against a host-side digest: sha2 is not a
    // dependency, so compare through Python's own on both sides instead.
    let mut s = String::new();
    for b in bytes {
        write!(s, "{b:02x}").unwrap();
    }
    s
}

/// Overwrite `path` at `offset` without changing its length.
fn write_in_place(path: &Path, offset: u64, data: &[u8]) {
    let mut f = std::fs::OpenOptions::new().write(true).open(path).unwrap();
    f.seek(SeekFrom::Start(offset)).unwrap();
    f.write_all(data).unwrap();
}

/// How long a file must be left alone before the guest caches it: the
/// host does not say which file a path names for one whose status changed
/// in the last two seconds.
const SETTLE: Duration = Duration::from_millis(2100);

/// Wait until the files written so far can be cached.
async fn settle() {
    tokio::time::sleep(SETTLE).await;
}

/// Pieces fetched into the guest's cache, and reads the host served as on
/// any mount, so far.
fn fetched(sandbox: &AppSandbox) -> u64 {
    calls(sandbox, "host fs_read_cache")
}

fn served(sandbox: &AppSandbox) -> u64 {
    calls(sandbox, "host fs_read_bytes")
}

#[tokio::test]
async fn a_file_read_in_small_reads_is_cached_and_read_again_without_host_calls() {
    let tmp = temp_dir("cached-reads");
    let data = pattern(1 << 20, 1);
    std::fs::write(tmp.path().join("data"), &data).unwrap();
    settle().await;

    for cached in [true, false] {
        let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(cached)]);
        let script = r#"
fd = os.open('/mnt/data', os.O_RDONLY)
got = b''.join(os.pread(fd, 4096, (i * 37 % 256) * 4096) for i in range(300))
print('sum', sum(got))
print('tail', os.pread(fd, 4096, (1 << 20) - 100).hex())
print('past', len(os.pread(fd, 4096, 1 << 20)), len(os.pread(fd, 4096, 5 << 20)))
print('across', os.pread(fd, 8192, 65536 - 4096) == os.pread(fd, 4096, 65536 - 4096) + os.pread(fd, 4096, 65536))
os.close(fd)
"#;
        let out = run(&mut sandbox, script).await;
        let want: u64 = (0..300usize)
            .flat_map(|i| {
                let at = (i * 37 % 256) * 4096;
                data[at..at + 4096].iter().map(|b| *b as u64)
            })
            .sum();
        assert!(
            out.contains(&format!("sum {want}")),
            "cached={cached}: {out}"
        );
        assert!(
            out.contains(&format!("tail {}", sha(&data[(1 << 20) - 100..]))),
            "the last, partial read ends at the end of the file (cached={cached}): {out}"
        );
        assert!(out.contains("past 0 0"), "cached={cached}: {out}");
        assert!(out.contains("across True"), "cached={cached}: {out}");

        if !cached {
            assert_eq!(fetched(&sandbox), 0);
            assert!(served(&sandbox) >= 300, "{}", served(&sandbox));
            continue;
        }
        assert_eq!(served(&sandbox), 0, "every read went through the cache");
        // The file's 16 pieces, and the three reads that reach or pass its
        // end: where a file ends is the host's to say, every time.
        let first = fetched(&sandbox);
        assert_eq!(first, 16 + 3);
        // The file was closed.  Opened and read again, it is still held:
        // only those three reads ask the host.
        let out = run(&mut sandbox, script).await;
        assert!(out.contains(&format!("sum {want}")), "{out}");
        assert!(out.contains("past 0 0"), "{out}");
        assert_eq!(served(&sandbox), 0);
        assert_eq!(
            fetched(&sandbox) - first,
            3,
            "the second pass called the host"
        );
    }
}

#[tokio::test]
async fn a_large_read_is_served_from_the_cache_but_fetches_nothing_into_it() {
    let tmp = temp_dir("cached-large");
    let data = pattern(600_000, 11);
    std::fs::write(tmp.path().join("data"), &data).unwrap();
    settle().await;
    let want: u64 = data.iter().map(|b| *b as u64).sum();
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(true)]);
    let script = r#"
fd = os.open('/mnt/data', os.O_RDONLY)
got = os.pread(fd, 1 << 20, 0)
print('large', len(got), sum(got))
os.close(fd)
"#;
    let out = run(&mut sandbox, script).await;
    assert!(out.contains(&format!("large 600000 {want}")), "{out}");
    assert_eq!(fetched(&sandbox), 0);
    let plain = served(&sandbox);
    assert!(plain >= 10, "{plain}");

    // Once small reads have fetched the file, a large read is a copy of
    // the pieces, up to the end of the file, which the host tells.
    let out = run(
        &mut sandbox,
        "fd = os.open('/mnt/data', os.O_RDONLY)\nprint('small', len(rd(fd, 0, 1 << 20)))\nos.close(fd)",
    )
    .await;
    assert!(out.contains("small 600000"), "{out}");
    let out = run(&mut sandbox, script).await;
    assert!(out.contains(&format!("large 600000 {want}")), "{out}");
    assert_eq!(served(&sandbox) - plain, 1, "only the read at the end");
}

#[tokio::test]
async fn a_change_from_outside_is_read_when_the_file_is_opened_again() {
    let tmp = temp_dir("cached-outside");
    let path = tmp.path().join("data");
    std::fs::write(&path, pattern(100_000, 3)).unwrap();
    settle().await;
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(true)]);
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('whole', len(rd(fd, 0, 1 << 20)))
builtins.kept = fd
"#,
    )
    .await;
    assert!(out.contains("whole 100000"), "{out}");

    // Written in place by the host: the descriptor the guest holds goes on
    // reading what it cached, as documented...
    write_in_place(&path, 4096, b"HOST-WROTE-THIS");
    let fetches = fetched(&sandbox);
    let out = run(
        &mut sandbox,
        "print('held', os.pread(builtins.kept, 15, 4096) == b'HOST-WROTE-THIS')",
    )
    .await;
    assert!(out.contains("held False"), "{out}");
    assert_eq!(fetched(&sandbox), fetches);

    // ...and bytes the host appends are read at once: where a file ends is
    // always the host's to say.
    std::fs::OpenOptions::new()
        .append(true)
        .open(&path)
        .unwrap()
        .write_all(b"APPENDED-BY-THE-HOST")
        .unwrap();
    let out = run(
        &mut sandbox,
        "print('appended', os.pread(builtins.kept, 100, 100_000), len(rd(builtins.kept, 0, 1 << 20)))",
    )
    .await;
    assert!(
        out.contains("appended b'APPENDED-BY-THE-HOST' 100020"),
        "{out}"
    );

    // An open of the file, by the path, finds it changed: the write is
    // read from then on, through the descriptor held before it too.
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('reopened', os.pread(fd, 15, 4096), os.pread(builtins.kept, 15, 4096))
os.close(fd)
"#,
    )
    .await;
    assert!(
        out.contains("reopened b'HOST-WROTE-THIS' b'HOST-WROTE-THIS'"),
        "{out}"
    );

    // The same with no descriptor held, where the open's own lookup asks.
    let out = run(
        &mut sandbox,
        "os.close(builtins.kept)\nprint('closed', len(rd(os.open('/mnt/data', os.O_RDONLY), 0, 1 << 20)))",
    )
    .await;
    assert!(out.contains("closed 100020"), "{out}");
    write_in_place(&path, 50_000, b"AND-AGAIN");
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('again', os.pread(fd, 9, 50_000))
os.close(fd)
"#,
    )
    .await;
    assert!(out.contains("again b'AND-AGAIN'"), "{out}");
}

#[tokio::test]
async fn a_path_given_another_file_is_read_as_that_file_when_opened_again() {
    let tmp = temp_dir("cached-replace");
    let path = tmp.path().join("data");
    std::fs::write(&path, b"old ".repeat(8192)).unwrap();
    settle().await;
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(true)]);
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('first', os.pread(fd, 4, 0), len(rd(fd, 0, 1 << 20)))
builtins.kept = fd
"#,
    )
    .await;
    assert!(out.contains("first b'old ' 32768"), "{out}");

    // As an editor saves: a new file renamed over the old one.
    let new = tmp.path().join("data.new");
    std::fs::write(&new, b"new ".repeat(100)).unwrap();
    std::fs::rename(&new, &path).unwrap();
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('reopened', os.pread(fd, 4, 0), len(rd(fd, 0, 1 << 20)))
print('cached again', os.pread(fd, 4, 396), len(rd(fd, 0, 1 << 20)))
os.close(fd); os.close(builtins.kept)
"#,
    )
    .await;
    assert!(out.contains("reopened b'new ' 400"), "{out}");
    assert!(out.contains("cached again b'new ' 400"), "{out}");

    // Removed on the host: the next open fails, as it does uncached.
    std::fs::remove_file(&path).unwrap();
    let out = run(
        &mut sandbox,
        r#"
try:
    os.open('/mnt/data', os.O_RDONLY); print('opened')
except OSError as e:
    print('gone', e.errno)
"#,
    )
    .await;
    assert!(out.contains("gone 2"), "{out}");
}

#[tokio::test]
async fn a_snapshot_holds_no_cached_file_and_a_restored_guest_reads_afresh() {
    let tmp = temp_dir("cached-snapshot");
    let path = tmp.path().join("data");
    std::fs::write(&path, pattern(512 * 1024, 5)).unwrap();
    settle().await;
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(true)]);

    // Nothing cached yet: a snapshot costs no entry for it.
    sandbox.snapshot().unwrap();
    assert_eq!(calls(&sandbox, "entry hostfs_cache_drop"), 0);

    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('whole', len(rd(fd, 0, 1 << 20)))
builtins.kept = fd
"#,
    )
    .await;
    assert!(out.contains("whole 524288"), "{out}");
    assert_eq!(fetched(&sandbox), 9, "eight pieces and the end");

    // The guest drops its cache for the snapshot, which therefore holds
    // none of the file: what the file holds afterwards is what the guest
    // reads, in this sandbox, which carries on from the snapshot (through
    // the descriptor it held, with no open to notice the change)...
    let snapshot = sandbox.snapshot().unwrap();
    assert_eq!(calls(&sandbox, "entry hostfs_cache_drop"), 1);
    write_in_place(&path, 0, b"AFTER-THE-SNAPSHOT");
    settle().await;
    let out = run(
        &mut sandbox,
        "print('carried on', os.pread(builtins.kept, 18, 0), len(rd(builtins.kept, 0, 1 << 20)))",
    )
    .await;
    assert!(
        out.contains("carried on b'AFTER-THE-SNAPSHOT' 524288"),
        "{out}"
    );
    assert_eq!(fetched(&sandbox), 18, "fetched again after the snapshot");

    // ...and in one restored from it, whose descriptor is the snapshot's.
    write_in_place(&path, 0, b"AFTER-THE-RESTORE!");
    settle().await;
    sandbox.restore(snapshot.clone()).unwrap();
    let out = run(
        &mut sandbox,
        "print('restored', os.pread(builtins.kept, 18, 0), len(rd(builtins.kept, 0, 1 << 20)))",
    )
    .await;
    assert!(
        out.contains("restored b'AFTER-THE-RESTORE!' 524288"),
        "{out}"
    );
    let fetches = fetched(&sandbox);
    let out = run(
        &mut sandbox,
        "print('again', len(rd(builtins.kept, 0, 1 << 20)))",
    )
    .await;
    assert!(out.contains("again 524288"), "{out}");
    assert_eq!(
        fetched(&sandbox) - fetches,
        1,
        "cached in the restored guest: only the read that finds the end asks the host"
    );
    assert_eq!(served(&sandbox), 0);

    // A second snapshot with nothing fetched since the last costs no
    // entry; one with something does.
    sandbox.snapshot().unwrap();
    assert_eq!(calls(&sandbox, "entry hostfs_cache_drop"), 2);
    sandbox.snapshot().unwrap();
    assert_eq!(calls(&sandbox, "entry hostfs_cache_drop"), 2);

    // A sandbox made from the snapshot, with the mount not cached: the
    // guest follows the host it resumes on.
    drop(sandbox);
    let mut plain = SandboxBuilder::from_snapshot(snapshot.clone())
        .mount(Mount::ro(tmp.path(), "/mnt"))
        .profile(true)
        .echo_output(false)
        .boot()
        .unwrap();
    let out = run(
        &mut plain,
        "print('plain', os.pread(builtins.kept, 18, 0), len(rd(builtins.kept, 0, 1 << 20)))",
    )
    .await;
    assert!(out.contains("plain b'AFTER-THE-RESTORE!' 524288"), "{out}");
    assert_eq!(fetched(&plain), 0);
    assert!(served(&plain) > 100);

    // And one made from it over another directory: the guest reads that
    // directory's file, not what it read of the first.
    drop(plain);
    let other = temp_dir("cached-snapshot-other");
    std::fs::write(other.path().join("data"), b"another directory's file").unwrap();
    let mut moved = SandboxBuilder::from_snapshot(snapshot)
        .mount(Mount::ro(other.path(), "/mnt").cached(true))
        .profile(true)
        .echo_output(false)
        .boot()
        .unwrap();
    let out = run(&mut moved, "print('moved', rd(builtins.kept, 0, 1 << 20))").await;
    assert!(out.contains("moved b\"another directory's file\""), "{out}");
}

/// The guest changes nothing through a cached mount: every kind of change
/// fails with `EROFS`, and leaves what is held of the files as it was.
#[tokio::test]
async fn writes_to_a_cached_mount_are_refused_and_leave_the_cache_as_it_was() {
    let tmp = temp_dir("cached-ro");
    for i in 0..40 {
        std::fs::write(
            tmp.path().join(format!("f{i}")),
            pattern(40_000 + i, i as u8),
        )
        .unwrap();
    }
    settle().await;
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(true)]);
    let script = r#"
total = 0
for i in range(40):
    fd = os.open('/mnt/f%d' % i, os.O_RDONLY)
    for _ in range(3):
        total += len(rd(fd, 0, 1 << 20))
    os.close(fd)
print('total', total)
for attempt in (
    lambda: os.open('/mnt/f0', os.O_WRONLY),
    lambda: os.open('/mnt/f0', os.O_RDWR | os.O_APPEND),
    lambda: os.open('/mnt/new', os.O_WRONLY | os.O_CREAT),
    lambda: os.truncate('/mnt/f0', 0),
    lambda: os.unlink('/mnt/f0'),
    lambda: os.rename('/mnt/f1', '/mnt/f0'),
    lambda: os.link('/mnt/f1', '/mnt/f0b'),
    lambda: os.symlink('f1', '/mnt/f0s'),
    lambda: os.mkdir('/mnt/d'),
):
    try:
        attempt(); print('wrote')
    except OSError as e:
        print('refused', e.errno)
"#;
    let want: usize = (0..40).map(|i| (40_000 + i) * 3).sum();
    let out = run(&mut sandbox, script).await;
    assert!(out.contains(&format!("total {want}")), "{out}");
    assert_eq!(out.matches("refused 30").count(), 9, "{out}");
    // Each file once, and twice at the end of each of its three reads: by
    // the read that reaches the end, and by the one that finds nothing.
    assert_eq!(fetched(&sandbox), 40 * (1 + 3 * 2));
    let out = run(&mut sandbox, script).await;
    assert!(out.contains(&format!("total {want}")), "{out}");
    assert_eq!(
        fetched(&sandbox),
        // f0 and f1 too: the refused changes reached neither the host nor
        // the cache.
        40 * (1 + 3 * 2) + 40 * 3 * 2,
        "closed and opened again, the files are still cached: only their ends are asked"
    );
    assert_eq!(served(&sandbox), 0);
}

/// `Mount::mapped`, which this replaces, ended the sandbox when a file was
/// cut short from outside while the guest had it mapped.  A cached file is
/// the guest's own memory: the guest reads what it cached until it opens
/// the file again, and then what the file holds.
#[tokio::test]
async fn a_file_cut_short_from_outside_reads_as_cached_until_opened_again() {
    let tmp = temp_dir("cached-cut");
    let path = tmp.path().join("data");
    std::fs::write(&path, pattern(256 * 1024, 8)).unwrap();
    settle().await;
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(true)]);
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('whole', len(rd(fd, 0, 1 << 20)))
builtins.kept = fd
"#,
    )
    .await;
    assert!(out.contains("whole 262144"), "{out}");

    std::fs::OpenOptions::new()
        .write(true)
        .open(&path)
        .unwrap()
        .set_len(4096)
        .unwrap();
    let out = run(
        &mut sandbox,
        "print('held', len(os.pread(builtins.kept, 4096, 0)), len(os.pread(builtins.kept, 4096, 128 * 1024)))",
    )
    .await;
    assert!(out.contains("held 4096 4096"), "{out}");
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('after', len(rd(fd, 0, 1 << 20)), len(rd(builtins.kept, 0, 1 << 20)), len(os.pread(builtins.kept, 4096, 128 * 1024)))
"#,
    )
    .await;
    assert!(out.contains("after 4096 4096 0"), "{out}");
}

/// The cache is bounded: 64 MiB, and a quarter of the memory the guest has
/// free.  Reading more than that drops the pieces used longest ago, and
/// what is read stays right.
#[tokio::test]
async fn the_cache_keeps_to_its_budget_by_dropping_the_pieces_used_longest_ago() {
    const MIB: usize = 1 << 20;
    let tmp = temp_dir("cached-budget");
    std::fs::write(tmp.path().join("small"), pattern(4 * MIB, 20)).unwrap();
    // Each MiB of the large file differs, so a piece served for another
    // offset would show.
    let large = std::fs::File::create(tmp.path().join("large")).unwrap();
    for i in 0..96 {
        large
            .write_all_at(&pattern(MIB, i as u8), (i * MIB) as u64)
            .unwrap();
    }
    drop(large);
    settle().await;
    // What the guest computes over those MiB, read 4 KiB at a time.
    let digest = |mibs: std::ops::Range<usize>| -> u64 {
        mibs.flat_map(|i| pattern(MIB, i as u8))
            .collect::<Vec<u8>>()
            .chunks(4096)
            .fold(0u64, |acc, chunk| {
                (acc.wrapping_mul(31) + chunk.iter().map(|b| *b as u64).sum::<u64>()) % (1 << 61)
            })
    };
    let mut sandbox = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(512)
        .mount(Mount::ro(tmp.path(), "/mnt").cached(true))
        .profile(true)
        .echo_output(false)
        .boot()
        .unwrap();

    let read_small = "fd = os.open('/mnt/small', os.O_RDONLY)\nprint('small', sha(rd(fd, 0, 1 << 30)))\nos.close(fd)";
    let first = run(&mut sandbox, read_small).await;
    let fetches = fetched(&sandbox);
    assert_eq!(fetches, 65, "64 pieces and the end");
    assert_eq!(run(&mut sandbox, read_small).await, first);
    assert_eq!(
        fetched(&sandbox),
        fetches + 1,
        "held: only the end is asked"
    );

    // 96 MiB through 4 KiB reads: more than the cache holds.
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/large', os.O_RDONLY)
crc = 0
for off in range(0, 96 << 20, 4096):
    crc = (crc * 31 + sum(os.pread(fd, 4096, off))) % (1 << 61)
print('large', crc)
builtins.large = fd
"#,
    )
    .await;
    let want = digest(0..96);
    assert!(out.contains(&format!("large {want}")), "{out}");
    assert_eq!(served(&sandbox), 0);

    // Its last 8 MiB are held; its first 16 and the small file were
    // dropped for them, and are fetched again when read.
    let fetches = fetched(&sandbox);
    let out = run(
        &mut sandbox,
        r#"
crc = 0
for off in range(88 << 20, 96 << 20, 4096):
    crc = (crc * 31 + sum(os.pread(builtins.large, 4096, off))) % (1 << 61)
print('tail', crc)
"#,
    )
    .await;
    let want = digest(88..96);
    assert!(out.contains(&format!("tail {want}")), "{out}");
    assert_eq!(fetched(&sandbox), fetches, "the latest pieces are held");

    let out = run(
        &mut sandbox,
        r#"
crc = 0
for off in range(0, 16 << 20, 4096):
    crc = (crc * 31 + sum(os.pread(builtins.large, 4096, off))) % (1 << 61)
print('head', crc)
"#,
    )
    .await;
    let want = digest(0..16);
    assert!(out.contains(&format!("head {want}")), "{out}");
    assert_eq!(
        fetched(&sandbox),
        fetches + 256,
        "the first 16 MiB had been dropped"
    );
    assert_eq!(run(&mut sandbox, read_small).await, first);
    assert_eq!(
        fetched(&sandbox),
        fetches + 256 + 65,
        "so had the small file"
    );

    // Reads scattered over more than the cache holds: a piece fetched for
    // one is dropped for another before it is read again, at twice the
    // cost of a read.  The cache finds that out and leaves such reads to
    // the host, which they still read right from.
    let (fetches, plain) = (fetched(&sandbox), served(&sandbox));
    let out = run(
        &mut sandbox,
        r#"
acc = 0
for i in range(6000):
    acc = (acc * 31 + sum(os.pread(builtins.large, 8192, (((i * 2654435761) & 0xffffffff) >> 8) % 12288 * 8192))) % (1 << 61)
print('scattered', acc)
"#,
    )
    .await;
    let want = (0..6000usize).fold(0u64, |acc, i| {
        let block = (((i * 2654435761) & 0xffff_ffff) >> 8) % 12288;
        let mib = pattern(MIB, (block / 128) as u8);
        let at = block % 128 * 8192;
        (acc.wrapping_mul(31) + mib[at..at + 8192].iter().map(|b| *b as u64).sum::<u64>())
            % (1 << 61)
    });
    assert!(out.contains(&format!("scattered {want}")), "{out}");
    let (fetches, plain) = (fetched(&sandbox) - fetches, served(&sandbox) - plain);
    assert!(
        plain > 1000 && fetches < 1000,
        "{fetches} pieces fetched for scattered reads, {plain} left to the host"
    );
}

/// `hluk run --mount HOST:GUEST:ro:cache` with a program started at boot;
/// `cache` without `ro` is refused.
#[test]
fn a_program_started_at_boot_reads_through_the_cache() {
    let tmp = temp_dir("cached-boot");
    let share = tmp.path().join("share");
    std::fs::create_dir(&share).unwrap();
    let data = pattern(1 << 20, 9);
    std::fs::write(share.join("data"), &data).unwrap();
    std::fs::write(
        share.join("sitecustomize.py"),
        r#"
import os
fd = os.open('/mnt/data', os.O_RDONLY)
total = 0
for i in range(2000):
    total += sum(os.pread(fd, 4096, (i * 37 % 256) * 4096)[:16])
print('total', total, flush=True)
"#,
    )
    .unwrap();
    let want: u64 = (0..2000usize)
        .flat_map(|i| {
            let at = (i * 37 % 256) * 4096;
            data[at..at + 16].iter().map(|b| *b as u64)
        })
        .sum();
    std::thread::sleep(SETTLE);

    let run = |mount: String| {
        let out = std::process::Command::new(env!("CARGO_BIN_EXE_hluk"))
            .args([
                "run",
                "--cold",
                "--profile",
                "--scratch-mb",
                "256",
                "--initrd",
            ])
            .arg(require_rootfs("python"))
            .args([
                "--entry",
                "/usr/local/bin/python3",
                "--env",
                "PYTHONPATH=/mnt",
            ])
            .args(["--mount", &mount])
            .stdin(std::process::Stdio::null())
            .output()
            .unwrap();
        let (stdout, stderr) = (
            String::from_utf8_lossy(&out.stdout).into_owned(),
            String::from_utf8_lossy(&out.stderr).into_owned(),
        );
        assert!(out.status.success(), "{stdout}\n{stderr}");
        assert!(
            stdout.contains(&format!("total {want}")),
            "{stdout}\n{stderr}"
        );
        let count = |label: &str| -> u64 {
            stderr
                .lines()
                .find_map(|line| {
                    let rest = line.strip_prefix(label)?;
                    rest.starts_with(' ')
                        .then(|| rest.split_whitespace().next()?.parse().ok())?
                })
                .unwrap_or(0)
        };
        (count("host fs_read_bytes"), count("host fs_read_cache"))
    };
    let (reads, fetches) = run(format!("{}:/mnt:ro", share.display()));
    assert!(
        reads >= 2000 && fetches == 0,
        "not cached: {reads} reads, {fetches} fetches"
    );
    for options in ["ro:cache", "cache:ro"] {
        let (reads, fetches) = run(format!("{}:/mnt:{options}", share.display()));
        assert!(
            reads + fetches < 100 && fetches >= 16,
            "cached ({options}): the host still served {reads} reads and {fetches} fetches"
        );
    }

    let out = std::process::Command::new(env!("CARGO_BIN_EXE_hluk"))
        .args(["run", "--cold", "--initrd"])
        .arg(require_rootfs("python"))
        .args(["--mount", &format!("{}:/mnt:cache", share.display())])
        .stdin(std::process::Stdio::null())
        .output()
        .unwrap();
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(!out.status.success(), "{stderr}");
    assert!(stderr.contains("cache goes with ro only"), "{stderr}");
}

/// A cached mount that is not read-only is refused before anything is
/// built, as a guest path the guest cannot take is.
#[test]
fn a_cached_mount_that_is_not_read_only_is_refused() {
    let tmp = temp_dir("cached-rw");
    let err = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .mount(Mount::ro(tmp.path(), "/r").cached(true))
        .mount(Mount::rw(tmp.path(), "/w").cached(true))
        .echo_output(false)
        .boot()
        .err()
        .expect("a cached writable mount was taken");
    assert!(
        matches!(&err, Error::MountCached { guest_path } if guest_path == "/w"),
        "{err}"
    );
}

/// A file replaced from outside by one of the same size and modification
/// time, as a copy that keeps times does it, is another file: the guest
/// reads the new one when it next opens the path.
#[tokio::test]
async fn a_file_replaced_by_one_of_the_same_size_and_time_is_read_when_opened_again() {
    let tmp = temp_dir("cached-replaced");
    let path = tmp.path().join("conf");
    std::fs::write(&path, vec![b'1'; 4096]).unwrap();
    let mtime = std::fs::metadata(&path).unwrap().modified().unwrap();
    settle().await;
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/a").cached(true)]);
    let read = "fd = os.open('/a/conf', os.O_RDONLY)\nprint(os.pread(fd, 4, 0))\nos.close(fd)";
    let out = run(&mut sandbox, read).await;
    assert!(out.contains("b'1111'"), "{out}");
    assert_eq!(fetched(&sandbox), 1);

    let new = tmp.path().join("conf.new");
    std::fs::write(&new, vec![b'2'; 4096]).unwrap();
    std::fs::File::options()
        .write(true)
        .open(&new)
        .unwrap()
        .set_modified(mtime)
        .unwrap();
    std::fs::rename(&new, &path).unwrap();
    let out = run(&mut sandbox, read).await;
    assert!(out.contains("b'2222'"), "{out}");

    // And one changed in place, its modification time put back: the
    // status change time tells.
    write_in_place(&path, 0, b"3333");
    std::fs::File::options()
        .write(true)
        .open(&path)
        .unwrap()
        .set_modified(mtime)
        .unwrap();
    let out = run(&mut sandbox, read).await;
    assert!(out.contains("b'3333'"), "{out}");

    // Left alone, it is cached again, as it is now.
    settle().await;
    let fetches = fetched(&sandbox);
    for _ in 0..2 {
        let out = run(&mut sandbox, read).await;
        assert!(out.contains("b'3333'"), "{out}");
    }
    assert_eq!(fetched(&sandbox) - fetches, 1, "cached again");
}

/// The cache's memory is the guest's programs' when they need it: a
/// program can allocate as much after reading 80 MiB through the cache as
/// on a mount that is not cached, to within 1 MiB: the cache gives back
/// what it noted of its pieces along with their bytes.
#[tokio::test]
async fn a_program_that_needs_memory_gets_the_cache_s() {
    const STEP: usize = 4;
    let tmp = temp_dir("cached-pressure");
    std::fs::File::create(tmp.path().join("big"))
        .unwrap()
        .set_len(80 << 20)
        .unwrap();
    settle().await;
    // Whether a program can allocate and fill `mb` MiB after reading the
    // file, and how many pieces it had fetched.
    let allocates = async |cached: bool, mb: usize| -> (bool, u64) {
        let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/a").cached(cached)]);
        let script = format!(
            r#"
import os
fd = os.open('/a/big', os.O_RDONLY)
off = 0
while off < (80 << 20):
    os.pread(fd, 4096, off); off += 4096
b = b'\x01' * ({mb} << 20)
print('ok', len(b), flush=True)
"#
        );
        let ran = sandbox.run(script).await.is_ok() && sandbox.drain_output().contains("ok");
        (ran, fetched(&sandbox))
    };
    // The most a program gets on a plain mount, to a step.
    let mut most = 0;
    for mb in (64..=240).step_by(STEP) {
        if !allocates(false, mb).await.0 {
            break;
        }
        most = mb;
    }
    assert!(most >= 96, "a plain mount allows {most} MiB");
    let (ran, pieces) = allocates(true, most - 1).await;
    assert!(
        pieces >= 1024,
        "the cache was full: {pieces} pieces fetched"
    );
    assert!(
        ran,
        "{} MiB after reading through the cache, where a plain mount allows {most}",
        most - 1
    );
}

/// The same once the guest was snapshotted: the platform makes the guest a
/// new frame allocator as it resumes from a snapshot, and the cache must
/// be asked for its memory by that one too.  After a snapshot, after a
/// restore, and in a sandbox booted from a saved snapshot.
#[tokio::test]
async fn a_program_gets_the_cache_s_memory_after_a_snapshot_and_a_restore_too() {
    let tmp = temp_dir("cached-pressure-snapshot");
    std::fs::File::create(tmp.path().join("big"))
        .unwrap()
        .set_len(80 << 20)
        .unwrap();
    settle().await;
    // Whether a program can allocate and fill `mb` MiB after the guest
    // was snapshotted and then read the file, and the pieces fetched.
    let allocates = async |mode: &str, cached: bool, mb: usize| -> (bool, u64) {
        let mounts = || vec![Mount::ro(tmp.path(), "/a").cached(cached)];
        let mut sandbox = boot(mounts());
        let snapshot = sandbox.snapshot().unwrap();
        match mode {
            "snapshot" => {}
            "restore" => {
                sandbox.run("x = 1\n".to_string()).await.unwrap();
                sandbox.restore(snapshot).unwrap();
            }
            _ => {
                let dir = temp_dir("cached-pressure-saved");
                save_snapshot(&snapshot, dir.path()).unwrap();
                sandbox = SandboxBuilder::from_snapshot_dir(dir.path())
                    .unwrap()
                    .mounts(mounts())
                    .profile(true)
                    .echo_output(false)
                    .boot()
                    .unwrap();
            }
        }
        let script = format!(
            r#"
import os
fd = os.open('/a/big', os.O_RDONLY)
off = 0
while off < (80 << 20):
    os.pread(fd, 4096, off); off += 4096
b = b'\x01' * ({mb} << 20)
print('ok', len(b), flush=True)
"#
        );
        let ran = sandbox.run(script).await.is_ok() && sandbox.drain_output().contains("ok");
        (ran, fetched(&sandbox))
    };
    for mode in ["snapshot", "restore", "boot from a saved snapshot"] {
        // The most a program gets on a plain mount, to 1 MiB.
        let (mut most, mut over) = (64, 250);
        assert!(allocates(mode, false, most).await.0, "{mode}");
        while over - most > 1 {
            let mb = (most + over) / 2;
            if allocates(mode, false, mb).await.0 {
                most = mb;
            } else {
                over = mb;
            }
        }
        let (ran, pieces) = allocates(mode, true, most - 1).await;
        assert!(
            pieces >= 1024,
            "{mode}: the cache was full: {pieces} pieces fetched"
        );
        assert!(
            ran,
            "{mode}: {} MiB after reading through the cache, where a plain mount allows {most}",
            most - 1
        );
    }
}

/// Memory the guest never used costs more to touch than a read of the
/// host, so a file read once in reads of more than 4 KiB is read ahead
/// through one piece, used over and over, and none of it is kept: fewer
/// host calls than reads, and no memory taken.  Read again, it is kept;
/// from then on it is read without host calls.
#[tokio::test]
async fn a_file_read_once_in_larger_reads_is_kept_when_it_is_read_again() {
    let tmp = temp_dir("cached-ahead");
    let data = pattern(4 << 20, 5);
    std::fs::write(tmp.path().join("data"), &data).unwrap();
    settle().await;
    let want: u64 = data.iter().map(|b| *b as u64).sum();
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(true)]);
    let script = r#"
fd = os.open('/mnt/data', os.O_RDONLY)
total, off = 0, 0
while True:
    b = os.pread(fd, 16384, off)
    if not b:
        break
    total += sum(b); off += len(b)
os.close(fd)
print('read', off, total)
"#;
    let mut fetches = Vec::new();
    for _ in 0..3 {
        let before = fetched(&sandbox);
        let out = run(&mut sandbox, script).await;
        assert!(
            out.contains(&format!("read {} {want}", data.len())),
            "{out}"
        );
        fetches.push(fetched(&sandbox) - before);
    }
    assert_eq!(served(&sandbox), 0, "every read went through the cache");
    // 64 pieces and the read at the end, for 257 reads; again when the
    // file is read the second time, since nothing was kept of the first
    // but the piece read ahead last; then only the read at the end.
    assert_eq!(fetches, [65, 64, 1]);
}

/// A piece takes the memory its data covers, not a whole piece's: files
/// of a few hundred bytes are held by the thousand, where whole pieces
/// would fill the budget with 1024 of them.
#[tokio::test]
async fn small_files_take_a_page_each_of_the_budget() {
    const FILES: usize = 3000;
    let tmp = temp_dir("cached-small");
    for i in 0..FILES {
        std::fs::write(tmp.path().join(format!("f{i}")), vec![(i % 251) as u8; 300]).unwrap();
    }
    settle().await;
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(true)]);
    let script = format!(
        r#"
total = 0
for i in range({FILES}):
    fd = os.open('/mnt/f%d' % i, os.O_RDONLY)
    total += sum(os.read(fd, 300))
    os.close(fd)
print('total', total)
"#
    );
    let want: usize = (0..FILES).map(|i| i % 251 * 300).sum();
    let out = run(&mut sandbox, &script).await;
    assert!(out.contains(&format!("total {want}")), "{out}");
    assert_eq!(fetched(&sandbox), FILES as u64, "one call for each file");
    let out = run(&mut sandbox, &script).await;
    assert!(out.contains(&format!("total {want}")), "{out}");
    assert_eq!(fetched(&sandbox), FILES as u64, "every file was still held");
    assert_eq!(served(&sandbox), 0);
}

/// The files of a snapshot saved after the guest read a file through the
/// cache hold no more of that file than those of one saved after reading
/// it on a plain mount: the cache is dropped, and its memory given back,
/// before the snapshot is taken.
#[tokio::test]
async fn a_saved_snapshot_holds_none_of_a_file_read_through_the_cache() {
    const RECORD: usize = 16;
    const RECORDS: usize = (16 << 20) / RECORD;
    let tmp = temp_dir("cached-residue");
    // Records that are each found nowhere else: "S3CR3T" and a number.
    let mut data = Vec::with_capacity(RECORDS * RECORD);
    for i in 0..RECORDS {
        data.extend_from_slice(format!("S3CR3T{i:010}").as_bytes());
    }
    std::fs::write(tmp.path().join("secret"), &data).unwrap();
    settle().await;

    fn files(dir: &Path, out: &mut Vec<std::path::PathBuf>) {
        for entry in std::fs::read_dir(dir).unwrap() {
            let path = entry.unwrap().path();
            if path.is_dir() {
                files(&path, out)
            } else {
                out.push(path)
            }
        }
    }
    let mut records = Vec::new();
    for cached in [false, true] {
        let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(cached)]);
        // Into one buffer, wiped after: what the program itself keeps of
        // the file is not the cache's to answer for.
        let out = run(
            &mut sandbox,
            r#"
fd = os.open('/mnt/secret', os.O_RDONLY)
buf = bytearray(4096)
off = 0
while True:
    n = os.preadv(fd, [buf], off)
    if n <= 0:
        break
    off += n
for i in range(len(buf)):
    buf[i] = 0
os.close(fd)
print('read', off)
"#,
        )
        .await;
        assert!(out.contains(&format!("read {}", data.len())), "{out}");
        if cached {
            assert!(fetched(&sandbox) >= 256, "read through the cache");
        }
        let snapshot = sandbox.snapshot().unwrap();
        let dir = temp_dir("cached-residue-snapshot");
        save_snapshot(&snapshot, dir.path()).unwrap();
        let mut saved = Vec::new();
        files(dir.path(), &mut saved);
        let mut seen = std::collections::HashSet::new();
        for file in saved {
            let bytes = std::fs::read(file).unwrap();
            let mut i = 0;
            while i + RECORD <= bytes.len() {
                let number = &bytes[i + 6..i + RECORD];
                if &bytes[i..i + 6] == b"S3CR3T" && number.iter().all(u8::is_ascii_digit) {
                    seen.insert(number.to_vec());
                    i += RECORD;
                } else {
                    i += 1;
                }
            }
        }
        records.push(seen.len());
    }
    // A plain read leaves the last buffers of the host calls behind (a
    // few hundred records); the cache must not add to that.
    assert!(
        records[1] <= records[0],
        "records of the file in the saved snapshot: {} plain, {} cached",
        records[0],
        records[1]
    );
    assert!(records[1] < RECORDS / 1000, "{} of {RECORDS}", records[1]);
}

/// A read-only backend over a host directory, as an embedder that audits
/// or meters file operations writes one.
struct Audited {
    root: std::path::PathBuf,
    reads: std::sync::atomic::AtomicU64,
}

impl Audited {
    fn at(&self, path: &str) -> io::Result<std::path::PathBuf> {
        if path.split('/').any(|c| c == "..") || path.starts_with('/') {
            return Err(io::ErrorKind::PermissionDenied.into());
        }
        Ok(self.root.join(path))
    }
}

impl FsBackend for Audited {
    fn stat<'a>(&'a self, path: &'a str) -> FsFuture<'a, FileStat> {
        Box::pin(async move {
            let m = std::fs::metadata(self.at(path)?)?;
            Ok(if m.is_dir() {
                FileStat::dir(0o755)
            } else {
                FileStat::file(m.len(), 0o644)
            })
        })
    }
    fn read<'a>(&'a self, path: &'a str, offset: u64, buf: &'a mut [u8]) -> FsFuture<'a, usize> {
        Box::pin(async move {
            self.reads
                .fetch_add(1, std::sync::atomic::Ordering::Relaxed);
            std::fs::File::open(self.at(path)?)?.read_at(buf, offset)
        })
    }
    // A read-only mount: the guest asks for none of these.
    fn write<'a>(&'a self, _: &'a str, _: Option<u64>, _: &'a [u8]) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::ErrorKind::ReadOnlyFilesystem.into()) })
    }
    fn create_dir<'a>(&'a self, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::ErrorKind::ReadOnlyFilesystem.into()) })
    }
    fn remove<'a>(&'a self, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::ErrorKind::ReadOnlyFilesystem.into()) })
    }
    fn truncate<'a>(&'a self, _: &'a str, _: u64) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::ErrorKind::ReadOnlyFilesystem.into()) })
    }
    fn list<'a>(&'a self, path: &'a str) -> FsFuture<'a, Vec<DirEntry>> {
        Box::pin(async move {
            std::fs::read_dir(self.at(path)?)?
                .map(|e| {
                    let e = e?;
                    Ok(DirEntry::new(
                        e.file_name().to_string_lossy(),
                        e.file_type()?.is_dir(),
                    ))
                })
                .collect()
        })
    }
    fn rename<'a>(&'a self, _: &'a str, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::ErrorKind::ReadOnlyFilesystem.into()) })
    }
}

/// A backend may take its time over a call, and the guest's cache is only
/// kept right where calls are answered at once: a backend mount works as
/// without the option.
#[tokio::test]
async fn a_backend_mount_is_not_cached() {
    let tmp = temp_dir("cached-backend");
    let data = pattern(200_000, 6);
    std::fs::write(tmp.path().join("data"), &data).unwrap();
    let want: u64 = data.iter().map(|b| *b as u64).sum();

    let backend = Arc::new(Audited {
        root: tmp.path().to_path_buf(),
        reads: Default::default(),
    });
    let mut sandbox = boot(vec![
        Mount::backend(backend.clone(), "/mnt", true).cached(true),
    ]);
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
for _ in range(5):
    got = rd(fd, 0, 1 << 20)
print('read', len(got), sum(got))
os.close(fd)
"#,
    )
    .await;
    assert!(out.contains(&format!("read 200000 {want}")), "{out}");
    assert_eq!(fetched(&sandbox), 0);
    let reads = backend.reads.load(std::sync::atomic::Ordering::Relaxed);
    // Five passes of 49 reads and the one that finds the end.
    assert!(reads >= 250, "{reads}");
}

#[tokio::test]
async fn a_file_mmapped_by_the_guest_is_filled_from_the_cache() {
    let tmp = temp_dir("cached-mmap");
    let data = pattern(3 << 20, 7);
    std::fs::write(tmp.path().join("data"), &data).unwrap();
    settle().await;
    let want: u64 = data.iter().step_by(1000).map(|b| *b as u64).sum();
    let mut host_reads = Vec::new();
    for cached in [true, false] {
        let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(cached)]);
        let out = run(
            &mut sandbox,
            r#"
import mmap
fd = os.open('/mnt/data', os.O_RDONLY)
m = mmap.mmap(fd, 0, prot=mmap.PROT_READ, flags=mmap.MAP_PRIVATE)
print('mmap', len(m), sum(m[::1000]))
m.close(); os.close(fd)
"#,
        )
        .await;
        assert!(
            out.contains(&format!("mmap {} {want}", 3 << 20)),
            "cached={cached}: {out}"
        );
        host_reads.push(served(&sandbox) + fetched(&sandbox));
    }
    assert!(
        host_reads[0] * 10 < host_reads[1],
        "an mmap of a cached file is filled by copies, not host reads: {host_reads:?}"
    );
}

/// A file changed in the last two seconds is not cached: its size and
/// times could be left as they are by a change made now, within one tick
/// of the host's clock.  Read as soon as it is written, and again after a
/// cut and a write back to the same size that the clock cannot tell from
/// it, the guest reads each time what the file holds; once the file is
/// left alone, it is cached.
#[tokio::test]
async fn a_file_changed_in_the_last_two_seconds_is_not_cached() {
    let tmp = temp_dir("cached-recent");
    let mut sandbox = boot(vec![
        Mount::ro(tmp.path(), "/r").cached(true),
        Mount::rw(tmp.path(), "/w"),
    ]);
    let out = run(
        &mut sandbox,
        r#"
bad = 0
for i in range(30):
    a, b = bytes([65 + i % 26]) * 9000, bytes([97 + i % 26]) * 9000
    with open('/w/f', 'wb') as f:
        f.write(a)
    fd = os.open('/r/f', os.O_RDONLY)
    bad += rd(fd, 0, 1 << 20) != a
    os.close(fd)
    w = os.open('/w/f', os.O_WRONLY)
    os.ftruncate(w, 0); os.pwrite(w, b, 0); os.close(w)
    fd = os.open('/r/f', os.O_RDONLY)
    bad += rd(fd, 0, 1 << 20) != b
    os.close(fd)
print('stale', bad)
"#,
    )
    .await;
    assert!(out.contains("stale 0"), "{out}");
    assert_eq!(fetched(&sandbox), 0, "nothing was cached");

    settle().await;
    let read =
        "fd = os.open('/r/f', os.O_RDONLY)\nprint('read', rd(fd, 0, 1 << 20)[:3])\nos.close(fd)";
    for _ in 0..2 {
        let out = run(&mut sandbox, read).await;
        assert!(out.contains("read b'ddd'"), "{out}");
    }
    // The piece; and twice at the end of each pass: the read that reaches
    // it, and the one that finds nothing.
    assert_eq!(fetched(&sandbox), 1 + 2 * 2, "cached");
}

/// The guest changes a cached file through a writable mount of the same
/// directory: that is a change from outside, like the host's.  Written in
/// place, cut and written back to the same size, replaced by a rename,
/// removed and made again (with the removed file's inode number, where
/// the file system gives it): each time a descriptor held on the cached
/// mount reads what it held of the file as it was, or what the file
/// holds; a part it does not hold, an open, and every read after either,
/// what the file holds.  Never another file's bytes, nor bytes no file
/// held.
#[tokio::test]
async fn a_change_through_a_writable_mount_of_the_same_directory_is_a_change_from_outside() {
    let data = pattern(300_000, 2);
    // Each step: the host lets the file settle, the guest reads it through
    // the cached mount, changes it through the writable one, and reads
    // through the descriptor it held and through a new one.
    let steps = [
        r#"
w = os.open('/w/data', os.O_WRONLY)
os.pwrite(w, b'NEW-IN-PLACE', 8192)
os.pwrite(w, b'NEW-NOT-HELD', 200_000)
os.close(w)
print('a held', os.pread(r, 12, 8192))
print('a not held', os.pread(r, 12, 200_000))
print('a held after', os.pread(r, 12, 8192))
"#,
        r#"
w = os.open('/w/data', os.O_WRONLY)
os.ftruncate(w, 0); os.pwrite(w, b'R' * 300_000, 0); os.close(w)
print('b held', os.pread(r, 4, 0))
f = os.open('/r/data', os.O_RDONLY)
print('b opened again', os.pread(f, 4, 0), sha(rd(f, 0, 1 << 20)) == sha(b'R' * 300_000))
os.close(f)
print('b held after', os.pread(r, 4, 0))
"#,
        r#"
with open('/w/new', 'wb') as f:
    f.write(b'Q' * 300_000)
os.rename('/w/new', '/w/data')
print('c held', os.pread(r, 4, 0))
f = os.open('/r/data', os.O_RDONLY)
print('c opened again', os.pread(f, 4, 0), len(rd(f, 0, 1 << 20)))
os.close(f)
"#,
        r#"
os.unlink('/w/data')
with open('/w/data', 'wb') as f:
    f.write(b'Z' * 300_000)
print('d held', os.pread(r, 4, 0))
print('d past the end', len(os.pread(r, 10, 300_000)))
print('d held after', os.pread(r, 4, 0))
"#,
    ];
    let mut seen = Vec::new();
    for cached in [true, false] {
        let tmp = temp_dir("cached-same-dir");
        std::fs::write(tmp.path().join("data"), &data).unwrap();
        let mut sandbox = boot(vec![
            Mount::ro(tmp.path(), "/r").cached(cached),
            Mount::rw(tmp.path(), "/w"),
        ]);
        let mut out = String::new();
        for (i, step) in steps.iter().enumerate() {
            settle().await;
            let fetches = fetched(&sandbox);
            let warm = format!(
                "f = os.open('/r/data', os.O_RDONLY)\nprint('{i} warm', len(rd(f, 0, {})))\nos.close(f)\n",
                if i == 0 { 100_000 } else { 1 << 20 }
            );
            let held = if i == 0 {
                "builtins.r = os.open('/r/data', os.O_RDONLY)\n"
            } else {
                ""
            };
            out += &run(&mut sandbox, &format!("{held}{warm}r = builtins.r\n{step}")).await;
            assert_eq!(fetched(&sandbox) > fetches, cached, "step {i} cached");
        }
        seen.push(out);
    }
    let (cached, plain) = (&seen[0], &seen[1]);
    let old = |at: usize, n: usize| bytes_repr(&data[at..at + n]);
    // Read through the held descriptor before anything asked the host:
    // the file as it was.
    let stale = [
        ("a held", old(8192, 12)),
        ("b held", old(0, 4)),
        ("c held", "b'RRRR'".to_string()),
        ("d held", "b'QQQQ'".to_string()),
    ];
    for (line, want) in &stale {
        let got = cached
            .lines()
            .find(|l| l.starts_with(&format!("{line} ")))
            .unwrap();
        assert_eq!(got, format!("{line} {want}"), "{cached}");
    }
    for line in [
        "a held b'NEW-IN-PLACE'",
        "a not held b'NEW-NOT-HELD'",
        "a held after b'NEW-IN-PLACE'",
        "b held b'RRRR'",
        "b opened again b'RRRR' True",
        "b held after b'RRRR'",
        "c held b'QQQQ'",
        "c opened again b'QQQQ' 300000",
        "d held b'ZZZZ'",
        "d past the end 0",
        "d held after b'ZZZZ'",
    ] {
        assert!(plain.contains(line), "{line}: {plain}");
    }
    // Every other line is the same, cached or not.
    let other = |out: &str| -> Vec<String> {
        out.lines()
            .filter(|l| !stale.iter().any(|(s, _)| l.starts_with(&format!("{s} "))))
            .map(str::to_owned)
            .collect()
    };
    assert_eq!(other(cached), other(plain));
}

/// `b` as Python prints a bytes object.
fn bytes_repr(b: &[u8]) -> String {
    let quote = if b.contains(&b'\'') && !b.contains(&b'"') {
        '"'
    } else {
        '\''
    };
    let mut s = format!("b{quote}");
    for &c in b {
        match c {
            b'\\' => s.push_str("\\\\"),
            c if c == quote as u8 => s.push_str(&format!("\\{quote}")),
            b'\t' => s.push_str("\\t"),
            b'\n' => s.push_str("\\n"),
            b'\r' => s.push_str("\\r"),
            0x20..0x7f => s.push(c as char),
            _ => s.push_str(&format!("\\x{c:02x}")),
        }
    }
    s.push(quote);
    s
}

/// The guest gives a cached file's path to another file through a
/// writable mount of the directory, removes that one, and writes through
/// a descriptor it held there, which makes a new file under the path (one
/// that may get the removed file's inode number).  Descriptors held on
/// the cached mount read what was held of the files they opened, or what
/// the path names, as on a plain mount; never the other file's bytes.
#[cfg(unix)]
#[tokio::test]
async fn a_file_replaced_and_removed_through_a_writable_mount_is_never_read_as_another() {
    let mut seen = Vec::new();
    for cached in [true, false] {
        let tmp = temp_dir("cached-stale-node");
        // g first: a file system gives the lowest free number to the
        // next file made, and g's is free once g is removed.
        std::fs::write(tmp.path().join("g"), vec![b'G'; 200_000]).unwrap();
        std::fs::write(tmp.path().join("f0"), vec![b'F'; 200_000]).unwrap();
        std::fs::hard_link(tmp.path().join("f0"), tmp.path().join("keep")).unwrap();
        settle().await;
        let mut sandbox = boot(vec![
            Mount::ro(tmp.path(), "/a").cached(cached),
            Mount::rw(tmp.path(), "/b"),
        ]);
        let mut out = run(
            &mut sandbox,
            r#"
def sig(b):
    if isinstance(b, int):
        return 'errno %d' % b
    return '%d:%s' % (len(b), ''.join('%s%d' % (chr(c), b.count(bytes([c]))) for c in sorted(set(b))))
def att(f):
    try:
        return f()
    except OSError as e:
        return e.errno
builtins.sig, builtins.att = sig, att
fa = os.open('/a/f0', os.O_RDONLY)
fg = os.open('/a/g', os.O_RDONLY)
fb = os.open('/b/f0', os.O_RDWR)
print('1', sig(os.pread(fa, 4096, 0)), sig(os.pread(fg, 4096, 0)), sig(os.pread(fb, 4096, 0)))
os.rename('/b/g', '/b/f0')
print('2', sig(os.pread(fa, 4096, 0)), sig(os.pread(fa, 4096, 8192)))
os.unlink('/b/f0')
print('3', os.path.exists('/a/f0'))
os.pwrite(fb, b'N' * 100, 0)
print('4', os.fstat(fa).st_size)
print('5', sig(os.pread(fa, 4096, 0)), sig(os.pread(fa, 4096, 8192)), sig(os.pread(fa, 70000, 0)))
print('6', sig(os.pread(fb, 4096, 0)), sig(rd(os.open('/a/keep', os.O_RDONLY), 0, 1 << 20)))
f = os.open('/a/f0', os.O_RDONLY)
print('7', sig(rd(f, 0, 1 << 20)), sig(att(lambda: os.pread(fg, 4096, 0))))
os.close(f)
builtins.fa, builtins.fg = fa, fg
"#,
        )
        .await;
        // Left alone, the new file is cached as itself.
        settle().await;
        out += &run(
            &mut sandbox,
            r#"
f = os.open('/a/f0', os.O_RDONLY)
print('8', sig(rd(f, 0, 1 << 20)), sig(rd(f, 0, 1 << 20)), sig(att(lambda: os.pread(fg, 4096, 0))))
"#,
        )
        .await;
        seen.push(out);
    }
    let (cached, plain) = (&seen[0], &seen[1]);
    for line in [
        "1 4096:F4096 4096:G4096 4096:F4096",
        "2 4096:G4096 4096:G4096",
        "3 False",
        "4 100",
        "5 100:N100 0: 100:N100",
        "6 100:N100 200000:F200000",
        "7 100:N100 errno 2",
        "8 100:N100 100:N100 errno 2",
    ] {
        assert!(plain.contains(line), "{line}: {plain}");
    }
    // Through the cached mount, fa reads what was held of the file it
    // opened (all F) until it reads a part not held (past the first
    // piece), and fg what was held of g until g's number is found on
    // another file and what is held of g dropped.
    for line in [
        "1 4096:F4096 4096:G4096 4096:F4096",
        "2 4096:F4096 4096:F4096",
        "3 False",
        "4 100",
        "5 4096:F4096 4096:F4096 65536:F65536",
        "6 100:N100 200000:F200000",
    ] {
        assert!(cached.contains(line), "{line}: {cached}");
    }
    for (n, l) in cached.lines().enumerate() {
        // No line reads G through fa or the new file, nor F through fg.
        let fields: Vec<&str> = l.split(' ').collect();
        match fields[0] {
            "7" => assert!(
                l == "7 100:N100 errno 2" || l == "7 100:N100 4096:G4096",
                "{n}: {cached}"
            ),
            "8" => assert!(
                l == "8 100:N100 100:N100 errno 2" || l == "8 100:N100 100:N100 4096:G4096",
                "{n}: {cached}"
            ),
            _ => {}
        }
    }
}

/// A descriptor opened, through the writable mount, on a path that named
/// a directory, cuts a regular file that the path names once the guest
/// moved the symbolic link it went through.  A descriptor held on that
/// file on the cached mount reads what it held of it, then, past that,
/// where the file now ends; a new open, the file as it is.
#[cfg(unix)]
#[tokio::test]
async fn a_cut_through_a_descriptor_opened_on_a_directory_reads_as_a_change_from_outside() {
    let mut seen = Vec::new();
    for cached in [true, false] {
        let tmp = temp_dir("cached-kind");
        std::fs::create_dir(tmp.path().join("d")).unwrap();
        std::fs::write(tmp.path().join("d/d"), vec![b'A'; 45_000]).unwrap();
        settle().await;
        let mut sandbox = boot(vec![
            Mount::ro(tmp.path(), "/a").cached(cached),
            Mount::rw(tmp.path(), "/w"),
        ]);
        let out = run(
            &mut sandbox,
            r#"
def attempt(f):
    try:
        return f()
    except OSError as e:
        return 'errno %d' % e.errno
os.symlink('d', '/w/L')
through = os.open('/w/L', os.O_RDONLY)
os.rename('/w/L', '/w/d/L2')
fd = os.open('/a/d/d', os.O_RDONLY)
print('1', len(rd(fd, 0, 1 << 20)), os.fstat(through).st_size)
print('2', attempt(lambda: os.ftruncate(through, 100)))
print('3', os.fstat(fd).st_size, len(os.pread(fd, 4096, 0)), len(rd(fd, 0, 1 << 20)), len(os.pread(fd, 70000, 0)))
f2 = os.open('/a/d/d', os.O_RDONLY)
print('4', rd(f2, 0, 1 << 20) == b'A' * 100, rd(fd, 0, 1 << 20) == b'A' * 100)
"#,
        )
        .await;
        seen.push(out);
    }
    let (cached, plain) = (&seen[0], &seen[1]);
    assert!(plain.contains("3 100 100 100 100"), "{plain}");
    // Held: 4096 bytes of the file as it was, then all it held, up to
    // the read past it that finds the new end.  Every byte read is an A
    // the file held there.
    assert!(cached.contains("3 100 4096 45000 100"), "{cached}");
    let rest = |out: &str| -> Vec<String> {
        out.lines()
            .filter(|l| !l.starts_with("3 "))
            .map(str::to_owned)
            .collect()
    };
    assert_eq!(rest(cached), rest(plain));
    assert!(plain.contains("4 True True"), "{plain}");
}

/// A host gives the number of a file that was removed to one made after
/// it.  A descriptor the guest holds on the removed file reads what was
/// held of it, or fails as on a plain mount once the guest looked at the
/// new file; the new file reads as itself.  Never one file's bytes
/// through the other.
#[cfg(unix)]
#[tokio::test]
async fn a_file_given_a_removed_file_s_number_never_reads_as_that_file() {
    use std::os::unix::fs::MetadataExt;
    let mut seen = Vec::new();
    for cached in [true, false] {
        let tmp = temp_dir("cached-reuse");
        let p = tmp.path().join("p");
        std::fs::write(&p, vec![b'P'; 200_000]).unwrap();
        let ino = std::fs::metadata(&p).unwrap().ino();
        settle().await;
        let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").cached(cached)]);
        let out = run(
            &mut sandbox,
            "builtins.fd = os.open('/mnt/p', os.O_RDONLY)\nprint('held', rd(builtins.fd, 0, 1 << 20) == b'P' * 200000)",
        )
        .await;
        assert!(out.contains("held True"), "{out}");
        assert_eq!(fetched(&sandbox) > 0, cached);

        std::fs::remove_file(&p).unwrap();
        let q = tmp.path().join("q");
        let mut reused = false;
        for i in 0..200 {
            std::fs::write(&q, vec![b'Q'; 200_000]).unwrap();
            if std::fs::metadata(&q).unwrap().ino() == ino {
                reused = true;
                break;
            }
            std::fs::rename(&q, tmp.path().join(format!("other{i}"))).unwrap();
        }
        if !reused {
            // ext4 reuses the number at once; tmpfs and APFS do not, and
            // leave nothing to test here: say so, and fail on Linux unless
            // told the temporary directory is on such a file system.
            let why = "the host's file system did not reuse the inode number: \
                       nothing was tested (TMPDIR on tmpfs?)";
            if cfg!(target_os = "linux") && std::env::var_os("HLUK_TEST_NO_INODE_REUSE").is_none() {
                panic!("{why}; set HLUK_TEST_NO_INODE_REUSE=1 to skip");
            }
            eprintln!("SKIPPED: {why}");
            return;
        }
        let script = r#"
def attempt(f):
    try:
        return f()[:4]
    except OSError as e:
        return 'errno %d' % e.errno
q = os.open('/mnt/q', os.O_RDONLY)
print('q', rd(q, 0, 1 << 20) == b'Q' * 200000)
print('held', attempt(lambda: os.pread(builtins.fd, 4096, 0)), attempt(lambda: os.pread(builtins.fd, 4096, 100000)))
print('q again', rd(q, 0, 1 << 20) == b'Q' * 200000)
os.close(q)
"#;
        // At once, with q too new to be cached; then once q has settled.
        let mut out = run(&mut sandbox, script).await;
        settle().await;
        let fetches = fetched(&sandbox);
        out += &run(&mut sandbox, script).await;
        assert_eq!(fetched(&sandbox) > fetches, cached, "q cached");
        seen.push(out);
    }
    let (cached, plain) = (&seen[0], &seen[1]);
    assert_eq!(plain.matches("held errno 2 errno 2").count(), 2, "{plain}");
    assert_eq!(cached.matches("q True").count(), 2, "{cached}");
    assert_eq!(cached.matches("q again True").count(), 2, "{cached}");
    // The held descriptor: the removed file's own bytes while q is not
    // cached, then the host's answer once q is.
    let held: Vec<&str> = cached.lines().filter(|l| l.starts_with("held ")).collect();
    assert_eq!(
        held,
        ["held b'PPPP' b'PPPP'", "held errno 2 errno 2"],
        "{cached}"
    );
}

/// A file the guest reaches by several names is one file in the cache:
/// read through one, it is read through each other without fetching it
/// again.  The names: the same directory mounted twice, a hard link, a
/// symbolic link, and a directory the host links.  Changed through a
/// writable mount, it is read as it is through each name opened again.
#[tokio::test]
async fn a_file_reached_by_several_names_is_one_file_in_the_cache() {
    let tmp = temp_dir("cached-names");
    std::fs::write(tmp.path().join("data"), pattern(100_000, 4)).unwrap();
    std::fs::hard_link(tmp.path().join("data"), tmp.path().join("hard")).unwrap();
    std::os::unix::fs::symlink("data", tmp.path().join("sym")).unwrap();
    std::fs::create_dir(tmp.path().join("dir")).unwrap();
    std::fs::write(tmp.path().join("dir/inner"), vec![b'I'; 5000]).unwrap();
    std::os::unix::fs::symlink("dir", tmp.path().join("hostdirlink")).unwrap();
    settle().await;
    let mut sandbox = boot(vec![
        Mount::ro(tmp.path(), "/a").cached(true),
        Mount::ro(tmp.path(), "/b").cached(true),
        Mount::rw(tmp.path(), "/w"),
    ]);
    let names = ["/a/data", "/b/data", "/a/hard", "/b/sym"];
    let read_all = |names: &[&str]| -> String {
        names
            .iter()
            .map(|n| {
                format!(
                    "fd = os.open('{n}', os.O_RDONLY)\nprint('{n}', sha(rd(fd, 0, 1 << 20)))\nos.close(fd)\n"
                )
            })
            .collect()
    };
    let out = run(&mut sandbox, &read_all(&names[..1])).await;
    let first = fetched(&sandbox);
    // Two pieces; and twice at the end, by the read that reaches it and
    // the one that finds nothing.
    assert_eq!(first, 2 + 2);
    let out2 = run(&mut sandbox, &read_all(&names)).await;
    assert_eq!(
        fetched(&sandbox) - first,
        2 * names.len() as u64,
        "only the end, through each name: {out2}"
    );
    let digest = out.split_whitespace().nth(1).unwrap();
    assert_eq!(out2.matches(digest).count(), names.len(), "{out2}");

    let inner = ["/a/dir/inner", "/b/hostdirlink/inner"];
    run(&mut sandbox, &read_all(&inner[..1])).await;
    let before = fetched(&sandbox);
    run(&mut sandbox, &read_all(&inner[1..])).await;
    assert_eq!(fetched(&sandbox) - before, 2, "the end only");

    // Changed through the writable mount: each name, opened again, reads
    // the file as it is.
    let out = run(
        &mut sandbox,
        &format!(
            "w = os.open('/w/hard', os.O_WRONLY)\nos.pwrite(w, b'THROUGH-THE-LINK', 4096)\nos.close(w)\n{}",
            names
                .iter()
                .map(|n| format!(
                    "fd = os.open('{n}', os.O_RDONLY)\nprint('{n}', os.pread(fd, 16, 4096))\nos.close(fd)\n"
                ))
                .collect::<String>()
        ),
    )
    .await;
    assert_eq!(
        out.matches("b'THROUGH-THE-LINK'").count(),
        names.len(),
        "{out}"
    );
}
