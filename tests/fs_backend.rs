// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.
mod common;

use std::collections::BTreeMap;
use std::io;
use std::sync::{Arc, Mutex};

use common::require_rootfs;
use hyperlight_unikraft::{DirEntry, FileStat, FsBackend, FsFuture, Mount, SandboxBuilder};

type ReadHook = Arc<dyn Fn(&str, u64) -> FsFuture<'static, ()> + Send + Sync>;

/// A filesystem in host memory that holds at most `quota` bytes: what an
/// embedder that accounts for every write would serve.
struct Memory {
    quota: u64,
    /// Path → contents; `None` for a directory.  The root is implicit.
    nodes: Mutex<BTreeMap<String, Option<Vec<u8>>>>,
    read_hook: Mutex<Option<ReadHook>>,
}

impl Memory {
    fn new(quota: u64) -> Arc<Self> {
        Arc::new(Self {
            quota,
            nodes: Mutex::default(),
            read_hook: Mutex::default(),
        })
    }

    fn used(nodes: &BTreeMap<String, Option<Vec<u8>>>) -> u64 {
        nodes.values().flatten().map(|d| d.len() as u64).sum()
    }

    fn file(&self, path: &str) -> io::Result<Vec<u8>> {
        match self.nodes.lock().unwrap().get(path) {
            Some(Some(data)) => Ok(data.clone()),
            Some(None) => Err(io::ErrorKind::IsADirectory.into()),
            None => Err(io::ErrorKind::NotFound.into()),
        }
    }
}

impl FsBackend for Memory {
    fn stat<'a>(&'a self, path: &'a str) -> FsFuture<'a, FileStat> {
        Box::pin(async move {
            if path.is_empty() {
                return Ok(FileStat::dir(0o755));
            }
            match self.nodes.lock().unwrap().get(path) {
                Some(Some(data)) => Ok(FileStat::file(data.len() as u64, 0o644)),
                Some(None) => Ok(FileStat::dir(0o755)),
                None => Err(io::ErrorKind::NotFound.into()),
            }
        })
    }

    fn read<'a>(&'a self, path: &'a str, offset: u64, buf: &'a mut [u8]) -> FsFuture<'a, usize> {
        Box::pin(async move {
            let hook = self.read_hook.lock().unwrap().clone();
            if let Some(hook) = hook {
                hook(path, offset).await?;
            }
            let data = self.file(path)?;
            let start = (offset as usize).min(data.len());
            let n = buf.len().min(data.len() - start);
            buf[..n].copy_from_slice(&data[start..start + n]);
            Ok(n)
        })
    }

    fn write<'a>(&'a self, path: &'a str, offset: Option<u64>, data: &'a [u8]) -> FsFuture<'a, ()> {
        Box::pin(async move {
            let mut nodes = self.nodes.lock().unwrap();
            let mut file = match nodes.get(path) {
                Some(Some(file)) => file.clone(),
                Some(None) => return Err(io::ErrorKind::IsADirectory.into()),
                None => Vec::new(),
            };
            // The offset is the guest's: check it against the quota before
            // allocating anything for it.
            let at = offset.unwrap_or(file.len() as u64);
            let end = at
                .checked_add(data.len() as u64)
                .ok_or(io::ErrorKind::FileTooLarge)?;
            let size = (file.len() as u64).max(end);
            if Self::used(&nodes) - file.len() as u64 + size > self.quota {
                return Err(io::ErrorKind::QuotaExceeded.into());
            }
            let (at, end) = (at as usize, end as usize);
            if file.len() < end {
                file.resize(end, 0);
            }
            file[at..end].copy_from_slice(data);
            nodes.insert(path.to_string(), Some(file));
            Ok(())
        })
    }

    fn create_dir<'a>(&'a self, path: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move {
            let mut nodes = self.nodes.lock().unwrap();
            if nodes.contains_key(path) {
                return Err(io::ErrorKind::AlreadyExists.into());
            }
            nodes.insert(path.to_string(), None);
            Ok(())
        })
    }

    fn remove<'a>(&'a self, path: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move {
            let mut nodes = self.nodes.lock().unwrap();
            let prefix = format!("{path}/");
            if nodes.keys().any(|k| k.starts_with(&prefix)) {
                return Err(io::ErrorKind::DirectoryNotEmpty.into());
            }
            nodes
                .remove(path)
                .map(drop)
                .ok_or_else(|| io::ErrorKind::NotFound.into())
        })
    }

    fn truncate<'a>(&'a self, path: &'a str, len: u64) -> FsFuture<'a, ()> {
        Box::pin(async move {
            let mut file = self.file(path)?;
            let used = Self::used(&self.nodes.lock().unwrap());
            if (used - file.len() as u64).saturating_add(len) > self.quota {
                return Err(io::ErrorKind::QuotaExceeded.into());
            }
            file.resize(len as usize, 0);
            self.nodes
                .lock()
                .unwrap()
                .insert(path.to_string(), Some(file));
            Ok(())
        })
    }

    fn list<'a>(&'a self, path: &'a str) -> FsFuture<'a, Vec<DirEntry>> {
        Box::pin(async move {
            let prefix = if path.is_empty() {
                String::new()
            } else {
                format!("{path}/")
            };
            Ok(self
                .nodes
                .lock()
                .unwrap()
                .iter()
                .filter_map(|(k, v)| {
                    let name = k.strip_prefix(&prefix)?;
                    (!name.contains('/')).then(|| DirEntry::new(name, v.is_none()))
                })
                .collect())
        })
    }

    fn rename<'a>(&'a self, from: &'a str, to: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async move {
            let mut nodes = self.nodes.lock().unwrap();
            let node = nodes.remove(from).ok_or(io::ErrorKind::NotFound)?;
            nodes.insert(to.to_string(), node);
            Ok(())
        })
    }
}

