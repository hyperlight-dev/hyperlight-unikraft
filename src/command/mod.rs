// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

//! Independently driven executable process trees.
//!
//! Await handles on a Tokio runtime with its time and I/O drivers enabled.
//! VM entries are synchronous; executor timeouts cannot interrupt CPU-bound
//! guest code. The existing builder interrupt-handle hook remains available.
//!
//! Lifecycle operations await lock availability without holding locks or a strong
//! sandbox reference while pending. Do not synchronously wait for these futures
//! from a callback entered by the same VM. Async host callbacks may await kills,
//! but must not await snapshot capture or restoration that needs their own driver.

pub(crate) mod execution;
pub(crate) mod snapshot;

use std::collections::BTreeMap;
use std::io;
use std::ops::{Deref, DerefMut, Index};
use std::path::Path;
use std::pin::Pin;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex, MutexGuard, TryLockError, Weak};
use std::task::{Context, Poll, Waker};

use futures::{
    future::poll_fn,
    io::{AsyncRead, AsyncReadExt, AsyncWrite},
};

use crate::{AppSandbox, Error, Result, Yield, async_calls};
use execution::{CommandMetadata, Execution, Subscription, WakeSet};

/// A sandbox dedicated to independently polled command trees.
///
/// Create one with [`crate::SandboxBuilder::boot_commands`] to boot without an
/// application entry. App sandboxes cannot be converted into command sandboxes:
///
/// ```compile_fail
/// use hyperlight_unikraft::AppSandbox;
/// fn convert(app: AppSandbox) {
///     let commands = app.into_commands();
/// }
/// ```
///
/// There is no background executor. Poll a child's wait to drive that tree's
/// host operations and guest threads. Pipes only access host-side buffers;
/// poll their I/O concurrently with the wait. Other command trees do not run.
/// Snapshots preserve existing child handles; replacing the current guest from a
/// snapshot requires parking or dropping unfinished children first.
/// The legacy interpreter API is unavailable.
///
/// This owner cannot be cloned. Command builders and children hold weak
/// references. Pipes share only host-side state, with no sandbox reference.
/// Keep this value alive to run commands.
///
/// ```compile_fail
/// use hyperlight_unikraft::command::CommandSandbox;
/// fn duplicate(sandbox: CommandSandbox) {
///     let other = sandbox.clone();
/// }
/// ```
pub struct CommandSandbox(Arc<Coordinator>);

/// Stable execution identity within a command sandbox, distinct from a guest PID.
#[derive(Clone, Copy, Debug, PartialEq, Eq, PartialOrd, Ord, Hash)]
pub struct ExecutionId(u64);

/// An eagerly collected, read-only listing in execution-ID order.
///
/// Membership, order and metadata stay fixed even as commands are spawned or
/// completed. Each entry's lifecycle flags remain live. The collection does not
/// retain the sandbox or execution resources. Collect again to refresh the listing.
#[derive(Clone, Debug)]
pub struct Children {
    entries: Vec<ChildInfo>,
}

impl Children {
    /// Number of entries captured in this listing.
    pub fn len(&self) -> usize {
        self.entries.len()
    }

    /// Whether this listing has no entries.
    pub fn is_empty(&self) -> bool {
        self.entries.is_empty()
    }

    /// Iterate over the captured entries in execution-ID order.
    pub fn iter(&self) -> std::slice::Iter<'_, ChildInfo> {
        self.entries.iter()
    }

    /// Look up an entry by its zero-based position.
    pub fn get(&self, index: usize) -> Option<&ChildInfo> {
        self.entries.get(index)
    }

    /// Look up a captured entry by execution ID, even if it has since completed.
    pub fn by_id(&self, id: ExecutionId) -> Option<&ChildInfo> {
        self.entries
            .binary_search_by_key(&id, |entry| entry.execution_id)
            .ok()
            .map(|index| &self.entries[index])
    }

    /// Look up a captured entry by its exact, case-sensitive launch name.
    pub fn by_name(&self, name: &str) -> Option<&ChildInfo> {
        self.entries
            .iter()
            .find(|entry| entry.name.as_deref() == Some(name))
    }
}

impl Index<usize> for Children {
    type Output = ChildInfo;

    /// Panics if the position is out of bounds.
    fn index(&self, index: usize) -> &Self::Output {
        &self.entries[index]
    }
}

impl Index<ExecutionId> for Children {
    type Output = ChildInfo;

    /// Panics if the execution ID is absent from this listing.
    fn index(&self, id: ExecutionId) -> &Self::Output {
        self.by_id(id)
            .expect("execution ID is absent from child listing")
    }
}

impl Index<&str> for Children {
    type Output = ChildInfo;

    /// Panics if the name is absent from this listing.
    fn index(&self, name: &str) -> &Self::Output {
        self.by_name(name)
            .expect("name is absent from child listing")
    }
}

impl IntoIterator for Children {
    type Item = ChildInfo;
    type IntoIter = std::vec::IntoIter<ChildInfo>;

    fn into_iter(self) -> Self::IntoIter {
        self.entries.into_iter()
    }
}

impl<'a> IntoIterator for &'a Children {
    type Item = &'a ChildInfo;
    type IntoIter = std::slice::Iter<'a, ChildInfo>;

    fn into_iter(self) -> Self::IntoIter {
        self.iter()
    }
}

/// Command metadata and live lifecycle flags, without acquiring a driving handle.
///
/// Launch metadata and PID are observations; lifecycle methods read shared atomics.
/// This entry does not keep the sandbox or execution resources alive or prevent
/// snapshots. After in-place snapshot restoration, obtain new entries to observe
/// the replacement executions. Old entries retain their original executions' flags.
#[derive(Clone, Debug)]
pub struct ChildInfo {
    /// Stable execution identity within the originating sandbox.
    pub execution_id: ExecutionId,
    /// Optional sandbox-local name assigned at launch.
    pub name: Option<String>,
    /// Absolute guest executable path supplied at launch.
    pub program: String,
    /// Arguments supplied at launch, excluding the executable name (`argv[0]`).
    pub args: Vec<String>,
    /// Requested guest working directory; `None` means inherit the driver's cwd.
    /// This is not updated by subsequent guest directory changes.
    pub cwd: Option<String>,
    /// Full environment sent at launch, after inheritance, overrides and removals.
    /// Does not track subsequent guest changes. Values may contain secrets.
    pub env: BTreeMap<String, String>,
    /// Original stdin, stdout and stderr configurations, in that order.
    pub stdio: [Stdio; 3],
    /// Guest root PID, if the executable has started.
    pub pid: Option<u32>,
    parked: Arc<AtomicBool>,
    completed: Arc<AtomicBool>,
    sandbox: Weak<Coordinator>,
}

impl ChildInfo {
    fn new(coordinator: &Arc<Coordinator>, execution: &Execution) -> Self {
        let _notify = NotifyOnDrop(&coordinator.state.activity);
        let parked = execution.driving.lock().unwrap().parked.clone();
        let process = execution.process.lock().unwrap();
        Self {
            execution_id: ExecutionId(execution.id),
            name: execution.command.name.clone(),
            program: execution.command.program.clone(),
            args: execution.command.args.clone(),
            cwd: execution.command.cwd.clone(),
            env: execution.command.env.clone(),
            stdio: execution.command.stdio,
            pid: process.pid,
            parked,
            completed: execution.done.clone(),
            sandbox: Arc::downgrade(coordinator),
        }
    }

    /// Whether this execution is parked (has no child driving handle).
    ///
    /// A child with a driving handle is not necessarily being polled. Parking may still
    /// be finishing; this observation does not guarantee restoration will succeed.
    pub fn parked(&self) -> bool {
        self.parked.load(Ordering::Relaxed)
    }

    /// Whether the root, descendants and command workers have finished cleanup.
    pub fn completed(&self) -> bool {
        self.completed.load(Ordering::Relaxed)
    }

    /// Reacquire this command from its originating sandbox without driving it.
    ///
    /// Rechecks the current state rather than relying on a prior status read.
    /// Waits for in-flight operations; fails if a driving handle still exists,
    /// the command has completed, or the sandbox has been dropped.
    /// Returns `NotFound` if snapshot restoration replaced this execution.
    /// Previously taken pipe handles remain invalid; the returned child owns new
    /// handles to the preserved streams. Resources are reconstructed when first driven.
    pub async fn restore(&self) -> Result<Child> {
        Coordinator::retry(&self.sandbox, |coordinator, attempt| {
            coordinator.restore_child(self.execution_id, &self.completed, attempt)
        })
        .await
    }

    /// Terminate this command, whether parked or holding a child handle.
    ///
    /// Like [`Child::kill`], stops the entire tree without polling host futures.
    /// Existing child handles retain the root status and buffered output; stdin
    /// closes and output reaches EOF. Successful termination removes the command
    /// from fresh listings and releases its name.
    ///
    /// Already completed commands and dropped sandboxes are successful no-ops.
    /// Waits for lifecycle and VM access. Cancelling while waiting does not request
    /// termination. Returns `NotFound` if snapshot restoration has
    /// replaced this execution. An old entry never kills its replacement.
    pub async fn kill(&self) -> Result<()> {
        if self.completed() {
            return Ok(());
        }
        let result = Coordinator::retry(&self.sandbox, |coordinator, attempt| {
            let _transition = coordinator.transition(attempt)?;
            if self.completed() {
                return Ok(());
            }
            // Snapshot restoration can reuse an ID, but not this lifecycle marker.
            let execution = coordinator
                .executions
                .get(self.execution_id.0)
                .filter(|execution| Arc::ptr_eq(&execution.done, &self.completed))
                .ok_or_else(|| {
                    Error::Wait(io::Error::new(
                        io::ErrorKind::NotFound,
                        "command execution is no longer present",
                    ))
                })?;
            let result = {
                let mut sandbox = coordinator.try_sandbox(attempt)?;
                coordinator.kill_execution(&execution, &mut sandbox)
            };
            coordinator.executions.wake_all();
            result
        })
        .await;
        if self.sandbox.upgrade().is_none() {
            Ok(())
        } else {
            result
        }
    }
}

