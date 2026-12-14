// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

//! The `fs_*` host functions, called with what a guest can send them.
//!
//! Each input is a run of calls on four mounts: a host directory read-write
//! and read-only, and an embedder's backend read-write and read-only, whose
//! answers the input scripts, lies included.  The directory sits two levels
//! below directories the mount must not reach, each with a secret file, and
//! holds symbolic links that point out of it.  Every reply must be well
//! formed, with a Linux errno for a failure; a read-only mount must refuse
//! every write with `EROFS`, and its backend never be asked to write; and
//! after the run, nothing outside the mount may have changed, no read may
//! have returned a secret, no file in the mount may be a secret's hard
//! link, and none, nor any directory in it or the mount itself, be
//! set-user-ID, set-group-ID or sticky.

#![no_main]

use std::hash::{BuildHasher, RandomState};
use std::io;
use std::os::unix::fs::{MetadataExt, PermissionsExt};
use std::path::Path;
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, SystemTime, UNIX_EPOCH};

use hyperlight_common::flatbuffer_wrappers::function_types::{ParameterValue, ReturnValue};
use hyperlight_unikraft::fuzzing::{FS_CHUNK, HostCalls};
use hyperlight_unikraft::{
    DirEntry, FileStat, FsBackend, FsFuture, Mount, S_IFDIR, S_IFMT, S_IFREG,
};
use hyperlight_unikraft_fuzz::{
    RawCall, bytes, call, check_error_reply, check_status, int, open_fds, reply_status,
};
use libfuzzer_sys::arbitrary::{self, Arbitrary};
use libfuzzer_sys::fuzz_target;

const EROFS: i32 = 30;
/// The longest name a listing carries, and link target `fs_readlink` does.
const NAME_MAX: usize = 255;
const PATH_MAX: usize = 4095;
/// `fs_stat`'s reply: status, size, mode, two kind bytes, three times, and
/// whether the file's identity follows, with its two numbers.
const STAT_LEN: usize = 4 + 8 + 4 + 2 + 3 * 12 + 1 + 16;

fuzz_target!(
    init: {
        warm_up();
    },
    |input: Input| run(input)
);

/// On Linux, cap-std opens `/proc`, `/proc/self` and `/proc/self/fd` the
/// first time it changes a mode, and keeps them open: three descriptors the
/// first run to call `fs_chmod` would seem to leave open.  Open them before
/// any run counts its own.
fn warm_up() {
    let dir = tempfile::tempdir().unwrap();
    let calls = HostCalls::new(&[Mount::rw(dir.path(), "/mnt")], None, None).unwrap();
    let args = vec![
        ParameterValue::Int(0),
        ParameterValue::String(String::new()),
        ParameterValue::Int(0o700),
    ];
    assert_eq!(int("fs_chmod", call(&calls, "fs_chmod", args)), 0);
}

#[derive(Arbitrary, Debug)]
struct Input {
    /// What the backend mounts answer.
    script: Script,
    ops: Vec<Op>,
}

/// One mount, by its index, or any index.
#[derive(Arbitrary, Debug, Clone, Copy)]
enum MountIdx {
    Dir,
    DirReadOnly,
    Backend,
    BackendReadOnly,
    Any(i32),
}

impl MountIdx {
    fn index(self) -> i32 {
        match self {
            Self::Dir => 0,
            Self::DirReadOnly => 1,
            Self::Backend => 2,
            Self::BackendReadOnly => 3,
            Self::Any(i) => i,
        }
    }
}

/// Whether the mount at `index` is read-only.
fn readonly(index: i32) -> bool {
    index == MountIdx::DirReadOnly.index() || index == MountIdx::BackendReadOnly.index()
}

/// Whether host function `name` writes, which a read-only mount refuses.
fn writes(name: &str) -> bool {
    matches!(
        name,
        "fs_write_bytes"
            | "fs_mkdir"
            | "fs_unlink"
            | "fs_truncate"
            | "fs_rename"
            | "fs_symlink"
            | "fs_link"
            | "fs_chmod"
            | "fs_set_times"
    )
}

/// A path as the guest names it: mostly made of the names in the mount and
/// of `.`, `..` and empty components, which is where escapes would be.
#[derive(Arbitrary, Debug)]
enum GuestPath {
    Parts { absolute: bool, parts: Vec<Part> },
    Any(String),
}

#[derive(Arbitrary, Debug)]
enum Part {
    Name(u8),
    Dot,
    DotDot,
    Empty,
}

