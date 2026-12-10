// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

//! A mount made with [`Mount::mapped`]: the guest maps the files it reads
//! again and again from the host's page cache, and reads them without host
//! calls.  What it reads must stay what the files hold, whoever changes
//! them, across a snapshot and a restore too.
//!
//! The guest is the Python rootfs.  A test tells a read served by the
//! mapping from one served by the host by counting host calls in the
//! sandbox's profile.
#![cfg(all(target_os = "linux", target_arch = "x86_64"))]
mod common;

use std::io::{self, Seek, SeekFrom, Write};
use std::path::Path;
use std::sync::Arc;

use common::{require_rootfs, temp_dir};
use hyperlight_unikraft::{
    AppSandbox, DirEntry, FileStat, FsBackend, FsFuture, Mount, SandboxBuilder,
};

/// How many times the host function (or entry) `label` ran, by the profile.
fn calls(sandbox: &AppSandbox, label: &str) -> u64 {
    sandbox
        .profile()
        .report()
        .lines()
        .find_map(|line| {
            let rest = line.strip_prefix(label)?;
            // The label is the whole first column: "host fs_map" is not
            // "host fs_map_refresh".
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
/// through small reads, the kind a mapping serves, and `hx` prints bytes.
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
def warm(fd):
    for i in range(8):
        os.pread(fd, 4096, i * 4096)
def sha(b):
    return hashlib.sha256(b).hexdigest()
"#;
    sandbox.run(format!("{prelude}\n{script}")).await.unwrap();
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

#[tokio::test]
async fn a_file_read_again_and_again_is_mapped_and_read_without_host_calls() {
    let tmp = temp_dir("mapped-reads");
    let data = pattern(1 << 20, 1);
    std::fs::write(tmp.path().join("data"), &data).unwrap();

    for mapped in [true, false] {
        let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").mapped(mapped)]);
        let out = run(
            &mut sandbox,
            r#"
fd = os.open('/mnt/data', os.O_RDONLY)
got = b''.join(os.pread(fd, 4096, (i * 37 % 256) * 4096) for i in range(300))
print('sum', sha(got)[:0] + str(sum(got)))
print('tail', os.pread(fd, 4096, (1 << 20) - 100).hex())
print('past', len(os.pread(fd, 4096, 1 << 20)), len(os.pread(fd, 4096, 5 << 20)))
os.close(fd)
"#,
        )
        .await;
        let want: u64 = (0..300usize)
            .flat_map(|i| {
                let at = (i * 37 % 256) * 4096;
                data[at..at + 4096].iter().map(|b| *b as u64)
            })
            .sum();
        assert!(
            out.contains(&format!("sum {want}")),
            "mapped={mapped}: {out}"
        );
        assert!(
            out.contains(&format!("tail {}", sha(&data[(1 << 20) - 100..]))),
            "the last, partial read ends at the end of the file (mapped={mapped}): {out}"
        );
        assert!(out.contains("past 0 0"), "mapped={mapped}: {out}");

        let reads = calls(&sandbox, "host fs_read_bytes");
        if mapped {
            assert_eq!(calls(&sandbox, "host fs_map"), 1);
            assert_eq!(calls(&sandbox, "host fs_unmap"), 1, "given back on close");
            // The reads before the file was mapped, and those at and past
            // its end, which only the host can answer.
            assert!(
                reads <= 8,
                "mapped reads still called the host {reads} times"
            );
        } else {
            assert_eq!(calls(&sandbox, "host fs_map"), 0);
            assert!(reads >= 300, "{reads}");
        }
    }
}

#[tokio::test]
async fn a_mapped_file_reads_what_the_guest_and_the_host_then_write() {
    let tmp = temp_dir("mapped-writes");
    let path = tmp.path().join("data");
    std::fs::write(&path, pattern(64 * 1024, 2)).unwrap();
    let mut sandbox = boot(vec![Mount::rw(tmp.path(), "/mnt").mapped(true)]);

    // The guest's own write, in place and past the end, through another
    // descriptor of the same file.
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
warm(fd)
w = os.open('/mnt/data', os.O_WRONLY)
os.pwrite(w, b'GUEST-WROTE-THIS', 8192)
print('in place', os.pread(fd, 16, 8192))
os.pwrite(w, b'x' * 5000 + b'THE-NEW-END', 64 * 1024)
print('grown', os.pread(fd, 11, 64 * 1024 + 5000), len(rd(fd, 0, 1 << 20)))
os.close(w)
builtins.kept = fd
"#,
    )
    .await;
    assert!(out.contains("in place b'GUEST-WROTE-THIS'"), "{out}");
    assert!(out.contains("grown b'THE-NEW-END' 70547"), "{out}");
    assert_eq!(calls(&sandbox, "host fs_map"), 1);

    // The host's write, in place: no call tells the guest, and none is
    // needed, the mapping being the host's page cache.
    write_in_place(&path, 4096, b"HOST-WROTE-THIS");
    let reads = calls(&sandbox, "host fs_read_bytes");
    let out = run(
        &mut sandbox,
        "print('host', os.pread(builtins.kept, 15, 4096))",
    )
    .await;
    assert!(out.contains("host b'HOST-WROTE-THIS'"), "{out}");
    assert_eq!(
        calls(&sandbox, "host fs_read_bytes"),
        reads,
        "the read after the host's write was still a mapped one"
    );

    // The host appends: the guest reads the new bytes (through the host,
    // which alone knows they are there), and from then on from the mapping.
    std::fs::OpenOptions::new()
        .append(true)
        .open(&path)
        .unwrap()
        .write_all(b"APPENDED-BY-THE-HOST")
        .unwrap();
    let refreshes = calls(&sandbox, "host fs_map_refresh");
    let out = run(
        &mut sandbox,
        r#"
fd = builtins.kept
print('appended', os.pread(fd, 100, 70547))
print('again', os.pread(fd, 20, 70547), os.fstat(fd).st_size)
"#,
    )
    .await;
    assert!(out.contains("appended b'APPENDED-BY-THE-HOST'"), "{out}");
    assert!(out.contains("again b'APPENDED-BY-THE-HOST' 70567"), "{out}");
    assert_eq!(
        calls(&sandbox, "host fs_map_refresh"),
        refreshes + 1,
        "the read that found more than the mapping held had its size recorded again"
    );
}

#[tokio::test]
async fn a_truncate_by_the_guest_is_the_end_of_a_mapped_file_at_once() {
    let tmp = temp_dir("mapped-truncate");
    std::fs::write(tmp.path().join("data"), pattern(256 * 1024, 3)).unwrap();
    // The same directory twice: a file mapped through one mount is cut
    // through the other, which the first mount's node never hears of.
    let mut sandbox = boot(vec![
        Mount::rw(tmp.path(), "/a").mapped(true),
        Mount::rw(tmp.path(), "/b").mapped(true),
    ]);
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/a/data', os.O_RDWR)
warm(fd)
print('before', len(rd(fd, 0, 1 << 20)))
os.ftruncate(fd, 10000)
print('cut', len(rd(fd, 0, 1 << 20)), len(os.pread(fd, 4096, 8192)), len(os.pread(fd, 4096, 200000)))
os.truncate('/b/data', 5000)
print('cut again', len(rd(fd, 0, 1 << 20)), len(os.pread(fd, 4096, 4096)), len(os.pread(fd, 4096, 8192)))
os.pwrite(fd, b'Z' * 100, 300000)
print('grown', len(rd(fd, 0, 1 << 20)), os.pread(fd, 4, 300096), os.pread(fd, 4, 100000))
os.close(fd)
"#,
    )
    .await;
    assert!(out.contains("before 262144"), "{out}");
    assert!(out.contains("cut 10000 1808 0"), "{out}");
    assert!(out.contains("cut again 5000 904 0"), "{out}");
    assert!(
        out.contains("grown 300100 b'ZZZZ' b'\\x00\\x00\\x00\\x00'"),
        "{out}"
    );
    assert_eq!(
        std::fs::metadata(tmp.path().join("data")).unwrap().len(),
        300100
    );
}

#[tokio::test]
async fn a_file_that_outgrows_its_room_is_mapped_again() {
    let tmp = temp_dir("mapped-grow");
    std::fs::write(tmp.path().join("data"), pattern(100_000, 4)).unwrap();
    let mut sandbox = boot(vec![Mount::rw(tmp.path(), "/mnt").mapped(true)]);
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDWR)
warm(fd)
block = bytes(range(256)) * 4096
for i in range(12):
    os.pwrite(fd, block, 100_000 + i * len(block))
end = 100_000 + 12 * len(block)
for round in range(3):
    print('end', round, os.pread(fd, 16, end - 16).hex(), len(os.pread(fd, 4096, end - 100)))
print('first', sum(os.pread(fd, 4096, 0)))
os.close(fd)
"#,
    )
    .await;
    for round in 0..3 {
        assert!(
            out.contains(&format!("end {round} f0f1f2f3f4f5f6f7f8f9fafbfcfdfeff 100")),
            "{out}"
        );
    }
    let first: u64 = pattern(100_000, 4)[..4096].iter().map(|b| *b as u64).sum();
    assert!(out.contains(&format!("first {first}")), "{out}");
    assert!(
        calls(&sandbox, "host fs_map") >= 2,
        "12 MiB past a 100 kB file's room: mapped anew"
    );
    assert_eq!(
        calls(&sandbox, "host fs_map"),
        calls(&sandbox, "host fs_unmap")
    );
}