/// A whole-VM snapshot plus command metadata, streams and retained replies.
///
/// Contains no live host futures, sockets, timers or pipe handles. Restore in
/// place with [`CommandSandbox::restore`] or boot a separate sandbox with
/// [`crate::SandboxBuilder::from_command_snapshot`]. Host functions, mounts and
/// networking policy must be supplied again when booting a separate sandbox.
/// Pending stdin is retained; output already in host pipes belongs to the
/// original readers and is not included.
/// Stdin and retained reply bytes reside in the guest snapshot; only bookkeeping
/// and command metadata remain outside it.
/// Persist it with [`crate::save_command_snapshot`] and reload it with
/// [`crate::load_command_snapshot`]. Disk saves put command metadata in a separate
/// OCI layer with no fixed size cap; saving and loading require memory proportional
/// to the metadata size.
#[derive(Clone)]
pub struct CommandSnapshot {
    pub(crate) guest: Arc<crate::Snapshot>,
    pub(crate) executions: execution::ExecutionSnapshot,
    // Drop private blob links only after all mapped guest state is released.
    pub(crate) files: Vec<Arc<tempfile::TempDir>>,
}

impl CommandSnapshot {
    /// Compacts guest memory while preserving this snapshot's command state.
    ///
    /// With no `base`, live memory is packed into a single layer. With a base,
    /// identical referenced base layers are retained and other live pages are
    /// merged. A separately loaded base can be used. Both inputs remain unchanged.
    ///
    /// Execution IDs, command metadata, stream bookkeeping, pending stdin, and
    /// retained replies are preserved. Save and restore the result normally.
    /// This operation is synchronous and does not run guest commands or host calls.
    ///
    /// # Errors
    ///
    /// Returns the underlying [`crate::Snapshot::compact`] error, including when
    /// the base has an incompatible memory layout.
    pub fn compact(&self, base: Option<&CommandSnapshot>) -> Result<Self> {
        Ok(Self {
            guest: self.guest.compact(base.map(|base| base.guest.as_ref()))?,
            executions: self.executions.clone(),
            files: self.files.clone(),
        })
    }
}

#[cfg(all(test, feature = "command"))]
mod checkpoint_tests {
    use super::*;
    use futures::{
        FutureExt,
        io::{AsyncReadExt, AsyncWriteExt},
    };

    fn checkpoint_batch(stdin: &[u8], replies: &[u8]) -> Vec<u8> {
        [
            1u32.to_le_bytes().as_slice(),
            &(stdin.len() as u32).to_le_bytes(),
            stdin,
            replies,
        ]
        .concat()
    }

    #[tokio::test]
    #[ignore = "requires a hypervisor and build-elfloader C fixtures"]
    async fn retained_replies_checkpoint_live_and_parked_without_running_applications() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("build-elfloader");
        let polls = Arc::new(std::sync::atomic::AtomicUsize::new(0));
        let observed = polls.clone();
        let sandbox = crate::SandboxBuilder::from_initrd(root.join("c-rootfs.cpio"))
            .mount(crate::Mount::ro(root.join("bins/c"), "/mnt/bin"))
            .scratch_mb(128)
            .echo_output(false)
            .async_host_function("gate", move |arg| {
                let polls = observed.clone();
                async move {
                    polls.fetch_add(1, Ordering::Relaxed);
                    Ok(format!("reply-{arg}:"))
                }
            })
            .boot_commands()
            .unwrap();
        let mut children = Vec::new();
        // Combined input exceeds one checkpoint call; replies span executions.
        for i in 0..70 {
            let mut child = sandbox
                .command("/mnt/bin/command")
                .args(["host-echo", &i.to_string()])
                .stdin(Stdio::piped())
                .stdout(Stdio::piped())
                .spawn()
                .await
                .unwrap();
            child
                .stdin
                .as_mut()
                .unwrap()
                .write_all(&vec![i as u8; 16384])
                .await
                .unwrap();
            let id = child.execution_id();
            let entry = sandbox.0.executions.get(id.0).unwrap();
            let mut calls = entry.calls.lock().unwrap();
            assert_eq!(
                poll_fn(|cx| calls.poll_batch(cx))
                    .now_or_never()
                    .unwrap()
                    .unwrap(),
                async_calls::Wake::Calls
            );
            drop(calls);
            if i % 2 == 0 {
                child.park();
                children.push((id, None));
            } else {
                children.push((id, Some(child)));
            }
        }
        assert_eq!(polls.load(Ordering::Relaxed), 70);
        let snapshot = sandbox.snapshot().await.unwrap();
        for (_, child) in &mut children {
            if let Some(child) = child {
                assert!(
                    child
                        .stdout
                        .as_mut()
                        .unwrap()
                        .read(&mut [0])
                        .now_or_never()
                        .is_none()
                );
                assert!(child.try_wait().unwrap().is_none());
            }
        }
        let state = serde_json::to_value(&snapshot.executions).unwrap();
        for entry in state["entries"].as_array().unwrap() {
            assert!(entry.get("resume").is_none());
            for pipe in entry["pipes"].as_array().unwrap() {
                assert_eq!(pipe["bytes"], serde_json::json!([]));
            }
        }
        let cached = sandbox
            .0
            .sandbox
            .lock()
            .unwrap()
            .sandbox
            .snapshot()
            .unwrap();
        sandbox.snapshot().await.unwrap();
        assert!(Arc::ptr_eq(
            &cached,
            &sandbox
                .0
                .sandbox
                .lock()
                .unwrap()
                .sandbox
                .snapshot()
                .unwrap()
        ));
        let dir = tempfile::tempdir().unwrap();
        crate::save_command_snapshot(&snapshot, dir.path()).unwrap();
        let loaded = crate::load_command_snapshot(dir.path()).unwrap();
        let fork = crate::SandboxBuilder::from_command_snapshot(&loaded)
            .echo_output(false)
            .async_host_function("gate", |_| async { panic!("completed reply was lost") })
            .boot_commands()
            .unwrap();
        for (i, (id, child)) in children.into_iter().enumerate() {
            let original = match child {
                Some(child) => child,
                None => sandbox.children()[id].restore().await.unwrap(),
            };
            let copy = fork.children()[id].restore().await.unwrap();
            for child in [original, copy] {
                let output = tokio::time::timeout(
                    std::time::Duration::from_secs(5),
                    child.wait_with_output(),
                )
                .await
                .unwrap()
                .unwrap();
                assert!(output.status.success());
                let expected = [format!("reply-{i}:").as_bytes(), &vec![i as u8; 16384]].concat();
                assert_eq!(output.stdout, expected);
            }
        }
        assert_eq!(polls.load(Ordering::Relaxed), 70);
    }

    #[tokio::test]
    #[ignore = "requires a hypervisor and build-elfloader C fixtures"]
    async fn reply_checkpoint_rejects_whole_batch_and_accepts_identical_replay() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("build-elfloader");
        let sandbox = crate::SandboxBuilder::from_initrd(root.join("c-rootfs.cpio"))
            .mount(crate::Mount::ro(root.join("bins/c"), "/mnt/bin"))
            .scratch_mb(128)
            .echo_output(false)
            .async_host_function("gate", |_| async { Ok("kept".into()) })
            .boot_commands()
            .unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .args(["host-echo", "[]"])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        child
            .stdin
            .as_mut()
            .unwrap()
            .write_all(b"input")
            .await
            .unwrap();
        let entry = sandbox.0.executions.get(child.execution_id().0).unwrap();
        let replies = {
            let mut calls = entry.calls.lock().unwrap();
            assert!(
                poll_fn(|cx| calls.poll_batch(cx))
                    .now_or_never()
                    .unwrap()
                    .is_ok()
            );
            calls.snapshot_batch()
        };
        let stdin = [
            1u32.to_le_bytes().as_slice(),
            &1u32.to_le_bytes(),
            &entry.id.to_le_bytes(),
            &0u64.to_le_bytes(),
            &5u32.to_le_bytes(),
            &0u32.to_le_bytes(),
            b"input",
        ]
        .concat();
        let mut bad_stdin = stdin.clone();
        *bad_stdin.last_mut().unwrap() = b'X';
        let mut bad_replies = replies.clone();
        bad_replies[4..8].copy_from_slice(&2u32.to_le_bytes());
        *bad_replies.last_mut().unwrap() = b'X';
        bad_replies.extend([u64::MAX.to_le_bytes().as_slice(), &1u32.to_le_bytes(), &[0]].concat());
        assert!(
            sandbox
                .0
                .sandbox
                .lock()
                .unwrap()
                .checkpoint_command_inputs(checkpoint_batch(&bad_stdin, &bad_replies))
                .is_err()
        );
        let valid = checkpoint_batch(&stdin, &replies);
        sandbox
            .0
            .sandbox
            .lock()
            .unwrap()
            .checkpoint_command_inputs(valid.clone())
            .unwrap();
        sandbox
            .0
            .sandbox
            .lock()
            .unwrap()
            .checkpoint_command_inputs(valid)
            .unwrap();
        // Host acknowledgment was deliberately withheld: snapshot retries delivery.
        sandbox.snapshot().await.unwrap();
        let output = child.wait_with_output().await.unwrap();
        assert!(output.status.success());
        assert_eq!(output.stdout, b"keptinput");
    }

    #[tokio::test]
    #[ignore = "requires a hypervisor and build-elfloader C fixtures"]
    async fn stdin_batch_validation_replay_and_snapshot_cache() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("build-elfloader");
        let sandbox = crate::SandboxBuilder::from_initrd(root.join("c-rootfs.cpio"))
            .mount(crate::Mount::ro(root.join("bins/c"), "/mnt/bin"))
            .scratch_mb(128)
            .echo_output(false)
            .boot_commands()
            .unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .arg("echo")
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        child
            .stdin
            .as_mut()
            .unwrap()
            .write_all(b"abc")
            .await
            .unwrap();
        let record = |id: u64, bytes: &[u8]| {
            [
                id.to_le_bytes().as_slice(),
                &0u64.to_le_bytes(),
                &(bytes.len() as u32).to_le_bytes(),
                &0u32.to_le_bytes(),
                bytes,
            ]
            .concat()
        };
        let valid = record(child.execution_id().0, b"abc");
        let mut malformed = [
            1u32.to_le_bytes().as_slice(),
            &2u32.to_le_bytes(),
            &record(child.execution_id().0, b"BAD"),
            &record(u64::MAX, b"bad"),
        ]
        .concat();
        assert!(
            sandbox
                .0
                .sandbox
                .lock()
                .unwrap()
                .checkpoint_command_inputs(checkpoint_batch(
                    &malformed,
                    &async_calls::empty_batch()
                ))
                .is_err()
        );
        // A valid first record followed by a truncated record must not be applied.
        malformed.pop();
        assert!(
            sandbox
                .0
                .sandbox
                .lock()
                .unwrap()
                .checkpoint_command_inputs(checkpoint_batch(
                    &malformed,
                    &async_calls::empty_batch()
                ))
                .is_err()
        );
        sandbox.snapshot().await.unwrap();
        let replay = [1u32.to_le_bytes().as_slice(), &1u32.to_le_bytes(), &valid].concat();
        sandbox
            .0
            .sandbox
            .lock()
            .unwrap()
            .checkpoint_command_inputs(checkpoint_batch(&replay, &async_calls::empty_batch()))
            .unwrap();
        let cached = sandbox
            .0
            .sandbox
            .lock()
            .unwrap()
            .sandbox
            .snapshot()
            .unwrap();
        sandbox.snapshot().await.unwrap();
        let unchanged = sandbox
            .0
            .sandbox
            .lock()
            .unwrap()
            .sandbox
            .snapshot()
            .unwrap();
        assert!(Arc::ptr_eq(&cached, &unchanged));
        child.stdin.as_mut().unwrap().close().await.unwrap();
        sandbox.snapshot().await.unwrap();
        let eof = sandbox
            .0
            .sandbox
            .lock()
            .unwrap()
            .sandbox
            .snapshot()
            .unwrap();
        assert!(!Arc::ptr_eq(&cached, &eof));
        sandbox.snapshot().await.unwrap();
        let unchanged = sandbox
            .0
            .sandbox
            .lock()
            .unwrap()
            .sandbox
            .snapshot()
            .unwrap();
        assert!(Arc::ptr_eq(&eof, &unchanged));
        let output = child.wait_with_output().await.unwrap();
        assert!(output.status.success());
        assert_eq!(output.stdout, b"abc");
    }
}