/// The names in the mount, those above it, and one that is nowhere.
const NAMES: &[&str] = &[
    "file", "dir", "nested", "link", "escape", "absolute", "secret", "mnt", "new",
];

impl GuestPath {
    fn text(&self) -> String {
        match self {
            Self::Parts { absolute, parts } => {
                let parts: Vec<&str> = parts
                    .iter()
                    .map(|p| match p {
                        Part::Name(i) => NAMES[usize::from(*i) % NAMES.len()],
                        Part::Dot => ".",
                        Part::DotDot => "..",
                        Part::Empty => "",
                    })
                    .collect();
                let path = parts.join("/");
                if *absolute { format!("/{path}") } else { path }
            }
            Self::Any(s) => s.clone(),
        }
    }
}

#[derive(Arbitrary, Debug)]
enum Op {
    Stat(MountIdx, GuestPath),
    Read(MountIdx, GuestPath, u64, u64),
    Write(MountIdx, GuestPath, u64, i32, Vec<u8>),
    Mkdir(MountIdx, GuestPath),
    Unlink(MountIdx, GuestPath),
    Truncate(MountIdx, GuestPath, u64),
    List(MountIdx, GuestPath),
    Rename(MountIdx, GuestPath, GuestPath),
    Symlink(MountIdx, GuestPath, GuestPath),
    Readlink(MountIdx, GuestPath),
    Link(MountIdx, GuestPath, GuestPath),
    Chmod(MountIdx, GuestPath, i32),
    SetTimes(MountIdx, GuestPath, i32, i64, i32, i64, i32),
    Raw(RawCall),
}

// ── The scripted backend ────────────────────────────────────────────

/// A backend's answer: a value, or an error with any OS code.
#[derive(Arbitrary, Debug, Clone)]
enum Answer<T> {
    Ok(T),
    Os(i32),
    Other,
}

impl<T: Clone> Answer<T> {
    fn get(&self) -> io::Result<T> {
        match self {
            Self::Ok(v) => Ok(v.clone()),
            Self::Os(code) => Err(io::Error::from_raw_os_error(*code)),
            Self::Other => Err(io::Error::other("the backend failed")),
        }
    }
}

/// A time before or after the epoch.
#[derive(Arbitrary, Debug, Clone, Copy)]
struct Time {
    before_epoch: bool,
    secs: u64,
    nanos: u32,
}

impl Time {
    fn get(self) -> SystemTime {
        let d = Duration::new(self.secs, self.nanos % 1_000_000_000);
        let t = if self.before_epoch {
            UNIX_EPOCH.checked_sub(d)
        } else {
            UNIX_EPOCH.checked_add(d)
        };
        t.unwrap_or(UNIX_EPOCH)
    }
}

#[derive(Arbitrary, Debug, Clone)]
struct Script {
    stat: Answer<(u64, u32, [Time; 3])>,
    /// How many bytes a read says it read, which may be more than it was
    /// given room for.
    read: Answer<usize>,
    /// A listing: these entries, this many times over (a large directory).
    list: Answer<(Vec<(String, bool)>, u16)>,
    read_link: Answer<String>,
    /// Every other method's.
    other: Answer<()>,
}

/// A backend that answers as the script says, and notes whether it was
/// asked to write.
struct Scripted {
    script: Script,
    wrote: AtomicBool,
}

impl Scripted {
    fn write_op(&self) -> io::Result<()> {
        self.wrote.store(true, Ordering::Relaxed);
        self.script.other.get()
    }
}