#[tokio::test]
async fn a_path_given_another_file_is_read_as_that_file_when_opened_again() {
    let tmp = temp_dir("mapped-replace");
    let path = tmp.path().join("data");
    std::fs::write(&path, b"old ".repeat(8192)).unwrap();
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").mapped(true)]);
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
warm(fd)
print('first', os.pread(fd, 4, 0))
builtins.kept = fd
"#,
    )
    .await;
    assert!(out.contains("first b'old '"), "{out}");

    // As an editor saves: a new file renamed over the old one.
    let new = tmp.path().join("data.new");
    std::fs::write(&new, b"new ".repeat(100)).unwrap();
    std::fs::rename(&new, &path).unwrap();
    let out = run(
        &mut sandbox,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('reopened', os.pread(fd, 4, 0), len(rd(fd, 0, 1 << 20)))
warm(fd)
print('mapped again', os.pread(fd, 4, 396), len(rd(fd, 0, 1 << 20)))
os.close(fd); os.close(builtins.kept)
"#,
    )
    .await;
    assert!(out.contains("reopened b'new ' 400"), "{out}");
    assert!(out.contains("mapped again b'new ' 400"), "{out}");
    assert!(
        calls(&sandbox, "host fs_map") >= 2,
        "the old mapping was given up"
    );
    assert_eq!(
        calls(&sandbox, "host fs_map"),
        calls(&sandbox, "host fs_unmap")
    );
}