/// Owns the shared VM and execution registry, with separate VM and lifecycle gates.
///
/// Child drivers borrow it only for an active operation; embedder futures are
/// polled outside the VM lock so other command trees can make progress.
struct Coordinator {
    lifecycle: Mutex<()>,
    sandbox: Mutex<AppSandbox>,
    executions: Arc<execution::Executions>,
    state: Arc<CoordinatorState>,
}

/// Failure, shutdown, and wake state that can outlive the coordinator.
///
/// Pipes retain this state to observe teardown without retaining the VM.
#[derive(Default)]
struct CoordinatorState {
    failure: Mutex<Option<String>>,
    dropped: AtomicBool,
    lifecycle: Arc<WakeSet>,
    vm: Arc<WakeSet>,
    activity: Arc<WakeSet>,
}

impl CoordinatorState {
    /// Report a stored supervisor failure, shared by child and pipe operations.
    fn check(&self) -> Result<()> {
        match self.failure.lock().unwrap().as_ref() {
            Some(message) => Err(Error::Wait(io::Error::other(message.clone()))),
            None => Ok(()),
        }
    }
}

impl Drop for Coordinator {
    /// Shut down execution resources and wake all waiters without entering the guest.
    fn drop(&mut self) {
        self.state.dropped.store(true, Ordering::Release);
        for execution in self.executions.list() {
            execution.shutdown();
        }
        self.state.lifecycle.notify();
        self.state.vm.notify();
        self.state.activity.notify();
    }
}

/// Finishes deferred kills and wakes blocked operations when a driver or transition ends.
///
/// Releases the lifecycle gate before attempting cleanup, including on early returns.
struct CleanupGuard<'a> {
    coordinator: &'a Coordinator,
    lifecycle: Option<MutexGuard<'a, ()>>,
    activity: bool,
}

impl Drop for CleanupGuard<'_> {
    /// Release the lifecycle gate before processing deferred kills and availability wakes.
    fn drop(&mut self) {
        let lifecycle = self.lifecycle.take();
        let held_lifecycle = lifecycle.is_some();
        drop(lifecycle);
        self.coordinator.finish_pending_kills();
        if held_lifecycle {
            self.coordinator.state.lifecycle.notify();
        }
        if self.activity {
            self.coordinator.state.activity.notify();
        }
    }
}

/// Wake registration for the resource currently blocking one lifecycle retry.
///
/// Registers before trying a lock and clears the subscription after acquisition,
/// avoiding missed notifications and wakes caused by releasing our own guard.
struct Attempt<'a> {
    waker: &'a Waker,
    subscription: &'a mut Option<Subscription>,
}

impl Attempt<'_> {
    /// Watch the next blocking resource before attempting its lock.
    fn watch(&mut self, wake: &Arc<WakeSet>) {
        let subscription = wake.subscribe();
        subscription.register(self.waker);
        *self.subscription = Some(subscription);
    }

    /// Remove the wait registration so releasing our own guard cannot wake this attempt.
    fn acquired(&mut self) {
        self.subscription.take();
    }
}

/// Mutex guard that releases its lock before notifying availability waiters.
///
/// User wakers may reenter command operations, so notification must happen unlocked.
struct NotifyingGuard<'a, T> {
    guard: Option<MutexGuard<'a, T>>,
    wake: &'a WakeSet,
}

/// A command resource lock with notifications restricted to its availability waiters.
pub(crate) struct NotifyingMutex<T> {
    mutex: Mutex<T>,
    available: Arc<WakeSet>,
}

impl<T> NotifyingMutex<T> {
    /// Create an unlocked resource with an independent availability wake source.
    fn new(value: T) -> Self {
        Self {
            mutex: Mutex::new(value),
            available: Arc::default(),
        }
    }

    /// Attach an unlock notification to an acquired or poisoned resource guard.
    fn guard<'a>(&'a self, guard: MutexGuard<'a, T>) -> NotifyingGuard<'a, T> {
        NotifyingGuard {
            guard: Some(guard),
            wake: &self.available,
        }
    }

    /// Acquire the resource, preserving poisoning and notifying only after unlock.
    fn lock(&self) -> std::sync::LockResult<NotifyingGuard<'_, T>> {
        self.mutex
            .lock()
            .map(|guard| self.guard(guard))
            .map_err(|error| std::sync::PoisonError::new(self.guard(error.into_inner())))
    }

    /// Attempt resource access without blocking, retaining unlock notification on errors.
    fn try_lock(&self) -> std::sync::TryLockResult<NotifyingGuard<'_, T>> {
        self.mutex
            .try_lock()
            .map(|guard| self.guard(guard))
            .map_err(|error| match error {
                TryLockError::WouldBlock => TryLockError::WouldBlock,
                TryLockError::Poisoned(error) => TryLockError::Poisoned(
                    std::sync::PoisonError::new(self.guard(error.into_inner())),
                ),
            })
    }

    /// Access an exclusively owned resource during construction or restoration.
    fn get_mut(&mut self) -> std::sync::LockResult<&mut T> {
        self.mutex.get_mut()
    }
}

impl<T> Deref for NotifyingGuard<'_, T> {
    type Target = T;
    /// Borrow the protected value while retaining the availability-notifying guard.
    fn deref(&self) -> &T {
        self.guard.as_ref().unwrap()
    }
}

impl<T> DerefMut for NotifyingGuard<'_, T> {
    /// Mutably borrow the protected value while retaining the guard.
    fn deref_mut(&mut self) -> &mut T {
        self.guard.as_mut().unwrap()
    }
}

impl<T> Drop for NotifyingGuard<'_, T> {
    /// Unlock before waking tasks that may immediately try to reacquire the resource.
    fn drop(&mut self) {
        drop(self.guard.take());
        self.wake.notify();
    }
}

/// Scope-exit notification for activity that may unblock capture or restoration.
struct NotifyOnDrop<'a>(&'a WakeSet);

impl Drop for NotifyOnDrop<'_> {
    /// Notify activity waiters on every scope exit, including early returns.
    fn drop(&mut self) {
        self.0.notify();
    }
}

impl CommandSandbox {
    pub(super) fn from_boot(sandbox: AppSandbox) -> Result<Self> {
        sandbox.check_ready()?;
        sandbox.ensure_running()?;
        if sandbox.config.call_in_flight()
            || sandbox.async_calls.is_pending()
            || sandbox.config.can_wake()
        {
            return Err(Error::CallInFlight);
        }
        if !sandbox.config.executions.supported.load(Ordering::Relaxed)
            || !sandbox
                .config
                .executions
                .command_only
                .load(Ordering::Relaxed)
        {
            return Err(Error::Wait(io::Error::new(
                io::ErrorKind::Unsupported,
                "this kernel did not acknowledge command-only service protocol version 11",
            )));
        }
        Ok(Self(Arc::new(Coordinator {
            lifecycle: Mutex::new(()),
            executions: sandbox.config.executions.clone(),
            sandbox: Mutex::new(sandbox),
            state: Arc::default(),
        })))
    }

    /// Capture every command and the shared guest VM without driving it.
    ///
    /// Children may be parked or have driving handles. Original handles, pipes,
    /// sockets and pending host calls are unchanged. Restored copies start parked;
    /// unfinished calls there are interrupted when driven. Completed data replies
    /// are retained, but replies tied to reset sockets are not.
    /// Host-buffered stdout/stderr is excluded: restored output buffers start
    /// empty. Pending stdin, stream configuration, closure state and cumulative
    /// loss counters are preserved. Original readers keep their buffered output.
    /// A kernel-only checkpoint moves pending stdin into its preallocated guest
    /// queue and retained replies into the waiting threads' usual reply buffers,
    /// without scheduling commands, polling host futures or freeing stdin capacity.
    /// It uses one guest call when the batch fits, bounded batches otherwise,
    /// and no guest call when no input, EOF or retained replies need committing.
    /// Waits until concurrent VM entries, child polls and handle/pipe operations
    /// permit a consistent capture, without driving command futures.
    pub async fn snapshot(&self) -> Result<CommandSnapshot> {
        Coordinator::retry(&Arc::downgrade(&self.0), |_, attempt| {
            let _transition = self.0.transition(attempt)?;
            self.0.failure()?;
            let (result, files) = {
                let mut sandbox = self.0.try_sandbox(attempt)?;
                let inbox = sandbox.config.async_inbox.clone();
                let result = self.0.executions.snapshot(&inbox, &mut sandbox, attempt);
                (result, sandbox.snapshot_files.clone())
            };
            // Only checkpoint progress can change stream or guest readiness.
            if !matches!(&result, Err(Error::Wait(error))
                if error.kind() == io::ErrorKind::WouldBlock)
            {
                for execution in self.0.executions.list() {
                    execution.pipes[0].notify();
                    execution.wake.notify();
                }
            }
            let (executions, guest) = result?;
            Ok(CommandSnapshot {
                guest,
                executions,
                files,
            })
        })
        .await
    }