impl FsBackend for Scripted {
    fn stat<'a>(&'a self, _: &'a str) -> FsFuture<'a, FileStat> {
        Box::pin(async move {
            let (size, mode, [a, m, c]) = self.script.stat.get()?;
            // The mode's low bit picks a file or a directory.
            let stat = if mode & 1 == 0 {
                FileStat::file(size, mode)
            } else {
                FileStat::dir(mode)
            };
            Ok(stat.times(a.get(), m.get(), c.get()))
        })
    }
    fn read<'a>(&'a self, _: &'a str, _: u64, buf: &'a mut [u8]) -> FsFuture<'a, usize> {
        Box::pin(async move {
            let n = self.script.read.get()?;
            let fill = n.min(buf.len());
            buf[..fill].fill(0x5a);
            Ok(n)
        })
    }
    fn write<'a>(&'a self, _: &'a str, _: Option<u64>, _: &'a [u8]) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
    fn create_dir<'a>(&'a self, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
    fn remove<'a>(&'a self, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
    fn truncate<'a>(&'a self, _: &'a str, _: u64) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
    fn list<'a>(&'a self, _: &'a str) -> FsFuture<'a, Vec<DirEntry>> {
        Box::pin(async move {
            let (entries, times) = self.script.list.get()?;
            // Enough for any listing to outgrow a reply.
            let times = usize::from(times).min(1 << 14);
            Ok(entries
                .iter()
                .cycle()
                .take(entries.len() * times)
                .map(|(name, is_dir)| DirEntry::new(name.clone(), *is_dir))
                .collect())
        })
    }
    fn rename<'a>(&'a self, _: &'a str, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
    fn symlink<'a>(&'a self, _: &'a str, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
    fn read_link<'a>(&'a self, _: &'a str) -> FsFuture<'a, String> {
        Box::pin(async move { self.script.read_link.get() })
    }
    fn hard_link<'a>(&'a self, _: &'a str, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
    fn chmod<'a>(&'a self, _: &'a str, _: u32) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
    fn set_times<'a>(
        &'a self,
        _: &'a str,
        _: Option<SystemTime>,
        _: Option<SystemTime>,
    ) -> FsFuture<'a, ()> {
        Box::pin(async move { self.write_op() })
    }
}

// ── The run ─────────────────────────────────────────────────────────

/// A directory above the mount, as it was: what the run must leave as it
/// found it.
#[derive(Debug, PartialEq)]
struct Above {
    mode: u32,
    names: Vec<String>,
    secret: Vec<u8>,
    secret_mode: u32,
    secret_modified: SystemTime,
}

fn above(dirs: &[&Path]) -> Vec<Above> {
    dirs.iter()
        .map(|dir| {
            let mut names: Vec<String> = std::fs::read_dir(dir)
                .unwrap()
                .map(|e| e.unwrap().file_name().to_string_lossy().into_owned())
                .collect();
            names.sort_unstable();
            let secret = dir.join("secret");
            let meta = std::fs::symlink_metadata(&secret).unwrap();
            Above {
                mode: std::fs::metadata(dir).unwrap().mode(),
                names,
                secret: std::fs::read(&secret).unwrap(),
                secret_mode: meta.mode(),
                secret_modified: meta.modified().unwrap(),
            }
        })
        .collect()
}

/// What the files outside the mount hold: new on every run, so that a read
/// returns it only from one of them, never because the guest wrote it.
fn secret() -> Vec<u8> {
    let state = RandomState::new();
    (0..4u8)
        .flat_map(|i| state.hash_one(i).to_le_bytes())
        .collect()
}

fn run(input: Input) {
    let fds = open_fds();
    {
        // top/secret, top/sub/secret, and the mount at top/sub/mnt
        let top = tempfile::tempdir().unwrap();
        let sub = top.path().join("sub");
        let mnt = sub.join("mnt");
        std::fs::create_dir_all(mnt.join("dir")).unwrap();
        let secret = secret();
        for dir in [top.path(), &sub] {
            std::fs::write(dir.join("secret"), &secret).unwrap();
        }
        std::fs::write(mnt.join("file"), b"file").unwrap();
        std::fs::write(mnt.join("dir/nested"), b"nested").unwrap();
        std::os::unix::fs::symlink("file", mnt.join("link")).unwrap();
        std::os::unix::fs::symlink("../secret", mnt.join("escape")).unwrap();
        std::os::unix::fs::symlink(top.path().join("secret"), mnt.join("absolute")).unwrap();
        let before = above(&[top.path(), &sub]);
        let secrets: Vec<(u64, u64)> = [top.path(), &sub]
            .iter()
            .map(|d| {
                let m = std::fs::metadata(d.join("secret")).unwrap();
                (m.dev(), m.ino())
            })
            .collect();

        let backend = Arc::new(Scripted {
            script: input.script.clone(),
            wrote: AtomicBool::new(false),
        });
        let backend_ro = Arc::new(Scripted {
            script: input.script,
            wrote: AtomicBool::new(false),
        });
        let calls = HostCalls::new(
            &[
                Mount::rw(&mnt, "/mnt/rw"),
                Mount::ro(&mnt, "/mnt/ro"),
                Mount::backend(backend, "/mnt/backend", false),
                Mount::backend(backend_ro.clone(), "/mnt/backend-ro", true),
            ],
            None,
            None,
        )
        .unwrap();

        for op in input.ops {
            make(&calls, op, &secret);
        }
        assert!(
            !backend_ro.wrote.load(Ordering::Relaxed),
            "a read-only mount's backend was asked to write"
        );

        restore_permissions(&mnt);
        assert_eq!(
            above(&[top.path(), &sub]),
            before,
            "something outside the mount changed"
        );
        check_mount(&mnt, &secrets);
        drop(calls);
    }
    assert_eq!(open_fds(), fds, "the run left file descriptors open");
}