#[tokio::test]
async fn a_snapshot_holds_no_mapped_file_and_a_restored_guest_maps_afresh() {
    let tmp = temp_dir("mapped-snapshot");
    let path = tmp.path().join("data");
    std::fs::write(&path, pattern(512 * 1024, 5)).unwrap();
    let mut sandbox = boot(vec![Mount::rw(tmp.path(), "/mnt").mapped(true)]);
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
    assert_eq!(calls(&sandbox, "host fs_map"), 1);

    // The guest gives the file up for the snapshot, which therefore holds
    // none of its pages: what the file holds afterwards is what the guest
    // reads, in this sandbox, which carries on from the snapshot...
    let snapshot = sandbox.snapshot().unwrap();
    assert_eq!(calls(&sandbox, "entry hostfs_unmap"), 1);
    write_in_place(&path, 0, b"AFTER-THE-SNAPSHOT");
    let out = run(
        &mut sandbox,
        "print('carried on', os.pread(builtins.kept, 18, 0), len(rd(builtins.kept, 0, 1 << 20)))",
    )
    .await;
    assert!(
        out.contains("carried on b'AFTER-THE-SNAPSHOT' 524288"),
        "{out}"
    );
    assert_eq!(
        calls(&sandbox, "host fs_map"),
        2,
        "mapped again after the snapshot"
    );

    // ...and in one restored from it, whose descriptor is the snapshot's.
    write_in_place(&path, 0, b"AFTER-THE-RESTORE!");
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
    let reads = calls(&sandbox, "host fs_read_bytes");
    let out = run(
        &mut sandbox,
        "print('again', len(rd(builtins.kept, 0, 1 << 20)))",
    )
    .await;
    assert!(out.contains("again 524288"), "{out}");
    assert_eq!(
        calls(&sandbox, "host fs_read_bytes") - reads,
        1,
        "mapped in the restored guest: only the read that finds the end asks the host"
    );

    // A second snapshot with nothing mapped since the restore's own
    // mapping was dropped costs no entry; one with a mapping does.
    sandbox.snapshot().unwrap();
    assert_eq!(calls(&sandbox, "entry hostfs_unmap"), 2);
    sandbox.snapshot().unwrap();
    assert_eq!(calls(&sandbox, "entry hostfs_unmap"), 2);

    // A sandbox made from the snapshot, with the mount not mapped: the
    // guest follows the host it resumes on.
    drop(sandbox);
    let mut plain = SandboxBuilder::from_snapshot(snapshot)
        .mount(Mount::rw(tmp.path(), "/mnt"))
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
    assert_eq!(calls(&plain, "host fs_map"), 0);
}