    /// [`snapshot`](Self::snapshot), then [`crate::save_command_snapshot`] to
    /// `dir`. Returns the same snapshot for use in this process.
    ///
    /// Disk I/O is synchronous, like the app snapshot helpers, and runs after
    /// releasing the capture locks.
    pub async fn snapshot_to(&self, dir: impl AsRef<Path>) -> Result<CommandSnapshot> {
        let snapshot = self.snapshot().await?;
        crate::save_command_snapshot(&snapshot, dir)?;
        Ok(snapshot)
    }

    /// Replace the guest and command state with a snapshot. All commands restore
    /// parked; use their saved execution IDs to reacquire handles.
    ///
    /// All unfinished children must be parked or dropped first. Completed handles
    /// retain their status and buffered output independently of the restored state.
    /// Previously parked pipe handles remain invalid.
    /// Waits for in-flight operations before replacing the current state.
    pub async fn restore(&self, snapshot: &CommandSnapshot) -> Result<()> {
        Coordinator::retry(&Arc::downgrade(&self.0), |_, attempt| {
            let _transition = self.0.transition(attempt)?;
            let inbox = self.0.try_sandbox(attempt)?.config.async_inbox.clone();
            attempt.watch(&self.0.state.activity);
            self.0.executions.prepare_restore()?;
            let mut sandbox = self.0.try_sandbox(attempt)?;
            self.0
                .executions
                .restore(&snapshot.executions, &inbox, sandbox.config.net.as_ref());
            let previous_files =
                std::mem::replace(&mut sandbox.snapshot_files, snapshot.files.clone());
            let result = sandbox.restore(snapshot.guest.clone());
            if result.is_err() {
                // A failed restore may still leave old guest mappings alive.
                sandbox.snapshot_files.extend(previous_files);
            }
            self.0.executions.negotiate(&inbox);
            *self.0.state.failure.lock().unwrap() = result.as_ref().err().map(ToString::to_string);
            result
        })
        .await
    }

    /// Load a snapshot saved by [`snapshot_to`](Self::snapshot_to) or
    /// [`crate::save_command_snapshot`] and [`restore`](Self::restore) it.
    /// Disk I/O is synchronous; unfinished children must be parked or dropped.
    pub async fn restore_from(&self, dir: impl AsRef<Path>) -> Result<()> {
        let snapshot = crate::load_command_snapshot(dir)?;
        self.restore(&snapshot).await
    }

    /// Observe all retained commands in execution-ID order without driving them.
    ///
    /// Includes unfinished commands with driving handles and parked commands.
    /// Commands already completed are excluded. This listing eagerly copies
    /// metadata and keeps fixed membership; collect again to observe new changes.
    /// Each entry can reacquire its child through [`ChildInfo::restore`].
    /// Observations are not an atomic snapshot of concurrent lifecycle changes.
    pub fn children(&self) -> Children {
        Children {
            entries: self
                .0
                .executions
                .list()
                .into_iter()
                .map(|execution| ChildInfo::new(&self.0, &execution))
                .collect(),
        }
    }

    /// Build a command using an absolute guest executable path.
    pub fn command(&self, program: impl Into<String>) -> Command {
        Command {
            sandbox: Arc::downgrade(&self.0),
            name: None,
            program: program.into(),
            args: Vec::new(),
            env: BTreeMap::new(),
            clear_env: false,
            cwd: None,
            stdio: [Stdio::Null; 3],
        }
    }
}

/// Configuration for an executable, not an interpreter request or shell string.
/// Holds a weak sandbox reference; spawning fails if the sandbox has been dropped.
pub struct Command {
    sandbox: Weak<Coordinator>,
    name: Option<String>,
    program: String,
    args: Vec<String>,
    env: BTreeMap<String, Option<String>>,
    clear_env: bool,
    cwd: Option<String>,
    stdio: [Stdio; 3],
}

/// A command's standard stream configuration.
#[derive(Clone, Copy, Debug, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
pub enum Stdio {
    /// Connect to `/dev/null` (the default).
    Null,
    /// Expose a bounded, passive host pipe. Poll the child's wait concurrently.
    Piped,
    /// Retain up to this many unread output bytes, discarding incoming overflow.
    /// Does not backpressure the guest. Only valid for stdout/stderr.
    Head(usize),
    /// Retain the newest unread output bytes, evicting older bytes on overflow.
    /// Does not backpressure the guest. Only valid for stdout/stderr.
    Tail(usize),
    /// Retain all unread output without backpressure. Only valid for stdout/stderr.
    ///
    /// > **Warning:** Untrusted guests can exhaust host memory. Use bounded
    /// > modes unless an independent host memory budget is enforced.
    Unbounded,
}

impl Stdio {
    /// Connect to `/dev/null`.
    pub fn null() -> Self {
        Self::Null
    }
    /// Create a host pipe.
    pub fn piped() -> Self {
        Self::Piped
    }

    /// Retain up to `capacity` unread bytes, dropping incoming overflow.
    ///
    /// Reads free space for later writes. Without concurrent reads, retains the
    /// first `capacity` output bytes. Zero capacity discards all output.
    /// Only valid for stdout/stderr; writes never wait for buffer space.
    pub fn head(capacity: usize) -> Self {
        Self::Head(capacity)
    }

    /// Retain up to `capacity` unread bytes, dropping the oldest on overflow.
    ///
    /// Reads free space for later writes. Without concurrent reads, retains the
    /// last `capacity` output bytes. Zero capacity discards all output.
    /// Only valid for stdout/stderr; writes never wait for buffer space.
    pub fn tail(capacity: usize) -> Self {
        Self::Tail(capacity)
    }

    /// Retain all unread output in a growing buffer without backpressure.
    ///
    /// Only valid for stdout/stderr. The child can be awaited before draining.
    ///
    /// # Security
    ///
    /// > **Warning:** A guest can exhaust host memory by producing unlimited
    /// > output. Prefer [`Self::head`] or [`Self::tail`] for untrusted workloads
    /// > unless an independent host memory budget is enforced.
    pub fn unbounded() -> Self {
        Self::Unbounded
    }
}

impl Command {
    /// Assign a sandbox-local name, retained across parking and snapshots.
    ///
    /// Names are case-sensitive and must be nonempty and contain no NUL.
    /// Spawn rejects duplicates with `AlreadyExists`. Completion or successful
    /// termination releases the name, even while the old child handle still exists.
    /// This host-side label does not change the guest executable or arguments.
    pub fn name(&mut self, name: impl Into<String>) -> &mut Self {
        self.name = Some(name.into());
        self
    }

    /// Append one argument without shell parsing.
    pub fn arg(&mut self, value: impl Into<String>) -> &mut Self {
        self.args.push(value.into());
        self
    }
    /// Append arguments without shell parsing.
    pub fn args(&mut self, values: impl IntoIterator<Item = impl Into<String>>) -> &mut Self {
        self.args.extend(values.into_iter().map(Into::into));
        self
    }
    /// Set an environment variable for this command only.
    pub fn env(&mut self, key: impl Into<String>, value: impl Into<String>) -> &mut Self {
        self.env.insert(key.into(), Some(value.into()));
        self
    }
    /// Remove an inherited environment variable.
    pub fn env_remove(&mut self, key: impl Into<String>) -> &mut Self {
        self.env.insert(key.into(), None);
        self
    }
    /// Do not inherit the sandbox environment.
    pub fn env_clear(&mut self) -> &mut Self {
        self.clear_env = true;
        self
    }
    /// Set the guest working directory.
    pub fn current_dir(&mut self, path: impl Into<String>) -> &mut Self {
        self.cwd = Some(path.into());
        self
    }
    /// Configure stdin. Only [`Stdio::null`] and [`Stdio::piped`] are supported.
    /// Other modes are rejected by [`Self::spawn`].
    /// Piped stdin has a shared 64 KiB budget across host staging and guest
    /// buffering. Only guest reads release capacity, including after snapshots.
    pub fn stdin(&mut self, stdio: Stdio) -> &mut Self {
        self.stdio[0] = stdio;
        self
    }
    /// Configure stdout.
    pub fn stdout(&mut self, stdio: Stdio) -> &mut Self {
        self.stdio[1] = stdio;
        self
    }
    /// Configure stderr.
    pub fn stderr(&mut self, stdio: Stdio) -> &mut Self {
        self.stdio[2] = stdio;
        self
    }

    /// Launch without polling embedder host futures.
    ///
    /// Requires an absolute executable path; there is no PATH search. Accepted
    /// commands remain owned by the sandbox while parked. Dropping a child kills it.
    /// Waits for lifecycle and VM access. Cancelling while waiting launches nothing.
    pub async fn spawn(&mut self) -> Result<Child> {
        self.spawn_with_stdio(self.stdio).await
    }

    /// Launch with per-call stream defaults without mutating this reusable builder.
    async fn spawn_with_stdio(&self, stdio: [Stdio; 3]) -> Result<Child> {
        let source = self.sandbox.clone();
        Coordinator::retry(&source, |coordinator, attempt| {
            self.spawn_once(coordinator, attempt, stdio)
        })
        .await
    }