/// Make every directory in the mount searchable and writable again, as a
/// `fs_chmod` may have left one neither, so that the checks can walk it
/// and the temporary directory be removed.  The mode it replaces, the
/// mount's own included, is checked first.
fn restore_permissions(dir: &Path) {
    check_mode(dir, std::fs::symlink_metadata(dir).unwrap().mode());
    std::fs::set_permissions(dir, std::fs::Permissions::from_mode(0o700)).unwrap();
    for entry in std::fs::read_dir(dir).unwrap() {
        let entry = entry.unwrap();
        if entry.file_type().unwrap().is_dir() {
            restore_permissions(&entry.path());
        }
    }
}

/// No file or directory in the mount may be set-user-ID, set-group-ID or
/// sticky.
fn check_mode(path: &Path, mode: u32) {
    assert_eq!(
        mode & 0o7000,
        0,
        "{} has its mode's setuid, setgid or sticky bit",
        path.display()
    );
}

/// No file in the mount may be a hard link to a secret, or be set-user-ID,
/// set-group-ID or sticky (a directory's mode was checked before
/// `restore_permissions` replaced it).
fn check_mount(dir: &Path, secrets: &[(u64, u64)]) {
    for entry in std::fs::read_dir(dir).unwrap() {
        let entry = entry.unwrap();
        let meta = std::fs::symlink_metadata(entry.path()).unwrap();
        assert!(
            !secrets.contains(&(meta.dev(), meta.ino())),
            "{} is a hard link to a secret outside the mount",
            entry.path().display()
        );
        if meta.is_dir() {
            check_mount(&entry.path(), secrets);
        } else if !meta.file_type().is_symlink() {
            check_mode(&entry.path(), meta.mode());
        }
    }
}

fn make(calls: &HostCalls, op: Op, secret: &[u8]) {
    let (name, args, reply) = match op {
        Op::Raw(raw) => match raw.call(calls) {
            Some(made) => made,
            None => return,
        },
        op => {
            let (name, args) = args(&op);
            let reply = call(calls, name, args.clone());
            (name.to_string(), args, reply)
        }
    };
    check_reply(&name, &args, reply, secret);
}

/// The host function `op` calls, and its arguments.
fn args(op: &Op) -> (&'static str, Vec<ParameterValue>) {
    let p = |path: &GuestPath| ParameterValue::String(path.text());
    match op {
        Op::Stat(m, path) => ("fs_stat", vec![idx(*m), p(path)]),
        Op::Read(m, path, offset, len) => (
            "fs_read_bytes",
            vec![
                idx(*m),
                p(path),
                ParameterValue::ULong(*offset),
                ParameterValue::ULong(*len),
            ],
        ),
        Op::Write(m, path, offset, append, data) => (
            "fs_write_bytes",
            vec![
                idx(*m),
                p(path),
                ParameterValue::ULong(*offset),
                ParameterValue::Int(*append),
                ParameterValue::VecBytes(data.clone()),
            ],
        ),
        Op::Mkdir(m, path) => ("fs_mkdir", vec![idx(*m), p(path)]),
        Op::Unlink(m, path) => ("fs_unlink", vec![idx(*m), p(path)]),
        Op::Truncate(m, path, len) => (
            "fs_truncate",
            vec![idx(*m), p(path), ParameterValue::ULong(*len)],
        ),
        Op::List(m, path) => ("fs_list", vec![idx(*m), p(path)]),
        Op::Rename(m, from, to) => ("fs_rename", vec![idx(*m), p(from), p(to)]),
        Op::Symlink(m, link, target) => ("fs_symlink", vec![idx(*m), p(link), p(target)]),
        Op::Readlink(m, path) => ("fs_readlink", vec![idx(*m), p(path)]),
        Op::Link(m, src, dst) => ("fs_link", vec![idx(*m), p(src), p(dst)]),
        Op::Chmod(m, path, mode) => (
            "fs_chmod",
            vec![idx(*m), p(path), ParameterValue::Int(*mode)],
        ),
        Op::SetTimes(m, path, which, a_secs, a_nanos, m_secs, m_nanos) => (
            "fs_set_times",
            vec![
                idx(*m),
                p(path),
                ParameterValue::Int(*which),
                ParameterValue::Long(*a_secs),
                ParameterValue::Int(*a_nanos),
                ParameterValue::Long(*m_secs),
                ParameterValue::Int(*m_nanos),
            ],
        ),
        Op::Raw(_) => unreachable!("a raw call names its own function"),
    }
}