#[tokio::test]
async fn a_read_only_mapped_mount_refuses_writes_and_closes_give_mappings_back() {
    let tmp = temp_dir("mapped-ro");
    for i in 0..40 {
        std::fs::write(
            tmp.path().join(format!("f{i}")),
            pattern(40_000 + i, i as u8),
        )
        .unwrap();
    }
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").mapped(true)]);
    let out = run(
        &mut sandbox,
        r#"
total = 0
for round in range(2):
    for i in range(40):
        fd = os.open('/mnt/f%d' % i, os.O_RDONLY)
        for _ in range(3):
            total += len(rd(fd, 0, 1 << 20))
        os.close(fd)
print('total', total)
for attempt in (lambda: os.open('/mnt/f0', os.O_WRONLY), lambda: os.truncate('/mnt/f0', 0), lambda: os.unlink('/mnt/f0')):
    try:
        attempt(); print('wrote')
    except OSError as e:
        print('refused', e.errno)
"#,
    )
    .await;
    let want: usize = (0..40).map(|i| (40_000 + i) * 6).sum();
    assert!(out.contains(&format!("total {want}")), "{out}");
    assert_eq!(out.matches("refused 30").count(), 3, "{out}");
    assert_eq!(calls(&sandbox, "host fs_map"), 80);
    assert_eq!(calls(&sandbox, "host fs_unmap"), 80);
}