    fn spawn_once(
        &self,
        coordinator: &Arc<Coordinator>,
        attempt: &mut Attempt<'_>,
        stdio: [Stdio; 3],
    ) -> Result<Child> {
        let _transition = coordinator.transition(attempt)?;
        coordinator.failure()?;
        if !matches!(stdio[0], Stdio::Null | Stdio::Piped) {
            return Err(Error::Wait(io::Error::new(
                io::ErrorKind::InvalidInput,
                "head, tail and unbounded pipes are only supported for stdout/stderr",
            )));
        }
        let mut sandbox = coordinator.try_sandbox(attempt)?;
        let mut env = BTreeMap::new();
        if !self.clear_env {
            for entry in sandbox
                .config
                .env_str
                .lock()
                .unwrap()
                .split('\0')
                .filter(|s| !s.is_empty())
            {
                if let Some((key, value)) = entry.split_once('=') {
                    env.insert(key.to_owned(), value.to_owned());
                }
            }
        }
        for (key, value) in &self.env {
            if key.is_empty() || key.contains(['=', '\0']) {
                return Err(Error::Wait(io::Error::new(
                    io::ErrorKind::InvalidInput,
                    "invalid environment key",
                )));
            }
            match value {
                Some(value) => {
                    env.insert(key.clone(), value.clone());
                }
                None => {
                    env.remove(key);
                }
            }
        }
        if !self.program.starts_with('/') {
            return Err(Error::Wait(io::Error::new(
                io::ErrorKind::InvalidInput,
                "an absolute guest executable path is required",
            )));
        }
        if self.cwd.as_ref().is_some_and(String::is_empty) {
            return Err(Error::Wait(io::Error::new(
                io::ErrorKind::InvalidInput,
                "the guest working directory cannot be empty",
            )));
        }
        // Validate the control payload before allocating an execution; fill its ID later.
        let mut fields = vec![
            "8".to_owned(),
            "0".to_owned(),
            self.args.len().to_string(),
            env.len().to_string(),
            stdio
                .iter()
                .enumerate()
                .fold(0u8, |bits, (i, mode)| {
                    bits | (u8::from(*mode != Stdio::Null) << i)
                })
                .to_string(),
            self.cwd.clone().unwrap_or_default(),
            self.program.clone(),
        ];
        fields.extend(self.args.iter().cloned());
        fields.extend(env.iter().map(|(key, value)| format!("{key}={value}")));
        if fields.iter().any(|field| field.contains('\0')) {
            return Err(Error::Wait(io::Error::new(
                io::ErrorKind::InvalidInput,
                "command fields cannot contain NUL",
            )));
        }
        let size = fields.iter().map(|s| s.len() + 1).sum::<usize>() + 20;
        if size > crate::CALL_PAYLOAD_MAX {
            return Err(Error::CallTooLarge { bytes: size });
        }
        // Host resources must exist before guest entry can issue callbacks for this ID.
        let (id, execution) = coordinator.executions.create(
            &sandbox.config.async_inbox,
            sandbox.config.net.as_ref(),
            stdio.map(|mode| mode != Stdio::Null),
            CommandMetadata {
                name: self.name.clone(),
                program: self.program.clone(),
                args: self.args.clone(),
                cwd: self.cwd.clone(),
                env,
                stdio,
            },
        )?;
        fields[1] = id.to_string();
        let request = fields.join("\0") + "\0";
        coordinator.executions.before_entry(id);
        let AppSandbox {
            config,
            sandbox: vm,
            ..
        } = &mut *sandbox;
        let result = config.enter(vm, "CommandSpawn", (request, config.env_version()));
        let result = coordinator.entered(result);
        drop(sandbox);
        coordinator.executions.wake_all();
        let child = Child::new(coordinator.clone(), execution, 1);
        result?;
        child.try_wait()?;
        Ok(child)
    }

    /// Capture stdout and stderr while waiting, closing stdin.
    ///
    /// Null outputs become piped for this call only; the builder is unchanged.
    /// Other output modes are preserved. Collection
    /// drains concurrently and is unbounded, even for head/tail pipes. To retain
    /// only a bounded head/tail, spawn, wait without draining, then read the pipes
    /// while keeping the child alive.
    pub async fn output(&mut self) -> Result<Output> {
        let mut stdio = self.stdio;
        for mode in &mut stdio[1..] {
            if *mode == Stdio::Null {
                *mode = Stdio::Piped;
            }
        }
        self.spawn_with_stdio(stdio).await?.wait_with_output().await
    }

    /// Launch and wait for root exit and command cleanup.
    pub async fn status(&mut self) -> Result<ExitStatus> {
        self.spawn().await?.wait().await
    }
}