/// Python's file operations on a mount reach the backend, which serves
/// them from host memory: files and directories made, listed, renamed,
/// read back and removed.  A write past the backend's quota fails in the
/// guest with the errno it gave, `EDQUOT`, and the backend keeps nothing
/// of it; links, which the backend does not offer, are refused.
#[tokio::test]
async fn python_on_a_backend_mount() {
    let rootfs = require_rootfs("python");
    let memory = Memory::new(64 * 1024);
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(256)
        .mount(Mount::backend(memory.clone(), "/mnt/mem", false))
        .boot()
        .unwrap();
    sandbox
        .run(concat!(
            "import errno, os\n",
            "os.mkdir('/mnt/mem/d')\n",
            "with open('/mnt/mem/d/a.txt', 'w') as f:\n",
            "    f.write('hello ' * 10000)\n",
            "os.rename('/mnt/mem/d/a.txt', '/mnt/mem/d/b.txt')\n",
            "print('listed', sorted(os.listdir('/mnt/mem/d')))\n",
            "print('size', os.path.getsize('/mnt/mem/d/b.txt'))\n",
            "print('read', open('/mnt/mem/d/b.txt').read(12))\n",
            "try:\n",
            "    with open('/mnt/mem/big.bin', 'wb') as f:\n",
            "        f.write(b'x' * 32768)\n",
            "    print('quota not enforced')\n",
            "except OSError as e:\n",
            "    print('quota', errno.errorcode.get(e.errno, e.errno))\n",
            "try:\n",
            "    with open('/mnt/mem/far.bin', 'wb') as f:\n",
            "        f.seek(2 ** 62)\n",
            "        f.write(b'x')\n",
            "    print('far write made')\n",
            "except OSError as e:\n",
            "    print('far', errno.errorcode.get(e.errno, e.errno))\n",
            "try:\n",
            "    os.symlink('d/b.txt', '/mnt/mem/link')\n",
            "    print('link made')\n",
            "except OSError:\n",
            "    print('link refused')\n",
            "os.remove('/mnt/mem/d/b.txt')\n",
            "print('after remove', os.listdir('/mnt/mem/d'))\n",
            "with open('/mnt/mem/kept.txt', 'w') as f:\n",
            "    f.write('kept')\n",
        ))
        .await
        .unwrap();
    let out = sandbox.drain_output();
    assert!(out.contains("listed ['b.txt']"), "{out:?}");
    assert!(out.contains("size 60000"), "{out:?}");
    assert!(out.contains("read hello hello"), "{out:?}");
    assert!(out.contains("quota EDQUOT"), "{out:?}");
    assert!(out.contains("far EDQUOT"), "{out:?}");
    assert!(out.contains("link refused"), "{out:?}");
    assert!(out.contains("after remove []"), "{out:?}");
    assert_eq!(memory.file("kept.txt").unwrap(), b"kept");
    assert!(memory.used_now() <= 64 * 1024);
}