/// The restriction `Mount::mapped` documents, as it is met: a file cut
/// short from outside the sandbox while the guest has it mapped.  The guest
/// reads a page the file no longer has; that ends this sandbox with an
/// error, and nothing else: the host process and its other sandboxes go on.
#[tokio::test]
async fn a_file_cut_short_from_outside_ends_the_sandbox_and_only_it() {
    let tmp = temp_dir("mapped-cut");
    let path = tmp.path().join("data");
    std::fs::write(&path, pattern(256 * 1024, 8)).unwrap();
    let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").mapped(true)]);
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
    assert_eq!(calls(&sandbox, "host fs_map"), 1);

    std::fs::OpenOptions::new()
        .write(true)
        .open(&path)
        .unwrap()
        .set_len(4096)
        .unwrap();
    // What the file still has reads right.
    let out = run(
        &mut sandbox,
        "print('head', len(os.pread(builtins.kept, 4096, 0)))",
    )
    .await;
    assert!(out.contains("head 4096"), "{out}");
    // What it lost does not.
    let lost = sandbox
        .run("print('lost', len(os.pread(builtins.kept, 4096, 128 * 1024)))")
        .await;
    assert!(lost.is_err(), "read {:?}", sandbox.drain_output());

    let mut other = boot(vec![Mount::ro(tmp.path(), "/mnt").mapped(true)]);
    let out = run(
        &mut other,
        r#"
fd = os.open('/mnt/data', os.O_RDONLY)
print('after', len(rd(fd, 0, 1 << 20)), len(rd(fd, 0, 1 << 20)))
"#,
    )
    .await;
    assert!(out.contains("after 4096 4096"), "{out}");
}

/// `hluk run --mount HOST:GUEST:map` with a program started at boot, which
/// runs in the guest's first entry.  The host can hand the sandbox its
/// window only once that entry has ended, and this program never waits for
/// anything: the kernel ends the entry for it.  The program is Python
/// itself as the guest's entry point, reading as it starts (a
/// `sitecustomize` module), before it would wait for a script on stdin.
#[test]
fn a_program_started_at_boot_that_never_idles_gets_its_files_mapped() {
    let tmp = temp_dir("mapped-boot");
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
        (count("host fs_read_bytes"), count("host fs_map"))
    };
    let (reads, maps) = run(format!("{}:/mnt:ro", share.display()));
    assert!(
        reads >= 2000 && maps == 0,
        "unmapped: {reads} reads, {maps} maps"
    );
    let (reads, maps) = run(format!("{}:/mnt:ro:map", share.display()));
    assert!(
        reads < 100,
        "mapped: the host still served {reads} reads ({maps} fs_map calls)"
    );
    assert!(maps >= 1);
}

