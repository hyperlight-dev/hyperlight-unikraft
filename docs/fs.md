# Filesystem

Unikraft guests on Hyperlight have two filesystem layers: a **guest filesystem** (in-memory, from the initrd) and an optional **host filesystem** (pass-through to the host via hypercalls).

## Guest filesystem

At boot the kernel mounts a RAM filesystem (`ramfs`) at `/` and extracts the CPIO initrd over it.  The result is a fully writable in-memory filesystem containing the guest's root — Python stdlib, shared libraries, `/bin`, `/tmp`, etc.

Writes go to ramfs (pure guest memory — no host calls, no disk I/O). Data is ephemeral: it disappears when the VM shuts down or is restored from a snapshot.  The guest filesystem is always read-write; there is no read-only option for it.

### Example

[`examples/python/guest_fs.py`](../examples/python/guest_fs.py) exercises the guest filesystem: writes to `/tmp`, reads back, creates nested directories, renames, lists entries, and cleans up.

## Host filesystem (`hostfs`)

`hostfs` exposes a host directory inside the guest.  It is backed by Hyperlight host functions and sandboxed by [`cap-std`](https://docs.rs/cap-std).

### Usage

Mount a host directory with `--mount`.  The format is `HOST_PATH:GUEST_PATH[:ro][:map]` — the host path comes first, the guest mount point second (same as `docker -v`):

```sh
# Read-write: host /tmp/share appears at /mnt/host in the guest
hluk run --initrd rootfs.cpio --mount /tmp/share:/mnt/host script.py

# Read-only (append :ro)
hluk run --initrd rootfs.cpio --mount /data:/mnt/data:ro script.py

# Multiple mounts
hluk run --initrd rootfs.cpio \
    --mount /tmp/share:/mnt/host \
    --mount /data:/mnt/data:ro \
    script.py
```

From the Rust API, inside a Tokio runtime with time and I/O enabled
(parameter order: host path, guest path):

```rust
use hyperlight_unikraft::{Mount, SandboxBuilder};

let mut guest = SandboxBuilder::from_initrd("rootfs.cpio")
    .scratch_mb(256)
    .mount(Mount::rw("/tmp/share", "/mnt/host"))
    .mount(Mount::ro("/data", "/mnt/data"))
    .boot()?;
guest.run("open('/mnt/host/out.txt', 'w').write('hello')").await?;
```

Windows drive-letter paths are supported: `C:\data:/mnt/data:ro`.

### How it works

```
Guest VFS                          Host (Rust)
─────────                          ──────────
open("/mnt/host/foo.txt")
  → hostfs vnode ops
    → hl_hcall("fs_read_bytes")
      → VM exit                    hostfs.rs
                                     cap_std::fs::Dir::open()
                                     → openat2(RESOLVE_BENEATH)
                                     → read()
      ← VM enter (packed bytes)
    → copy to userspace
```

Each mount corresponds to a `cap_std::fs::Dir` on the host side.  The guest kernel injects a mount index into every host call so the host routes operations to the correct directory.

Reads and writes are transferred in chunks: the host's preferred size (`GetHostFsChunkSize`, 64 KiB), or less if one host call cannot carry that much — the guest reads the limit out of the virtqueue pool sizes the host chose.

Paths travel to the host as UTF-8 strings: a name that is not UTF-8 fails with `EILSEQ`, and a host file whose name is not UTF-8 lists with U+FFFD in its place (and cannot be opened by that name). The path below the mount's root is at most 1,023 bytes; a longer one fails with `ENAMETOOLONG`.

Limits of the protocol as it stands.  A directory listing is one host call, so a directory whose names do not fit in it (about 3,000 entries) does not list: `readdir` fails with `EOVERFLOW` and the guest goes on (TODO: page `fs_list`).  `stat` carries the size, the kind, the host's mode bits (on Windows `755`, or `555` for a read-only file) and the access, modification and status change times; a symlink reads as the file it points at (TODO: an `lstat`).

### Supported operations

| Operation | Host function   | Notes                            |
|-----------|-----------------|----------------------------------|
| stat      | `fs_stat`       |                                  |
| read      | `fs_read_bytes` |                                  |
| write     | `fs_write_bytes`| creates file if it doesn't exist |
| mkdir     | `fs_mkdir`      |                                  |
| unlink    | `fs_unlink`     | removes files and directories    |
| truncate  | `fs_truncate`   |                                  |
| readdir   | `fs_list`       |                                  |
| rename    | `fs_rename`     | within the same mount            |
| symlink   | `fs_symlink`    |                                  |
| readlink  | `fs_readlink`   |                                  |
| hard link | `fs_link`       | within the same mount            |
| chmod     | `fs_chmod`      | never setuid/setgid; on Windows, the read-only flag |
| utime     | `fs_set_times`  | not before 1970; on Windows, not a read-only file |

### Read-only mounts

Passing `:ro` sets `MNT_RDONLY` on the VFS mount.  The kernel rejects writes at the VFS layer (returns `EROFS`) before they reach hostfs. The host side also enforces read-only as defense-in-depth.

### Mapped files

A read of a file on a host mount is a host call: a VM exit, the host's read, and a copy into the guest. A program that reads the same files again and again in small pieces (a database reading 8 KiB blocks) pays that for every piece. A mount made with `:map` (`Mount::mapped(true)`) lets the guest map such files instead: the host maps the file's pages, read-only and straight from its page cache, into a window of guest-physical addresses kept for this, and the guest then serves reads by copying from those pages, with no VM exit.

```sh
hluk run --initrd rootfs.cpio --mount /srv/data:/data:map app
```

- **What is mapped.** A regular file, once the guest has made a few small reads of it (8 KiB or less each). Larger reads keep going to the host, which is faster for them: the first touch of a mapped page costs a page fault in the hypervisor. A file is unmapped when the guest closes its last descriptor. Up to 256 files and 16 GiB of file (with room to grow) are mapped at a time; past that, files are read through the host as before. Each mapped file keeps one descriptor open in the host process. Writes always go through the host.
- **What the guest reads.** What the file holds. The mapping is the host's page cache, so a write by this guest, by the host, or by another process is there as soon as it is made. A file that grows is noticed: the guest never reads mapped bytes past the size the host last told it, asks the host for anything beyond, and is told the new size when the host has more. When the guest itself replaces or removes a file it has open (a rename over it, an unlink), its reads go where the path leads, as they do unmapped. A path the *host* renames another file over is checked when the guest opens it again.
- **The one restriction.** Nothing but this sandbox may make a mapped file shorter while the guest has it open. A truncate by the guest is safe (the host lowers the size the guest goes by before it runs). A truncate from outside is not: the guest can touch a page the file no longer has, and the sandbox then ends with an error (the host process is not harmed). This is why mapping is off unless asked for: use it for directories that, while the sandbox runs, are left alone, appended to, or changed by replacing files (rename over the old one).
- **Snapshots.** A snapshot holds no mapped file: the guest gives its mappings up before one is taken, and maps again afterwards, as does a sandbox restored from the snapshot. A snapshot is therefore no larger for it, and never holds file contents the guest did not copy.
- **Where it works.** Linux x86-64 hosts on KVM. Elsewhere (Windows, macOS, arm64, MSHV) the option is accepted and the mount works as without it. A sandbox with a mapped mount pays about 0.1 ms more to boot, snapshot or restore, for the window, and two snapshots taken with nothing run between them are two captures (Hyperlight otherwise hands back the first); one without pays nothing.
- **Backends.** A backend mount is mapped only if its backend implements `FsBackend::map_file`, which names the host file behind a path; the default answers that there is none.

### Backends

A mount need not be a host directory.  `Mount::backend(backend, guest_path, readonly)` serves it with the embedder's `FsBackend`, which is handed each of the operations above as a method call (`stat`, `read`, `write`, `create_dir`, `remove`, `truncate`, `list`, `rename`, and `symlink`, `hard_link`, `chmod` and `set_times`, which by default refuse links and ignore modes and times) and decides it: an embedder that accounts for every byte the guest writes, keeps files somewhere other than a directory, or refuses some names, does it there, while the guest's programs, C extensions and child processes included, use the files as on any mount.

```rust
use std::io;
use hyperlight_unikraft::{DirEntry, FileStat, FsBackend, FsFuture};

struct Quota { /* ... */ }

impl FsBackend for Quota {
    fn write<'a>(
        &'a self, path: &'a str, offset: Option<u64>, data: &'a [u8],
    ) -> FsFuture<'a, ()> {
        Box::pin(async move {
            // Async storage calls can be awaited here.
            // ...past the quota: the guest's write fails with EDQUOT.
            Err(io::ErrorKind::QuotaExceeded.into())
        })
    }
    // stat, read, create_dir, remove, truncate, list and rename too.
}
```

Every argument is the guest's, and untrusted.  A guest program's paths come through the kernel's VFS, clean: relative to the mount, `/`-separated, the empty path its root, at most 1023 bytes.  But native code in the guest can make the host calls itself, with any string (absolute, `..`, empty components, tens of KiB), and a write's offset can be any `u64`, so confining paths to the backend's own files and bounding offsets is the backend's job.

Methods return `FsFuture<'a, T>` (a boxed `Send` future returning `io::Result<T>`),
so `Arc<dyn FsBackend>` remains supported without an async-trait dependency.
Futures may borrow the backend, paths and transfer buffers for the operation's
lifetime. A custom future is polled once as the guest makes the call, and its result returned in that same call when it is ready: a backend that never waits never makes the guest halt. One that is not ready is awaited by the sandbox's async driver, outside VM entry, while the calling guest thread waits and the others run. Futures must not perform blocking I/O or hold synchronous mutex
guards across an await. Only the local-directory adapter uses Tokio's blocking
pool. To migrate a synchronous implementation, change its return type and wrap
nonblocking work in `Box::pin(async move { ... })`; use an appropriate blocking
adapter for genuinely blocking work.

A host directory's mount (`Mount::rw`, `Mount::ro`) is served inline, and the guest makes every call for one without parking: the host tells it which mounts answer at once (the `immediate` option of their `vfs.fstab` entries, and of `GetMounts` after a restore). A guest program that mounts hostfs itself (`mount(2)`) passes `immediate` as the mount data to get the same; without it the mount is treated as a backend's, which costs a first poll per call and nothing else.

A call answered at once is still a scheduling point. The guest's scheduler is cooperative, so the calling thread yields to the others once, as its system call returns and with no lock held. A thread that only reads or writes files therefore cannot keep the rest of the guest from running.

A guest thread parked on a backend that is really waiting keeps its file's lock. When its process exits or execs, the exiting thread first interrupts its siblings' waits (`EINTR`) and waits for them to leave the kernel, so no thread is ended with a lock held. One case remains: a thread of *another* process parked on the same file while a process's last thread closes it. That is only reachable with a backend that waits on a file shared between processes.

Boot, restore control and non-parkable kernel paths still require immediate
results. Local directory mounts have an inline path for these calls. Custom
backend futures are polled once; if pending, they are dropped, a host warning is
logged and the guest receives `EAGAIN`. Such paths must use immediately ready
operations (for example cached metadata), not async storage access. `boot()`
remains synchronous; the host never hides a `block_on` or creates an executor.

An error reaches the guest as the errno of its `io::ErrorKind` (`QuotaExceeded` is `EDQUOT`, `FileTooLarge` `EFBIG`, `PermissionDenied` `EACCES`), or as a raw OS error of the host's OS (one of 0 or less is `EIO`). A panic constructing or polling a backend future is caught and is `EIO` too. The protocol is the one hostfs speaks to a directory, so its limits apply:

- No handles: each read or write names its path and offset, at most 64 KiB at a time.
- A directory is read by listing it once per entry and taking the next entry by its position, so `list` must return the same order while the directory is unchanged, and reading a large directory costs as many listings as it has entries.  A name that is empty, `.`, `..`, over 255 bytes, or has a `/` or NUL is left out.
- `stat` gives the size, the type and permission bits, and the times (`FileStat::times`, else the epoch): a file or a directory (`FileStat::file`, `FileStat::dir`), the only nodes the kernel makes on a hostfs mount.  So there are no symbolic links on a backend mount for now, whatever `symlink` does.

On a read-only mount the backend is asked only to read. Only the calling guest
thread parks; other threads can issue concurrent operations. Cancelling a wait
drops its future, so custom backends should release owned resources on drop.
Already performed effects cannot be undone, and local-directory OS work already
running may finish after cancellation. Restoring interrupts pending waits without
replaying their futures; guest libraries may retry `EINTR` themselves. The
snapshot rules below hold for backend mounts as for any. A backend mount's
`host_path` is empty.

### Snapshots

Mounts belong to the run: give them to `hluk run` or `hluk snapshot run` (or to the `SandboxBuilder` that boots or restores), and save a snapshot without any.  On its `resume` entry the kernel fetches the host's mount list (with `GetResumeState`, which also brings the clock and resolver; `GetMounts` answers the same on its own), the same `vfs.fstab` entries a boot carries, and makes its mount table match: it mounts what the list adds, unmounts what the list lacks, and remounts an entry whose index or read-only flag changed.  Every hostfs node names its mount by index, so the host directory behind a guest path can differ between save and restore.

```sh
hluk snapshot save --initrd rootfs.cpio --output .snapshots/python
hluk snapshot run .snapshots/python --mount /tmp/share:/mnt/host script.py
```

A mount kept busy across the snapshot, by a file left open on it, stays mounted until a restore finds it free; meanwhile its operations fail with `ESTALE`, since the host serves other mounts under its index now.

A mount table holds at most 32 mounts and 3.5 KiB of entries, the kernel's bounds; a boot or restore with more is refused with `Error::MountTable`.

### Security

All host filesystem access is sandboxed by [`cap-std`](https://docs.rs/cap-std) (capability-based filesystem access):

- **Path traversal (`../`)**: blocked.  On Linux 5.6+, `openat2` with `RESOLVE_BENEATH` is kernel-enforced.  On Windows and macOS, cap-std uses component-by-component resolution that rejects escapes.
- **Symlink escapes**: blocked.  `RESOLVE_NO_MAGICLINKS` prevents `/proc/self/fd/N`-style escapes on Linux.  Absolute symlink targets are rejected on all platforms.
- **No ambient filesystem access**: the guest can only reach files inside the mounted host directory.
- **chmod**: the guest can change permissions on files in the host mount (same as virtio-fs / 9pfs).  Use `:ro` mounts to prevent this.

### Examples

- [`examples/python/fs_ops.py`](../examples/python/fs_ops.py) — write, read, stat, listdir, mkdir, walk, cleanup on a hostfs mount.
- [`examples/python/guest_fs.py`](../examples/python/guest_fs.py) — exercises the guest ramfs: mkdir, write, read, stat, rename, listdir, cleanup.

### Guest vs host filesystem

| Aspect     | Guest (`ramfs`)         | Host (`hostfs`)              |
|------------|-------------------------|------------------------------|
| Source     | initrd CPIO             | host directory               |
| Writable   | always (RAM-backed)     | yes (unless `:ro`)           |
| Persistent | no (lost on VM exit)    | yes (host filesystem)        |
| Isolation  | fully in-guest memory   | sandboxed by `cap-std`       |