/// A read-only backend mount is never asked to write: the guest is told
/// `EROFS` first.
#[tokio::test]
async fn read_only_backend_mount_is_not_asked_to_write() {
    let rootfs = require_rootfs("python");
    let memory = Memory::new(1024);
    memory
        .write("given.txt", None, b"from the host")
        .await
        .unwrap();
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(256)
        .mount(Mount::backend(memory.clone(), "/mnt/mem", true))
        .boot()
        .unwrap();
    sandbox
        .run(concat!(
            "import errno\n",
            "print('read', open('/mnt/mem/given.txt').read())\n",
            "try:\n",
            "    open('/mnt/mem/new.txt', 'w').write('x')\n",
            "    print('written')\n",
            "except OSError as e:\n",
            "    print('write', errno.errorcode.get(e.errno, e.errno))\n",
        ))
        .await
        .unwrap();
    let out = sandbox.drain_output();
    assert!(out.contains("read from the host"), "{out:?}");
    assert!(out.contains("write EROFS"), "{out:?}");
    assert!(memory.file("new.txt").is_err());
}

/// A backend that panics on one path and lists names no directory has.
struct Unruly;

impl FsBackend for Unruly {
    fn stat<'a>(&'a self, path: &'a str) -> FsFuture<'a, FileStat> {
        if path == "factory-panic" {
            panic!("backend future construction failed");
        }
        Box::pin(async move {
            tokio::task::yield_now().await;
            match path {
                "" => Ok(FileStat::dir(0o755)),
                "boom" => panic!("the backend's own bug"),
                _ => Ok(FileStat::file(0, 0o644)),
            }
        })
    }
    fn read<'a>(&'a self, _: &'a str, _: u64, _: &'a mut [u8]) -> FsFuture<'a, usize> {
        Box::pin(async { Ok(0) })
    }
    fn write<'a>(&'a self, _: &'a str, _: Option<u64>, _: &'a [u8]) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::Error::from_raw_os_error(0)) })
    }
    fn create_dir<'a>(&'a self, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::Error::from_raw_os_error(0)) })
    }
    fn remove<'a>(&'a self, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::Error::from_raw_os_error(0)) })
    }
    fn truncate<'a>(&'a self, _: &'a str, _: u64) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::Error::from_raw_os_error(0)) })
    }
    fn list<'a>(&'a self, _: &'a str) -> FsFuture<'a, Vec<DirEntry>> {
        Box::pin(async {
            Ok([
                "ok",
                "a/b",
                "",
                ".",
                "..",
                "nul\0",
                &"x".repeat(256),
                "last",
            ]
            .into_iter()
            .map(|name| DirEntry::new(name, false))
            .collect())
        })
    }
    fn rename<'a>(&'a self, _: &'a str, _: &'a str) -> FsFuture<'a, ()> {
        Box::pin(async { Err(io::Error::from_raw_os_error(0)) })
    }
}

/// What a backend gets wrong stays with the guest's call: a panic is
/// `EIO`, a "raw OS error" of 0 is no success, and names the kernel could
/// not take are left out of a listing.
#[tokio::test]
async fn a_backends_mistakes_stay_with_the_call() {
    let rootfs = require_rootfs("python");
    let mut sandbox = SandboxBuilder::from_initrd(rootfs)
        .scratch_mb(256)
        .mount(Mount::backend(Arc::new(Unruly), "/mnt/u", false))
        .boot()
        .unwrap();
    sandbox
        .run(concat!(
            "import errno, os\n",
            "for op in (lambda: os.stat('/mnt/u/boom'),\n",
            "           lambda: os.stat('/mnt/u/factory-panic'),\n",
            "           lambda: open('/mnt/u/f', 'wb').write(b'x')):\n",
            "    try:\n",
            "        op()\n",
            "        print('succeeded')\n",
            "    except OSError as e:\n",
            "        print(errno.errorcode.get(e.errno, e.errno))\n",
            "print(sorted(os.listdir('/mnt/u')))\n",
        ))
        .await
        .unwrap();
    let out = sandbox.drain_output();
    assert!(out.contains("EIO\nEIO\nEIO\n['last', 'ok']"), "{out:?}");
}