/// What a program sees when it replaces or removes a file it has open is
/// the same with the file mapped as without: reads and writes through the
/// descriptor it kept go where the path leads, as every hostfs call does.
#[tokio::test]
async fn a_file_the_guest_replaces_or_removes_reads_as_it_does_unmapped() {
    let script = r#"
def attempt(f):
    try:
        return f()
    except OSError as e:
        return 'errno %d' % e.errno
for other in ('/a', '/b'):
    # Replaced by a rename over it, through this mount or the other.
    open('/a/f', 'wb').write(b'A' * 5000)
    fd = os.open('/a/f', os.O_RDWR)
    warm(fd)
    open(other + '/f.tmp', 'wb').write(b'B' * 20000)
    os.rename(other + '/f.tmp', other + '/f')
    print(other, 'replaced', os.pread(fd, 8, 0), os.pread(fd, 8, 4996), len(rd(fd, 0, 1 << 20)))
    os.pwrite(fd, b'own write', 100)
    print(other, 'own write', os.pread(fd, 9, 100), os.fstat(fd).st_size)
    warm(fd)
    print(other, 'again', os.pread(fd, 9, 100), len(rd(fd, 0, 1 << 20)))
    os.close(fd)
    # Removed, then made again.
    open('/a/g', 'wb').write(b'G' * 9000)
    fd = os.open('/a/g', os.O_RDONLY)
    warm(fd)
    os.unlink(other + '/g')
    print(other, 'removed', attempt(lambda: os.pread(fd, 8, 0)), attempt(lambda: os.pread(fd, 8, 8996)))
    open(other + '/g', 'wb').write(b'new')
    print(other, 'made again', attempt(lambda: os.pread(fd, 8, 0)), attempt(lambda: len(rd(fd, 0, 1 << 20))))
    os.close(fd)
    # Moved away, and another file made in its place.
    tag = other[1]
    open('/a/h' + tag, 'wb').write(b'H' * 6000)
    fd = os.open('/a/h' + tag, os.O_RDONLY)
    warm(fd)
    os.rename(other + '/h' + tag, other + '/h.old' + tag)
    open(other + '/h' + tag, 'wb').write(b'n' * 100)
    print(other, 'moved away', attempt(lambda: os.pread(fd, 8, 0)), attempt(lambda: len(rd(fd, 0, 1 << 20))))
    os.close(fd)
    # The same for a file in a directory that is moved away.
    os.mkdir('/a/d' + tag)
    open('/a/d' + tag + '/f', 'wb').write(b'D' * 7000)
    fd = os.open('/a/d' + tag + '/f', os.O_RDONLY)
    warm(fd)
    os.rename(other + '/d' + tag, other + '/e' + tag)
    os.mkdir(other + '/d' + tag)
    open(other + '/d' + tag + '/f', 'wb').write(b'in the new one')
    print(other, 'directory moved', attempt(lambda: os.pread(fd, 8, 0)), attempt(lambda: len(rd(fd, 0, 1 << 20))))
    os.close(fd)
    # Another file's rename and unlink leave a mapped one alone.
    fd = os.open('/a/f', os.O_RDONLY)
    warm(fd)
    open(other + '/x', 'wb').write(b'x'); os.rename(other + '/x', other + '/y'); os.unlink(other + '/y')
    print(other, 'left alone', os.pread(fd, 9, 100), len(rd(fd, 0, 1 << 20)))
    os.close(fd)
"#;
    let mut outputs = Vec::new();
    for mapped in [false, true] {
        let tmp = temp_dir("mapped-replaced");
        let mut sandbox = boot(vec![
            Mount::rw(tmp.path(), "/a").mapped(mapped),
            Mount::rw(tmp.path(), "/b").mapped(mapped),
        ]);
        outputs.push(run(&mut sandbox, script).await);
        if mapped {
            assert!(
                calls(&sandbox, "host fs_map") >= 10,
                "the files were mapped"
            );
            assert_eq!(
                calls(&sandbox, "host fs_map"),
                calls(&sandbox, "host fs_unmap")
            );
        }
    }
    assert!(
        outputs[0].contains("/b replaced b'BBBBBBBB' b'BBBBBBBB' 20000"),
        "{}",
        outputs[0]
    );
    assert!(
        outputs[0].contains("/a own write b'own write' 20000"),
        "{}",
        outputs[0]
    );
    assert!(
        outputs[0].contains("/a removed errno 2 errno 2"),
        "{}",
        outputs[0]
    );
    assert!(
        outputs[0].contains("/b made again b'new' 3"),
        "{}",
        outputs[0]
    );
    assert!(
        outputs[0].contains("/b left alone b'own write' 20000"),
        "{}",
        outputs[0]
    );
    assert!(
        outputs[0].contains("/b moved away b'nnnnnnnn' 100"),
        "{}",
        outputs[0]
    );
    assert!(
        outputs[0].contains("/b directory moved b'in the n' 14"),
        "{}",
        outputs[0]
    );
    assert_eq!(outputs[0], outputs[1], "unmapped, then mapped");
}