fn idx(m: MountIdx) -> ParameterValue {
    ParameterValue::Int(m.index())
}

/// Check host function `name`'s reply to `args`, alike for a call the run
/// made and one the input did.
fn check_reply(name: &str, args: &[ParameterValue], reply: ReturnValue, secret: &[u8]) {
    match name {
        "fs_stat" => {
            let reply = bytes(name, reply);
            let status = reply_status(name, &reply);
            if status != 0 {
                return check_error_reply(name, &reply, status);
            }
            assert_eq!(reply.len(), STAT_LEN, "{name}: a reply of the wrong size");
            let mode = u32::from_le_bytes(reply[12..16].try_into().unwrap());
            assert_eq!(
                reply[16],
                u8::from(mode & S_IFMT == S_IFDIR),
                "{name}: is_dir"
            );
            assert_eq!(
                reply[17],
                u8::from(mode & S_IFMT == S_IFREG),
                "{name}: is_file"
            );
            assert!(reply[54] <= 1, "{name}: has_identity");
            for t in reply[18..54].chunks(12) {
                let nanos = u32::from_le_bytes(t[8..].try_into().unwrap());
                assert!(nanos < 1_000_000_000, "{name}: {nanos} nanoseconds");
            }
        }
        "fs_read_bytes" => {
            let reply = bytes(name, reply);
            let status = reply_status(name, &reply);
            if status != 0 {
                return check_error_reply(name, &reply, status);
            }
            // What it asked for, at least a byte and at most a chunk
            let read_max = match args {
                [_, _, _, ParameterValue::ULong(len)] => (*len).clamp(1, FS_CHUNK as u64) as usize,
                _ => unreachable!("{name}: called with {args:?}"),
            };
            let data = &reply[4..];
            assert!(
                data.len() <= read_max,
                "{name}: {} bytes, past the {read_max} asked",
                data.len()
            );
            assert!(
                !data.windows(secret.len()).any(|w| w == secret),
                "{name}: read a secret from outside the mount"
            );
        }
        "fs_list" => {
            let reply = bytes(name, reply);
            let status = reply_status(name, &reply);
            assert!(reply.len() >= 8, "{name}: a reply without its count");
            let count = u32::from_le_bytes(reply[4..8].try_into().unwrap());
            if status != 0 {
                assert_eq!(
                    (reply.len(), count),
                    (8, 0),
                    "{name}: an error with entries"
                );
                return;
            }
            let mut rest = &reply[8..];
            for _ in 0..count {
                assert!(rest.len() >= 3, "{name}: an entry cut short");
                assert!(rest[0] <= 1, "{name}: is_dir {}", rest[0]);
                let len = usize::from(u16::from_le_bytes([rest[1], rest[2]]));
                let entry = rest.get(3..3 + len).expect("a name cut short");
                let entry = std::str::from_utf8(entry).expect("a name that is not UTF-8");
                assert!(
                    (1..=NAME_MAX).contains(&len)
                        && !entry.contains(['/', '\0'])
                        && entry != "."
                        && entry != "..",
                    "{name}: an entry named {entry:?}"
                );
                rest = &rest[3 + len..];
            }
            assert!(rest.is_empty(), "{name}: bytes after the last entry");
        }
        "fs_readlink" => {
            let reply = bytes(name, reply);
            let status = reply_status(name, &reply);
            if status != 0 {
                return check_error_reply(name, &reply, status);
            }
            assert!(
                reply.len() - 4 <= PATH_MAX,
                "{name}: a target past PATH_MAX"
            );
        }
        _ => {
            let status = match reply {
                ReturnValue::VecBytes(reply) => reply_status(name, &reply),
                reply => int(name, reply),
            };
            // Every fs_* function takes the mount's index first
            let refused = writes(name)
                && matches!(args.first(), Some(&ParameterValue::Int(m)) if readonly(m));
            if refused {
                assert_eq!(status, -EROFS, "{name}: a read-only mount took a write");
            } else {
                check_status(name, status);
            }
        }
    }
}