#[tokio::test]
async fn filesystem_reads_park_independently_without_blocking_the_executor() {
    use futures::StreamExt;
    use std::time::Duration;

    let memory = Memory::new(512 * 1024);
    memory
        .write("a", Some(0), &vec![b'a'; 150_000])
        .await
        .unwrap();
    memory
        .write("b", Some(0), &vec![b'b'; 150_000])
        .await
        .unwrap();
    let (entered, mut entries) = futures::channel::mpsc::unbounded();
    let (release_a, wait_a) = futures::channel::oneshot::channel();
    let (release_b, wait_b) = futures::channel::oneshot::channel();
    let waits = Mutex::new(BTreeMap::from([("a", wait_a), ("b", wait_b)]));
    let executor_thread = std::thread::current().id();
    *memory.read_hook.lock().unwrap() = Some(Arc::new(move |path, offset| {
        assert_eq!(std::thread::current().id(), executor_thread);
        if offset == 0 {
            let wait = waits.lock().unwrap().remove(path).unwrap();
            entered.unbounded_send(path.to_owned()).unwrap();
            return Box::pin(async move {
                wait.await.map_err(io::Error::other)?;
                tokio::time::sleep(Duration::from_millis(1)).await;
                Ok(())
            });
        }
        Box::pin(async { Ok(()) })
    }));
    let mut sandbox = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .mount(Mount::backend(memory, "/mnt/mem", false))
        .boot()
        .unwrap();
    let run = sandbox.run(
        r#"
import threading
results = []
def read(name):
    with open('/mnt/mem/' + name, 'rb') as f:
        results.append(f.read() == name.encode() * 150000)
threads = [threading.Thread(target=read, args=(name,)) for name in ('a', 'b')]
for t in threads: t.start()
for t in threads: t.join()
print('independent reads', results == [True, True])
"#,
    );
    {
        tokio::pin!(run);
        let release = async {
            let mut paths = Vec::new();
            for _ in 0..2 {
                paths.push(entries.next().await.unwrap());
            }
            paths.sort();
            assert_eq!(paths, ["a", "b"]);
            tokio::time::sleep(Duration::from_millis(5)).await;
            release_b.send(()).unwrap();
            release_a.send(()).unwrap();
        };
        tokio::select! {
            result = &mut run => panic!("guest finished before reads were released: {result:?}"),
            result = tokio::time::timeout(Duration::from_secs(2), release) => result.unwrap(),
        }
        run.await.unwrap();
    }
    assert!(
        sandbox.drain_output().contains("independent reads True"),
        "concurrent multi-chunk reads lost data"
    );
}

#[tokio::test]
async fn cancelling_a_drive_drops_the_pending_filesystem_future() {
    use std::sync::atomic::{AtomicBool, Ordering};
    use std::time::Duration;

    struct Dropped(Arc<AtomicBool>);
    impl Drop for Dropped {
        fn drop(&mut self) {
            self.0.store(true, Ordering::SeqCst);
        }
    }

    let memory = Memory::new(1024);
    memory.write("file", Some(0), b"data").await.unwrap();
    let dropped = Arc::new(AtomicBool::new(false));
    let observe_drop = dropped.clone();
    let (entered, started) = futures::channel::oneshot::channel();
    let entered = Mutex::new(Some(entered));
    *memory.read_hook.lock().unwrap() = Some(Arc::new(move |_, _| {
        let entered = entered.lock().unwrap().take().unwrap();
        let guard = Dropped(observe_drop.clone());
        Box::pin(async move {
            let _guard = guard;
            entered.send(()).unwrap();
            std::future::pending().await
        })
    }));
    let mut sandbox = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .mount(Mount::backend(memory, "/mnt/mem", false))
        .boot()
        .unwrap();
    {
        let run = sandbox.run("open('/mnt/mem/file', 'rb').read()");
        tokio::pin!(run);
        tokio::select! {
            result = &mut run => panic!("read unexpectedly completed: {result:?}"),
            result = tokio::time::timeout(Duration::from_secs(2), started) => result.unwrap().unwrap(),
        }
        assert!(!dropped.load(Ordering::SeqCst));
    }
    assert!(dropped.load(Ordering::SeqCst));
    assert!(sandbox.run("print('should not run')").await.is_err());
}