/// A backend over a host directory, as an embedder that audits or meters
/// file operations writes one: the files are real, so it can hand them out.
struct Audited {
    root: std::path::PathBuf,
    map: bool,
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
            use std::os::unix::fs::FileExt;
            self.reads
                .fetch_add(1, std::sync::atomic::Ordering::Relaxed);
            std::fs::File::open(self.at(path)?)?.read_at(buf, offset)
        })
    }
    fn write<'a>(&'a self, path: &'a str, offset: Option<u64>, data: &'a [u8]) -> FsFuture<'a, ()> {
        Box::pin(async move {
            use std::os::unix::fs::FileExt;
            let f = std::fs::OpenOptions::new()
                .write(true)
                .create(true)
                .truncate(false)
                .open(self.at(path)?)?;
            let offset = match offset {
                Some(offset) => offset,
                None => f.metadata()?.len(),
            };
            f.write_all_at(data, offset)
        })
    }
    fn create_dir<'a>(&'a self, path: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move { std::fs::create_dir(self.at(path)?) })
    }
    fn remove<'a>(&'a self, path: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move { std::fs::remove_file(self.at(path)?) })
    }
    fn truncate<'a>(&'a self, path: &'a str, len: u64) -> FsFuture<'a, ()> {
        Box::pin(async move {
            // Takes its time, as a backend may: the guest thread waits
            // while the rest of the guest runs.
            tokio::time::sleep(std::time::Duration::from_millis(20)).await;
            std::fs::OpenOptions::new()
                .write(true)
                .open(self.at(path)?)?
                .set_len(len)
        })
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
    fn rename<'a>(&'a self, from: &'a str, to: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move { std::fs::rename(self.at(from)?, self.at(to)?) })
    }
    fn map_file(&self, path: &str) -> io::Result<Option<std::fs::File>> {
        if !self.map {
            return Ok(None);
        }
        Ok(Some(std::fs::File::open(self.at(path)?)?))
    }
}

#[tokio::test]
async fn a_backend_mount_is_mapped_only_when_its_backend_hands_out_files() {
    let tmp = temp_dir("mapped-backend");
    let data = pattern(200_000, 6);
    std::fs::write(tmp.path().join("data"), &data).unwrap();
    let want: u64 = data.iter().map(|b| *b as u64).sum();

    for map in [true, false] {
        let backend = Arc::new(Audited {
            root: tmp.path().to_path_buf(),
            map,
            reads: Default::default(),
        });
        let mut sandbox = boot(vec![
            Mount::backend(backend.clone(), "/mnt", false).mapped(true),
        ]);
        let out = run(
            &mut sandbox,
            r#"
fd = os.open('/mnt/data', os.O_RDWR)
for _ in range(5):
    got = rd(fd, 0, 1 << 20)
print('read', len(got), sum(got))
os.ftruncate(fd, 150_000)
print('cut', len(rd(fd, 0, 1 << 20)), len(os.pread(fd, 4096, 149_000)))
os.pwrite(fd, b'tail', 150_000)
print('tail', os.pread(fd, 4, 150_000))
os.close(fd)
"#,
        )
        .await;
        assert!(
            out.contains(&format!("read 200000 {want}")),
            "map={map}: {out}"
        );
        assert!(out.contains("cut 150000 1000"), "map={map}: {out}");
        assert!(out.contains("tail b'tail'"), "map={map}: {out}");
        let reads = backend.reads.load(std::sync::atomic::Ordering::Relaxed);
        if map {
            assert_eq!(calls(&sandbox, "host fs_map"), 1);
            assert!(reads < 30, "the backend still served {reads} reads");
        } else {
            // Asked once, told no, and served by the backend's read as on
            // any mount.
            assert_eq!(calls(&sandbox, "host fs_map"), 1);
            assert_eq!(calls(&sandbox, "host fs_unmap"), 0);
            assert!(reads > 250, "{reads}");
        }
        std::fs::write(tmp.path().join("data"), &data).unwrap();
    }
}

#[tokio::test]
async fn a_file_mmapped_by_the_guest_is_filled_from_the_mapping() {
    let tmp = temp_dir("mapped-mmap");
    let data = pattern(3 << 20, 7);
    std::fs::write(tmp.path().join("data"), &data).unwrap();
    let want: u64 = data.iter().step_by(1000).map(|b| *b as u64).sum();
    let mut host_reads = Vec::new();
    for mapped in [true, false] {
        let mut sandbox = boot(vec![Mount::ro(tmp.path(), "/mnt").mapped(mapped)]);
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
            "mapped={mapped}: {out}"
        );
        host_reads.push(calls(&sandbox, "host fs_read_bytes"));
    }
    assert!(
        host_reads[0] * 10 < host_reads[1],
        "an mmap of a mapped file is filled by copies, not host reads: {host_reads:?}"
    );
}