impl Coordinator {
    /// Retry an operation on lock-availability wakes, without retaining the sandbox while pending.
    ///
    /// An action returning `WouldBlock` must register through [`Attempt`]; other
    /// results complete the future. Dropping a pending retry stops further attempts.
    async fn retry<T>(
        source: &Weak<Self>,
        mut action: impl FnMut(&Arc<Self>, &mut Attempt<'_>) -> Result<T>,
    ) -> Result<T> {
        let mut subscription = None;
        poll_fn(|cx| {
            subscription.take();
            // Retain the sandbox for this attempt only, never while awaiting a wake.
            let Some(coordinator) = source.upgrade() else {
                return Poll::Ready(Err(Error::Wait(io::Error::new(
                    io::ErrorKind::NotFound,
                    "command sandbox has been dropped",
                ))));
            };
            let result = action(
                &coordinator,
                &mut Attempt {
                    waker: cx.waker(),
                    subscription: &mut subscription,
                },
            );
            match result {
                Err(Error::Wait(error)) if error.kind() == io::ErrorKind::WouldBlock => {
                    Poll::Pending
                }
                result => Poll::Ready(result),
            }
        })
        .await
    }

    /// Reacquire a parked execution with fresh handle generations, without driving it.
    ///
    /// Waits via `WouldBlock` for deferred kills or active polls and rejects an
    /// existing driving handle. Finishes deferred parking before issuing the new handle.
    fn restore_child(
        self: &Arc<Self>,
        id: ExecutionId,
        completed: &Arc<AtomicBool>,
        attempt: &mut Attempt<'_>,
    ) -> Result<Child> {
        let _transition = self.transition(attempt)?;
        self.failure()?;
        let execution = self
            .executions
            .get(id.0)
            .filter(|execution| Arc::ptr_eq(&execution.done, completed))
            .ok_or_else(|| {
                Error::Wait(io::Error::new(
                    io::ErrorKind::NotFound,
                    "command execution is no longer present",
                ))
            })?;
        attempt.watch(&self.state.activity);
        if execution.kill_requested.load(Ordering::Relaxed) {
            return Err(Error::Wait(io::Error::new(
                io::ErrorKind::WouldBlock,
                "a dropped command is awaiting termination",
            )));
        }
        attempt.watch(&execution.calls.available);
        let mut calls = match execution.calls.try_lock() {
            Ok(calls) => calls,
            Err(TryLockError::WouldBlock) => {
                return Err(Error::Wait(io::Error::new(
                    io::ErrorKind::WouldBlock,
                    "command is still being driven",
                )));
            }
            Err(TryLockError::Poisoned(error)) => panic!("{error}"),
        };
        attempt.acquired();
        {
            let state = execution.driving.lock().unwrap();
            if !state.parked.load(Ordering::Relaxed) {
                return Err(Error::Wait(io::Error::new(
                    io::ErrorKind::AlreadyExists,
                    "command already has a child handle",
                )));
            }
        }
        // Finish deferred parking before handing out a fresh generation of handles.
        execution.park(&mut calls);
        let generation = {
            let mut state = execution.driving.lock().unwrap();
            state.generation = state.generation.checked_add(1).ok_or_else(|| {
                Error::Wait(io::Error::other("command handle generations exhausted"))
            })?;
            state.parked.store(false, Ordering::Relaxed);
            state.generation
        };
        drop(calls);
        Ok(Child::new(self.clone(), execution, generation))
    }

    /// Try VM access after subscribing to availability, returning `WouldBlock` on contention.
    fn try_sandbox(&self, attempt: &mut Attempt<'_>) -> Result<NotifyingGuard<'_, AppSandbox>> {
        attempt.watch(&self.state.vm);
        match self.sandbox.try_lock() {
            Ok(guard) => {
                attempt.acquired();
                Ok(NotifyingGuard {
                    guard: Some(guard),
                    wake: &self.state.vm,
                })
            }
            Err(TryLockError::WouldBlock) => Err(Error::Wait(io::Error::new(
                io::ErrorKind::WouldBlock,
                "a VM entry is still in progress",
            ))),
            Err(TryLockError::Poisoned(error)) => panic!("{error}"),
        }
    }

    /// Attempt deferred cleanup, then acquire the lifecycle gate or register to retry.
    fn transition(&self, attempt: &mut Attempt<'_>) -> Result<CleanupGuard<'_>> {
        self.finish_pending_kills();
        attempt.watch(&self.state.lifecycle);
        match self.lifecycle.try_lock() {
            Ok(guard) => {
                attempt.acquired();
                Ok(CleanupGuard {
                    coordinator: self,
                    lifecycle: Some(guard),
                    activity: false,
                })
            }
            Err(TryLockError::WouldBlock) => Err(Error::Wait(io::Error::new(
                io::ErrorKind::WouldBlock,
                "another command lifecycle transition is in progress",
            ))),
            Err(TryLockError::Poisoned(error)) => panic!("{error}"),
        }
    }

    /// Terminate a tree in at most one guest entry without polling its host futures.
    ///
    /// The caller holds lifecycle and VM access. Verifies whole-tree completion
    /// and root status, closing stdin while preserving already-buffered output.
    fn kill_execution(&self, execution: &Execution, sandbox: &mut AppSandbox) -> Result<()> {
        self.failure()?;
        if !execution.done.load(Ordering::Relaxed) {
            self.executions.before_entry(execution.id);
            let AppSandbox {
                config,
                sandbox: vm,
                ..
            } = sandbox;
            self.entered(config.enter(
                vm,
                "CommandKill",
                (execution.id.to_string(), config.env_version()),
            ))?;
        }
        if !execution.done.load(Ordering::Relaxed) {
            return Err(Error::Wait(io::Error::other(
                "whole-tree termination did not complete in one VM entry",
            )));
        }
        execution.pipes[0].close();
        execution.pipes[1].eof();
        execution.pipes[2].eof();
        execution.check()?;
        if execution.process.lock().unwrap().status.is_none() {
            return Err(Error::Wait(io::Error::other(
                "execution ended without a root status",
            )));
        }
        Ok(())
    }

    /// Drain drop-requested kills while lifecycle and VM access are immediately available.
    ///
    /// Never waits on contended locks: their owners retry cleanup when releasing them.
    /// Failures are logged and retained on the affected execution.
    fn finish_pending_kills(&self) {
        loop {
            let pending: Vec<_> = self
                .executions
                .list()
                .into_iter()
                .filter(|execution| execution.kill_requested.load(Ordering::Relaxed))
                .collect();
            if pending.is_empty() {
                return;
            }
            // Drop may run inside a callback whose caller already holds these locks.
            let lifecycle = match self.lifecycle.try_lock() {
                Ok(guard) => NotifyingGuard {
                    guard: Some(guard),
                    wake: &self.state.lifecycle,
                },
                Err(TryLockError::WouldBlock) => return,
                Err(TryLockError::Poisoned(error)) => {
                    tracing::error!("cannot terminate dropped commands: lifecycle lock poisoned");
                    NotifyingGuard {
                        guard: Some(error.into_inner()),
                        wake: &self.state.lifecycle,
                    }
                }
            };
            for execution in pending {
                let mut sandbox = match self.sandbox.try_lock() {
                    Ok(sandbox) => NotifyingGuard {
                        guard: Some(sandbox),
                        wake: &self.state.vm,
                    },
                    Err(TryLockError::WouldBlock) => return,
                    Err(TryLockError::Poisoned(error)) => {
                        tracing::error!("cannot terminate dropped command: VM lock poisoned");
                        execution.kill_requested.store(false, Ordering::Relaxed);
                        *execution.failure.lock().unwrap() = Some(error.to_string());
                        continue;
                    }
                };
                if !execution.kill_requested.swap(false, Ordering::Relaxed) {
                    continue;
                }
                let result = self.kill_execution(&execution, &mut sandbox);
                drop(sandbox);
                if let Err(error) = result {
                    tracing::error!(execution_id = execution.id, %error, "failed to terminate dropped command");
                    *execution.failure.lock().unwrap() = Some(error.to_string());
                }
                self.executions.wake_all();
                self.state.activity.notify();
            }
            // Recheck after releasing the gate: a callback may have dropped another child.
            drop(lifecycle);
        }
    }

    /// Validate a control-entry yield, latching supervisor failures or detaching completed trees.
    fn entered(&self, result: Result<Yield>) -> Result<()> {
        let result = match result {
            Ok(Yield::Exited { status }) => Err(Error::Wait(io::Error::other(format!(
                "command supervisor exited with {status}"
            )))),
            Ok(Yield::CallFailed { status }) => Err(Error::Wait(io::Error::other(format!(
                "command supervisor rejected control request: {status}"
            )))),
            Ok(_) => Ok(()),
            Err(error) => Err(error),
        };
        if let Err(error) = &result {
            *self.state.failure.lock().unwrap() = Some(error.to_string());
        } else {
            self.executions.complete_entry();
        }
        result
    }

    /// Check whether an earlier shared-VM operation latched a supervisor failure.
    fn failure(&self) -> Result<()> {
        self.state.check()
    }

    /// Drive one tree and finish cancellation or parking triggered during its host poll.
    ///
    /// Serializes access to that execution's call engine, not other trees' engines.
    /// Readiness reports driving progress or failure; callers observe exit status separately.
    fn poll(
        &self,
        execution: &Arc<Execution>,
        generation: u64,
        cx: &mut Context<'_>,
        subscription: &mut Option<Subscription>,
    ) -> Poll<Result<()>> {
        let _cleanup = CleanupGuard {
            coordinator: self,
            lifecycle: None,
            activity: true,
        };
        if let Err(error) = execution.check_driver(generation) {
            return Poll::Ready(Err(error));
        }
        if let Err(error) = self.failure() {
            return Poll::Ready(Err(error));
        }
        if let Err(error) = execution.check() {
            return Poll::Ready(Err(error));
        }
        let mut attempt = Attempt {
            waker: cx.waker(),
            subscription,
        };
        attempt.watch(&execution.calls.available);
        let mut calls = match execution.calls.try_lock() {
            Ok(calls) => calls,
            Err(TryLockError::WouldBlock) => return Poll::Pending,
            Err(TryLockError::Poisoned(error)) => panic!("{error}"),
        };
        attempt.acquired();
        let result = self.poll_locked(execution, generation, cx, &mut calls, subscription);
        if execution.done.load(std::sync::atomic::Ordering::Relaxed)
            || self.state.failure.lock().unwrap().is_some()
        {
            calls.clear();
        }
        // Polling a host future can park or drop its child while we own the call engine.
        let mut state = execution.driving.lock().unwrap();
        if state.parked.load(Ordering::Relaxed) {
            drop(state);
            execution.park(&mut calls);
            state = execution.driving.lock().unwrap();
        }
        drop(state);
        drop(calls);
        if result.is_ready() {
            self.executions.wake_all();
        }
        result
    }

    /// Poll owned host work and enter the guest once if replies or a timer are ready.
    ///
    /// The caller holds this execution's call engine. Embedder futures run before
    /// acquiring the VM lock; prepared replies survive VM contention for a later poll.
    fn poll_locked(
        &self,
        execution: &Arc<Execution>,
        generation: u64,
        cx: &mut Context<'_>,
        calls: &mut async_calls::PendingCalls,
        subscription: &mut Option<Subscription>,
    ) -> Poll<Result<()>> {
        if execution.done.load(Ordering::Relaxed) {
            calls.clear();
            return Poll::Pending;
        }
        let (resuming, checkpoint_ready) = {
            let state = execution.driving.lock().unwrap();
            (state.resume.is_some(), state.checkpoint_ready)
        };
        let polled = if resuming {
            Poll::Ready(Ok(async_calls::Wake::Calls))
        } else {
            calls.set_timer(*execution.deadline.lock().unwrap());
            // Poll embedder futures without the VM lock.
            execution.wake.with_context(|cx| calls.poll_batch(cx))
        };
        if let Err(error) = execution.check_driver(generation) {
            return Poll::Ready(Err(error));
        }
        if execution.done.load(std::sync::atomic::Ordering::Relaxed) {
            calls.clear();
            return Poll::Pending;
        }
        let wake = match polled {
            // Checkpointed replies can unblock guest threads without a new host completion.
            Poll::Pending if checkpoint_ready => async_calls::Wake::Timer,
            Poll::Pending => return Poll::Pending,
            Poll::Ready(Err(error)) => {
                *execution.failure.lock().unwrap() = Some(error.to_string());
                calls.clear();
                execution.wake.notify();
                return Poll::Ready(Err(Error::Wait(error)));
            }
            Poll::Ready(Ok(wake)) => wake,
        };
        let mut attempt = Attempt {
            waker: cx.waker(),
            subscription,
        };
        let mut sandbox = match self.try_sandbox(&mut attempt) {
            Ok(sandbox) => sandbox,
            Err(Error::Wait(error)) if error.kind() == io::ErrorKind::WouldBlock => {
                // Prepared call batches stay in the engine until delivered.
                if wake == async_calls::Wake::Timer {
                    calls.set_timer(Some(std::time::Instant::now()));
                }
                return Poll::Pending;
            }
            Err(error) => return Poll::Ready(Err(error)),
        };
        // A concurrent kill may have completed while host futures were polled.
        if execution.done.load(Ordering::Relaxed) {
            return Poll::Pending;
        }
        self.executions.before_entry(execution.id);
        let AppSandbox {
            config,
            sandbox: vm,
            ..
        } = &mut *sandbox;
        let result = if wake == async_calls::Wake::Calls {
            let batch = if resuming {
                execution.driving.lock().unwrap().resume.take().unwrap()
            } else {
                calls.take_batch()
            };
            config.enter(vm, "step_async", (batch,))
        } else {
            config.enter(vm, "step", ())
        };
        let result = self.entered(result);
        if result.is_ok() {
            execution.driving.lock().unwrap().checkpoint_ready = false;
        }
        if result.is_ok() && wake == async_calls::Wake::Calls {
            calls.delivered();
        }
        drop(sandbox);
        cx.waker().wake_by_ref();
        Poll::Ready(result)
    }
}

/// The root process's exit status (not the lifetime of its descendants).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct ExitStatus(i32);
impl ExitStatus {
    /// Whether the process exited with code zero.
    pub fn success(self) -> bool {
        self.code() == Some(0)
    }
    /// Exit code, or `None` when terminated by a signal.
    pub fn code(self) -> Option<i32> {
        (self.0 & 0x7f == 0).then_some((self.0 >> 8) & 0xff)
    }
    /// Terminating guest signal, if any.
    pub fn signal(self) -> Option<i32> {
        (self.0 & 0x7f != 0).then_some(self.0 & 0x7f)
    }
}

/// Captured output and root exit status.
#[derive(Debug)]
pub struct Output {
    /// Root exit status.
    pub status: ExitStatus,
    /// Captured stdout, including descendants.
    pub stdout: Vec<u8>,
    /// Captured stderr, including descendants.
    pub stderr: Vec<u8>,
    /// Bytes discarded by stdout's head/tail policy, saturating at `u64::MAX`.
    /// Includes drops before collection began, even if stdout was taken.
    pub stdout_dropped: u64,
    /// Bytes discarded by stderr's head/tail policy, saturating at `u64::MAX`.
    /// Includes drops before collection began, even if stderr was taken.
    pub stderr_dropped: u64,
}

/// A root process and handles driving its entire guest process tree.
///
/// Dropping a borrowed wait future is safe. Dropping this handle terminates its
/// tree and invalidates taken pipes. Use [`park`](Self::park) to consume the handle
/// without killing the tree, then look it up with [`Children::by_id`]
/// and restore using [`ChildInfo::restore`].
/// Drop normally terminates synchronously without polling host futures. If a VM
/// entry or lifecycle operation is in progress, termination is deferred until it
/// releases its locks. Drop failures are logged and retained as execution errors;
/// use [`kill`](Self::kill) to receive errors directly.
/// Root exit automatically kills any remaining descendants. Completion removes
/// the command from sandbox lookup and future snapshots and releases its name;
/// this handle retains the exit status and buffered output.
/// This handle and its pipes do not keep the sandbox alive. When its last owner
/// is dropped, unfinished commands report SIGKILL (9) without a guest VM entry;
/// completed commands retain their status. Buffered output can be drained to EOF.
/// A synchronous operation already in progress may finish before teardown.
/// Waiting does not drain output. For [`Stdio::piped`], drain concurrently or use
/// [`wait_with_output`](Self::wait_with_output). Head, tail and unbounded pipes
/// can be drained after waiting, while keeping this child alive.
pub struct Child {
    id: u64,
    generation: u64,
    coordinator: Weak<Coordinator>,
    execution: Arc<Execution>,
    /// Piped stdin, when requested. Drop it to send EOF.
    pub stdin: Option<ChildStdin>,
    /// Piped stdout, when requested.
    pub stdout: Option<ChildStdout>,
    /// Piped stderr, when requested.
    pub stderr: Option<ChildStderr>,
}

impl Child {
    fn new(coordinator: Arc<Coordinator>, execution: Arc<Execution>, generation: u64) -> Self {
        let state = coordinator.state.clone();
        let coordinator = Arc::downgrade(&coordinator);
        let streams = execution.driving.lock().unwrap().streams;
        let pipe = |stream| ChildPipe {
            subscription: execution.wake.subscribe(),
            state: state.clone(),
            execution: execution.clone(),
            generation,
            stream,
        };
        Self {
            id: execution.id,
            generation,
            stdin: streams[0].then(|| ChildStdin(pipe(0))),
            stdout: streams[1].then(|| ChildStdout(pipe(1))),
            stderr: streams[2].then(|| ChildStderr(pipe(2))),
            coordinator,
            execution,
        }
    }

    /// Identity used to reacquire this command after parking its handle.
    pub fn execution_id(&self) -> ExecutionId {
        ExecutionId(self.id)
    }

    /// Optional sandbox-local name assigned at launch.
    pub fn name(&self) -> Option<&str> {
        self.execution.command.name.as_deref()
    }

    /// Consume this handle without killing the tree, returning its execution ID.
    ///
    /// Cancels pending host work and releases host sockets and timers without VM
    /// entry. Taken pipes become invalid; logical streams and buffered data remain
    /// available to a restored child.
    /// A completed child is already removed and cannot be restored using this ID.
    pub fn park(self) -> ExecutionId {
        self.release(false);
        self.execution_id()
    }

    /// Stop the root, all descendants, and their workers.
    ///
    /// Uses one VM entry, without polling host futures or draining output.
    /// Unforwarded output is discarded; bytes already in host pipe buffers
    /// remain readable, followed by EOF. Taken stdin handles are closed too.
    /// After success, `wait()` is immediately ready with the root's status.
    /// The command is removed from sandbox lookup and future snapshots, freeing
    /// its name. This handle and its pipes retain status and buffered output.
    /// Like other VM entries, this cannot preempt CPU-bound guest code.
    /// Waits for lifecycle and VM access. Cancelling while waiting does not request
    /// termination. Once admitted, the VM entry and cleanup run synchronously.
    pub async fn kill(&mut self) -> Result<()> {
        let result = Coordinator::retry(&self.coordinator, |coordinator, attempt| {
            let _transition = coordinator.transition(attempt)?;
            self.execution.check_driver(self.generation)?;
            let result = {
                let mut sandbox = coordinator.try_sandbox(attempt)?;
                coordinator.kill_execution(&self.execution, &mut sandbox)
            };
            coordinator.executions.wake_all();
            result
        })
        .await;
        if self.coordinator.upgrade().is_none() {
            Ok(())
        } else {
            result
        }
    }
    /// Guest root PID once the executable has started.
    pub fn id(&self) -> Option<u32> {
        self.execution.process.lock().unwrap().pid
    }

    /// Host address of this execution's TCP listener on the guest's `port`.
    ///
    /// With [`crate::SandboxBuilder::redirect_listeners`], this is the redirected
    /// address and host-selected port. Different commands can use the same guest
    /// port and receive distinct host addresses. Returns `None` until the command
    /// listens or after its listener closes. This does not drive guest work;
    /// after restoring a parked command, poll its wait to rebuild listeners and
    /// then query their new addresses.
    pub fn listen_addr(&self, port: u16) -> Option<std::net::SocketAddr> {
        self.execution.net.listen_addr(port)
    }

    /// Observe command completion without driving guest work.
    ///
    /// Returns the root's status only after descendant and worker cleanup,
    /// matching [`wait`](Self::wait).
    pub fn try_wait(&self) -> Result<Option<ExitStatus>> {
        let Some(coordinator) = self.coordinator.upgrade() else {
            return Ok(Some(self.terminated_status()));
        };
        let _notify = NotifyOnDrop(&coordinator.state.activity);
        self.execution.check_driver(self.generation)?;
        coordinator.failure()?;
        self.execution.check()?;
        if !self
            .execution
            .done
            .load(std::sync::atomic::Ordering::Relaxed)
        {
            return Ok(None);
        }
        self.execution
            .process
            .lock()
            .unwrap()
            .status
            .map(|status| Some(ExitStatus(status)))
            .ok_or_else(|| Error::Wait(io::Error::other("execution ended without a root status")))
    }

    fn terminated_status(&self) -> ExitStatus {
        if self.execution.done.load(Ordering::Relaxed)
            && let Some(status) = self.execution.process.lock().unwrap().status
        {
            return ExitStatus(status);
        }
        ExitStatus(9)
    }

    /// Wait for root exit and command cleanup, returning the root's status.
    ///
    /// Root exit automatically kills remaining descendants, including reparented
    /// ones. Output already written is forwarded before cleanup completes.
    /// Cancellation is safe. Descendant exit codes are not aggregated.
    /// Polling this future drives guest execution and host futures. Pipes are
    /// passive buffers and make no execution progress on their own.
    /// Piped output must be drained concurrently or via
    /// [`wait_with_output`](Self::wait_with_output).
    pub async fn wait(&mut self) -> Result<ExitStatus> {
        self.stdin.take();
        let subscription = self.execution.wake.subscribe();
        let mut blocked = None;
        poll_fn(|cx| {
            blocked.take();
            subscription.register(cx.waker());
            let Some(coordinator) = self.coordinator.upgrade() else {
                return Poll::Ready(Ok(self.terminated_status()));
            };
            if let Some(status) = self.try_wait()? {
                return Poll::Ready(Ok(status));
            }
            if let Poll::Ready(Err(error)) =
                coordinator.poll(&self.execution, self.generation, cx, &mut blocked)
            {
                return Poll::Ready(Err(error));
            }
            Poll::Pending
        })
        .await
    }
    /// Drain both pipes to EOF, wait for command cleanup, and collect the root status.
    ///
    /// Collected output is unbounded, like `std::process::Command::output`.
    /// Head/tail capacities bound unread pipe buffers, not this collector.
    pub async fn wait_with_output(mut self) -> Result<Output> {
        let stdout = self.stdout.take();
        let stderr = self.stderr.take();
        let capture = async |pipe: Option<ChildPipe>| -> Result<Vec<u8>> {
            let mut out = Vec::new();
            if let Some(mut pipe) = pipe {
                pipe.read_to_end(&mut out).await.map_err(Error::Wait)?;
            }
            Ok(out)
        };
        let (status, stdout, stderr) = futures::try_join!(
            self.wait(),
            capture(stdout.map(|p| p.0)),
            capture(stderr.map(|p| p.0)),
        )?;
        Ok(Output {
            status,
            stdout,
            stderr,
            stdout_dropped: self.execution.pipes[1].dropped_bytes(),
            stderr_dropped: self.execution.pipes[2].dropped_bytes(),
        })
    }
}

impl Child {
    fn release(&self, kill: bool) {
        let Some(coordinator) = self.coordinator.upgrade() else {
            return;
        };
        let _notify = NotifyOnDrop(&coordinator.state.activity);
        {
            let state = self.execution.driving.lock().unwrap();
            if state.generation != self.generation || state.parked.load(Ordering::Relaxed) {
                return;
            }
            if kill && !self.execution.done.load(Ordering::Relaxed) {
                self.execution.kill_requested.store(true, Ordering::Relaxed);
            }
            state.parked.store(true, Ordering::Relaxed);
        }
        // If a poll owns the call engine, it observes `parked` and finishes this cleanup.
        match self.execution.calls.try_lock() {
            Ok(mut calls) => self.execution.park(&mut calls),
            Err(TryLockError::WouldBlock) => {}
            Err(TryLockError::Poisoned(error)) => {
                tracing::error!("command driver panicked; cancelling its host work");
                *self.execution.failure.lock().unwrap() = Some("command driver panicked".into());
                self.execution.park(&mut error.into_inner());
            }
        }
        self.execution.wake.notify();
        if kill {
            coordinator.finish_pending_kills();
        }
    }
}

impl Drop for Child {
    fn drop(&mut self) {
        self.release(true);
    }
}

/// Generation-bound stream access shared by the public stdio wrappers.
///
/// Retains execution buffers and shutdown state, but not the coordinator or VM.
/// Parking invalidates this generation even if the same stream is later reacquired.
struct ChildPipe {
    subscription: Subscription,
    state: Arc<CoordinatorState>,
    execution: Arc<Execution>,
    generation: u64,
    stream: usize,
}

impl Drop for ChildPipe {
    /// Close this generation's stream, ignoring handles invalidated by parking or teardown.
    fn drop(&mut self) {
        let _notify = NotifyOnDrop(&self.state.activity);
        let mut state = self.execution.driving.lock().unwrap();
        if self.state.dropped.load(Ordering::Acquire) {
            return;
        }
        if state.parked.load(Ordering::Relaxed) || state.generation != self.generation {
            return;
        }
        state.streams[self.stream] = false;
        if self.stream == 0 {
            self.execution.pipes[0].set_eof();
        } else {
            self.execution.pipes[self.stream].set_closed();
        }
        drop(state);
        self.execution.pipes[self.stream].notify();
    }
}

impl ChildPipe {
    /// Validate handle ownership and run a buffer-only action under the driving gate.
    ///
    /// Passes a shutdown flag so surviving readers can drain buffered bytes.
    /// Callers notify after this returns: a user waker may destroy the sandbox.
    fn access<T>(
        &self,
        action: impl FnOnce(&execution::Pipe, bool) -> Poll<io::Result<T>>,
    ) -> Poll<io::Result<T>> {
        let _notify = NotifyOnDrop(&self.state.activity);
        let state = self.execution.driving.lock().unwrap();
        if self.state.dropped.load(Ordering::Acquire) {
            return action(&self.execution.pipes[self.stream], true);
        }
        if state.parked.load(Ordering::Relaxed) || state.generation != self.generation {
            return Poll::Ready(Err(io::Error::new(
                io::ErrorKind::BrokenPipe,
                "command pipe was invalidated by parking",
            )));
        }
        if let Err(error) = self.state.check().and_then(|_| self.execution.check()) {
            return Poll::Ready(Err(io::Error::other(error)));
        }
        action(&self.execution.pipes[self.stream], false)
    }
}

impl AsyncRead for ChildPipe {
    /// Read passive output, forwarding space-available wakes after releasing the driving gate.
    fn poll_read(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        out: &mut [u8],
    ) -> Poll<io::Result<usize>> {
        self.subscription.register(cx.waker());
        let result = self.access(|pipe, dropped| {
            if dropped {
                pipe.set_eof();
            }
            pipe.read_buffer(cx, out)
        });
        if matches!(result, Poll::Ready(Ok(count)) if count != 0) {
            self.execution.pipes[self.stream].notify();
        }
        result
    }
}

impl tokio::io::AsyncRead for ChildPipe {
    /// Adapt the passive read to Tokio, advancing only the newly filled part of its buffer.
    fn poll_read(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        out: &mut tokio::io::ReadBuf<'_>,
    ) -> Poll<io::Result<()>> {
        let count = std::task::ready!(AsyncRead::poll_read(self, cx, out.initialize_unfilled()))?;
        out.advance(count);
        Poll::Ready(Ok(()))
    }
}

/// A command's piped standard input; implements futures and Tokio `AsyncWrite`.
/// Writes only buffer input; poll [`Child::wait`] concurrently to consume it.
/// Does not keep the sandbox alive. After sandbox destruction, writes and
/// flushes return `BrokenPipe`; closing is successful.
pub struct ChildStdin(ChildPipe);
/// A command's piped standard output; implements futures and Tokio `AsyncRead`.
/// Reads only consume buffered output; poll [`Child::wait`] concurrently to produce it.
/// Does not keep the sandbox alive. After sandbox destruction, buffered bytes
/// remain readable, followed by EOF.
pub struct ChildStdout(ChildPipe);
/// A command's piped standard error; implements futures and Tokio `AsyncRead`.
/// Has the same sandbox lifetime and EOF behavior as [`ChildStdout`].
pub struct ChildStderr(ChildPipe);

impl ChildStdout {
    /// Total bytes discarded by the head/tail policy, saturating at `u64::MAX`.
    /// Reading does not reset the count. Returns zero for non-lossy modes.
    pub fn dropped_bytes(&self) -> u64 {
        self.0.execution.pipes[1].dropped_bytes()
    }
}

impl ChildStderr {
    /// Total bytes discarded by the head/tail policy, saturating at `u64::MAX`.
    /// Reading does not reset the count. Returns zero for non-lossy modes.
    pub fn dropped_bytes(&self) -> u64 {
        self.0.execution.pipes[2].dropped_bytes()
    }
}

impl AsyncRead for ChildStdout {
    fn poll_read(
        mut self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        out: &mut [u8],
    ) -> Poll<io::Result<usize>> {
        Pin::new(&mut self.0).poll_read(cx, out)
    }
}
impl AsyncRead for ChildStderr {
    fn poll_read(
        mut self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        out: &mut [u8],
    ) -> Poll<io::Result<usize>> {
        Pin::new(&mut self.0).poll_read(cx, out)
    }
}
impl tokio::io::AsyncRead for ChildStdout {
    fn poll_read(
        mut self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        out: &mut tokio::io::ReadBuf<'_>,
    ) -> Poll<io::Result<()>> {
        tokio::io::AsyncRead::poll_read(Pin::new(&mut self.0), cx, out)
    }
}
impl tokio::io::AsyncRead for ChildStderr {
    fn poll_read(
        mut self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        out: &mut tokio::io::ReadBuf<'_>,
    ) -> Poll<io::Result<()>> {
        tokio::io::AsyncRead::poll_read(Pin::new(&mut self.0), cx, out)
    }
}
impl AsyncWrite for ChildStdin {
    fn poll_write(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        bytes: &[u8],
    ) -> Poll<io::Result<usize>> {
        self.0.subscription.register(cx.waker());
        let result = self.0.access(|pipe, dropped| {
            if dropped {
                return Poll::Ready(Err(io::ErrorKind::BrokenPipe.into()));
            }
            pipe.write_buffer(cx, bytes)
        });
        if matches!(result, Poll::Ready(Ok(count)) if count != 0) {
            self.0.execution.pipes[self.0.stream].notify();
        }
        result
    }
    fn poll_flush(self: Pin<&mut Self>, _: &mut Context<'_>) -> Poll<io::Result<()>> {
        self.0.access(|_, dropped| {
            Poll::Ready(if dropped {
                Err(io::ErrorKind::BrokenPipe.into())
            } else {
                Ok(())
            })
        })
    }
    fn poll_close(self: Pin<&mut Self>, _: &mut Context<'_>) -> Poll<io::Result<()>> {
        let result = self.0.access(|pipe, dropped| {
            if !dropped {
                pipe.set_eof();
            }
            Poll::Ready(Ok(()))
        });
        if matches!(result, Poll::Ready(Ok(()))) {
            self.0.execution.pipes[self.0.stream].notify();
        }
        result
    }
}

impl tokio::io::AsyncWrite for ChildStdin {
    fn poll_write(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        bytes: &[u8],
    ) -> Poll<io::Result<usize>> {
        AsyncWrite::poll_write(self, cx, bytes)
    }

    fn poll_flush(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<io::Result<()>> {
        AsyncWrite::poll_flush(self, cx)
    }

    fn poll_shutdown(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<io::Result<()>> {
        AsyncWrite::poll_close(self, cx)
    }
}

#[cfg(test)]
mod driver_tests {
    use super::*;
    use std::sync::atomic::AtomicUsize;

    #[derive(Default)]
    struct WakeCount(AtomicUsize);

    impl futures::task::ArcWake for WakeCount {
        fn wake_by_ref(this: &Arc<Self>) {
            this.0.fetch_add(1, Ordering::Relaxed);
        }
    }

    fn builder() -> crate::SandboxBuilder {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("build-elfloader");
        crate::SandboxBuilder::from_initrd(root.join("c-rootfs.cpio"))
            .mount(crate::Mount::ro(root.join("bins/c"), "/mnt/bin"))
            .scratch_mb(128)
            .echo_output(false)
    }

    #[tokio::test]
    #[ignore = "requires a hypervisor and build-elfloader C fixtures"]
    async fn contended_capture_does_not_ping_pong_with_empty_pipe_readers() {
        let sandbox = builder().boot_commands().unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .arg("echo")
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        let execution = child.execution.clone();
        let reader_wakes = Arc::new(WakeCount::default());
        let reader_waker = futures::task::waker(reader_wakes.clone());
        let mut reader_cx = Context::from_waker(&reader_waker);
        let mut bytes = [0];
        let mut read = Box::pin(child.stdout.as_mut().unwrap().read(&mut bytes));
        assert!(read.as_mut().poll(&mut reader_cx).is_pending());
        let capture_wakes = Arc::new(WakeCount::default());
        let capture_waker = futures::task::waker(capture_wakes.clone());
        let mut capture_cx = Context::from_waker(&capture_waker);
        let mut capture = Box::pin(sandbox.snapshot());
        let calls = execution.calls.lock().unwrap();
        let capture_pending = capture.as_mut().poll(&mut capture_cx).is_pending();
        let reader_wake_count = reader_wakes.0.load(Ordering::Relaxed);
        let read_pending = read.as_mut().poll(&mut reader_cx).is_pending();
        let capture_wake_count = capture_wakes.0.load(Ordering::Relaxed);
        drop(calls);
        assert!(capture_pending && read_pending);
        assert_eq!(reader_wake_count, 0);
        assert_eq!(capture_wake_count, 0);
        assert!(capture_wakes.0.load(Ordering::Relaxed) > 0);
        capture.await.unwrap();
        drop(read);

        // Contention on the driving gate also waits for that gate, not unrelated activity.
        capture_wakes.0.store(0, Ordering::Relaxed);
        let driving = execution.driving.lock().unwrap();
        let mut capture = Box::pin(sandbox.snapshot());
        let pending = capture.as_mut().poll(&mut capture_cx).is_pending();
        sandbox.0.state.activity.notify();
        execution.wake.notify();
        let wake_count = capture_wakes.0.load(Ordering::Relaxed);
        drop(driving);
        assert!(pending);
        assert_eq!(wake_count, 0);
        assert!(capture_wakes.0.load(Ordering::Relaxed) > 0);
        capture.await.unwrap();
    }

    #[tokio::test]
    #[ignore = "requires a hypervisor and build-elfloader C fixtures"]
    async fn child_wait_retries_only_after_call_engine_release() {
        let sandbox = builder()
            .async_host_function("gate", |_| std::future::pending())
            .boot_commands()
            .unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .args(["host", "[]"])
            .spawn()
            .await
            .unwrap();
        let execution = child.execution.clone();
        let wakes = Arc::new(WakeCount::default());
        let waker = futures::task::waker(wakes.clone());
        let mut cx = Context::from_waker(&waker);
        let mut wait = Box::pin(child.wait());
        for _ in 0..8 {
            assert!(wait.as_mut().poll(&mut cx).is_pending());
            if wakes.0.swap(0, Ordering::Relaxed) == 0 {
                break;
            }
        }
        let calls = execution.calls.lock().unwrap();
        assert!(wait.as_mut().poll(&mut cx).is_pending());
        assert_eq!(wakes.0.load(Ordering::Relaxed), 0);
        drop(calls);
        assert!(wakes.0.swap(0, Ordering::Relaxed) > 0);
        assert!(wait.as_mut().poll(&mut cx).is_pending());
        assert_eq!(wakes.0.load(Ordering::Relaxed), 0);
        drop(wait);
        let released = execution.calls.available.subscribe();
        released.register(&waker);
        let info = sandbox.children().into_iter().next().unwrap();
        assert!(matches!(info.restore().await, Err(Error::Wait(error))
            if error.kind() == io::ErrorKind::AlreadyExists));
        assert!(wakes.0.load(Ordering::Relaxed) > 0);
        child.kill().await.unwrap();
    }

    #[tokio::test]
    #[ignore = "requires a hypervisor and build-elfloader C fixtures"]
    async fn invalid_spawn_releases_vm_and_wakes_a_ready_child() {
        use futures::FutureExt;
        use std::time::{Duration, Instant};

        let sandbox = builder()
            .host_function("gate", |_| Ok("done".into()))
            .boot_commands()
            .unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .args(["host", "[]"])
            .spawn()
            .await
            .unwrap();
        // Stop the invalid launch after VM acquisition, before its validation error.
        let env = sandbox.0.sandbox.lock().unwrap().config.env_str.clone();
        let held_env = env.lock().unwrap();
        let mut invalid = sandbox.command("relative");
        let launch = std::thread::spawn(move || invalid.spawn().now_or_never().unwrap());
        let started = Instant::now();
        let held_vm = loop {
            if matches!(sandbox.0.sandbox.try_lock(), Err(TryLockError::WouldBlock)) {
                break true;
            }
            if started.elapsed() > Duration::from_secs(5) {
                break false;
            }
            std::thread::yield_now();
        };
        let wakes = Arc::new(WakeCount::default());
        let waker = futures::task::waker(wakes.clone());
        let mut cx = Context::from_waker(&waker);
        let mut wait = Box::pin(child.wait());
        let pending = wait.as_mut().poll(&mut cx).is_pending();
        wakes.0.store(0, Ordering::Relaxed);
        drop(held_env);
        let result = launch.join().unwrap();
        assert!(held_vm && pending);
        assert!(matches!(result, Err(Error::Wait(error))
            if error.kind() == io::ErrorKind::InvalidInput));
        assert!(wakes.0.load(Ordering::Relaxed) > 0);
        assert!(
            tokio::time::timeout(Duration::from_secs(5), wait)
                .await
                .unwrap()
                .unwrap()
                .success()
        );
    }
}