#[tokio::test]
async fn snapshot_does_not_replay_a_pending_read_against_the_original_backend() {
    use std::sync::atomic::{AtomicUsize, Ordering};

    let memory = Memory::new(1024);
    memory.write("file", Some(0), b"original").await.unwrap();
    let reads = Arc::new(AtomicUsize::new(0));
    let count = reads.clone();
    // Never ready: the guest's read is still waiting when the snapshot is
    // taken (one that is ready is answered at once, and nothing is pending).
    *memory.read_hook.lock().unwrap() = Some(Arc::new(move |_, _| {
        count.fetch_add(1, Ordering::SeqCst);
        Box::pin(std::future::pending())
    }));
    let mut original = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .mount(Mount::backend(memory.clone(), "/mnt/mem", false))
        .boot()
        .unwrap();
    original
        .run("f = open('/mnt/mem/file', 'rb', buffering=0)")
        .await
        .unwrap();
    original.submit("print('read', f.read(1))").unwrap();
    assert_eq!(reads.load(Ordering::SeqCst), 1);
    let snapshot = original.snapshot().unwrap();
    let replacement = Memory::new(1024);
    replacement
        .write("file", Some(0), b"replacement")
        .await
        .unwrap();
    let replacement_reads = Arc::new(AtomicUsize::new(0));
    let count = replacement_reads.clone();
    *replacement.read_hook.lock().unwrap() = Some(Arc::new(move |_, _| {
        count.fetch_add(1, Ordering::SeqCst);
        Box::pin(async { Ok(()) })
    }));
    let mut restored = SandboxBuilder::from_snapshot(snapshot)
        .mount(Mount::backend(replacement, "/mnt/mem", false))
        .boot()
        .unwrap();
    loop {
        match restored.step().await.unwrap() {
            hyperlight_unikraft::Yield::CallDone => break,
            hyperlight_unikraft::Yield::Blocked { .. } => {}
            other => panic!("unexpected restore result: {other:?}"),
        }
    }
    assert_eq!(reads.load(Ordering::SeqCst), 1, "restore ran the old read");
    // Python retries EINTR itself, submitting fresh work to the replacement.
    assert_eq!(replacement_reads.load(Ordering::SeqCst), 1);
    assert!(restored.drain_output().contains("read b'r'"));
    drop(original);
    assert_eq!(reads.load(Ordering::SeqCst), 1, "drop ran the old read");
}

/// A read that is ready only for a caller that waits: polled once, as a
/// guest thread that does not park is served, it is `EAGAIN`.
fn yields_once() -> ReadHook {
    Arc::new(|_, _| {
        Box::pin(async {
            tokio::task::yield_now().await;
            Ok(())
        })
    })
}

#[tokio::test]
async fn a_directory_mount_is_not_parked_on_and_a_backend_mount_only_while_it_is_not_ready() {
    let dir = common::temp_dir("fs-immediate");
    std::fs::write(dir.path().join("file"), b"directory").unwrap();
    let memory = Memory::new(1024);
    memory.write("file", Some(0), b"backend").await.unwrap();
    *memory.read_hook.lock().unwrap() = Some(yields_once());
    let mut sandbox = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .profile(true)
        .mount(Mount::rw(dir.path(), "/mnt/dir"))
        .mount(Mount::backend(memory.clone(), "/mnt/mem", false))
        .boot()
        .unwrap();

    // The guest has idled by now, so a call that may park does.
    sandbox.profile().reset();
    sandbox
        .run("print('dir', open('/mnt/dir/file', 'rb').read())")
        .await
        .unwrap();
    let report = sandbox.profile().report();
    assert!(report.contains("host fs_read_bytes "), "{report}");
    assert!(!report.contains("async fs_"), "{report}");

    sandbox.profile().reset();
    sandbox
        .run("print('mem', open('/mnt/mem/file', 'rb').read())")
        .await
        .unwrap();
    // The backend is asked at once, and waited for as it is not ready.
    let report = sandbox.profile().report();
    assert!(report.contains("host fs_read_bytes_try "), "{report}");
    assert!(report.contains("async fs_read_bytes "), "{report}");
    assert!(!report.contains("host fs_read_bytes "), "{report}");

    // One that is ready answers in that same call: nothing waits.
    *memory.read_hook.lock().unwrap() = None;
    sandbox.profile().reset();
    sandbox
        .run("print('ready', open('/mnt/mem/file', 'rb').read())")
        .await
        .unwrap();
    let report = sandbox.profile().report();
    assert!(report.contains("host fs_read_bytes_try "), "{report}");
    assert!(!report.contains("async fs_"), "{report}");
    assert!(!report.contains("host fs_read_bytes "), "{report}");

    let out = sandbox.drain_output();
    assert!(out.contains("dir b'directory'"), "{out:?}");
    assert!(out.contains("mem b'backend'"), "{out:?}");
    assert!(out.contains("ready b'backend'"), "{out:?}");
}

#[tokio::test]
async fn a_restore_takes_whether_to_park_from_its_own_mounts() {
    let dir = common::temp_dir("fs-immediate-restore");
    std::fs::write(dir.path().join("file"), b"directory").unwrap();
    let backend = || {
        let memory = Memory::new(1024);
        memory
            .nodes
            .lock()
            .unwrap()
            .insert("file".into(), Some(b"backend".to_vec()));
        *memory.read_hook.lock().unwrap() = Some(yields_once());
        memory
    };
    let read = "print('read', open('/mnt/x/file', 'rb').read())";

    // A directory in the snapshot, a backend after: its reads must park.
    let mut original = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .mount(Mount::rw(dir.path(), "/mnt/x"))
        .boot()
        .unwrap();
    original.run(read).await.unwrap();
    let snapshot = original.snapshot().unwrap();
    let mut restored = SandboxBuilder::from_snapshot(snapshot)
        .profile(true)
        .mount(Mount::backend(backend(), "/mnt/x", false))
        .boot()
        .unwrap();
    restored.profile().reset();
    restored.run(read).await.unwrap();
    let report = restored.profile().report();
    assert!(report.contains("async fs_read_bytes "), "{report}");
    assert!(restored.drain_output().contains("read b'backend'"));

    // And the other way round: a directory's must not.
    let snapshot = restored.snapshot().unwrap();
    let mut restored = SandboxBuilder::from_snapshot(snapshot)
        .profile(true)
        .mount(Mount::rw(dir.path(), "/mnt/x"))
        .boot()
        .unwrap();
    restored.profile().reset();
    restored.run(read).await.unwrap();
    let report = restored.profile().report();
    assert!(report.contains("host fs_read_bytes "), "{report}");
    assert!(!report.contains("async fs_"), "{report}");
    assert!(restored.drain_output().contains("read b'directory'"));
}

/// `submit` enters the guest outside a runtime: a backend that needs one for
/// its first poll (a timer, a socket) is not polled there, but by the driver.
#[test]
fn a_backend_is_first_polled_in_a_runtime_even_after_a_submit_outside_one() {
    let memory = Memory::new(1024);
    memory
        .nodes
        .lock()
        .unwrap()
        .insert("file".into(), Some(b"backend".to_vec()));
    *memory.read_hook.lock().unwrap() = Some(Arc::new(|_, _| {
        Box::pin(async {
            tokio::time::sleep(std::time::Duration::from_millis(1)).await;
            Ok(())
        })
    }));
    let mut sandbox = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .mount(Mount::backend(memory, "/mnt/mem", false))
        .boot()
        .unwrap();
    sandbox
        .submit("print('read', open('/mnt/mem/file', 'rb').read())")
        .unwrap();
    let runtime = tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .unwrap();
    runtime.block_on(async {
        while sandbox.step().await.unwrap() != hyperlight_unikraft::Yield::CallDone {}
    });
    let out = sandbox.drain_output();
    assert!(out.contains("read b'backend'"), "{out:?}");
}

/// A process that exits while one of its threads waits on the backend must
/// not take the file with it: the thread waits under the file's lock, and
/// ended there it would leave the lock held for every other process.
#[tokio::test]
async fn a_process_exiting_with_a_thread_waiting_on_the_backend_leaves_the_file_usable() {
    let memory = Memory::new(1024);
    memory.write("file", Some(0), b"backend").await.unwrap();
    // The first read never completes; later ones do.
    let first = std::sync::atomic::AtomicBool::new(true);
    *memory.read_hook.lock().unwrap() = Some(Arc::new(move |_, _| {
        if first.swap(false, std::sync::atomic::Ordering::SeqCst) {
            Box::pin(std::future::pending())
        } else {
            Box::pin(async { Ok(()) })
        }
    }));
    let mut sandbox = SandboxBuilder::from_initrd(require_rootfs("python"))
        .scratch_mb(256)
        .mount(Mount::backend(memory, "/mnt/mem", false))
        .boot()
        .unwrap();
    let code = r#"
import subprocess, sys
child = """
import os, threading, time
f = open('/mnt/mem/file', 'rb', buffering=0)
threading.Thread(target=f.read, daemon=True).start()
time.sleep(0.2)
os._exit(7)
"""
print('child', subprocess.run([sys.executable, '-c', child]).returncode)
print('read', open('/mnt/mem/file', 'rb').read())
"#;
    tokio::time::timeout(std::time::Duration::from_secs(20), sandbox.run(code))
        .await
        .expect("the guest hung on the file")
        .unwrap();
    let out = sandbox.drain_output();
    assert!(out.contains("child 7"), "{out:?}");
    assert!(out.contains("read b'backend'"), "{out:?}");
}

impl Memory {
    fn used_now(&self) -> u64 {
        Self::used(&self.nodes.lock().unwrap())
    }
}
