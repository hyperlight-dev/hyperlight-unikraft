// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

//! Hyperlight-Unikraft — host library for running Unikraft unikernels
//! on Hyperlight.
//!
//! ```no_run
//! use hyperlight_unikraft::SandboxBuilder;
//!
//! #[tokio::main(flavor = "current_thread")]
//! async fn main() -> hyperlight_unikraft::Result<()> {
//!     let mut sandbox = SandboxBuilder::from_initrd("rootfs/python.cpio")
//!         .scratch_mb(256)
//!         .boot()?;
//!     sandbox.run("print('hello')").await?;
//!     let output = sandbox.drain_output();
//!     assert!(output.contains("hello"));
//!     Ok(())
//! }
//! ```
//!
//! Driving methods are async and require Tokio's time and I/O drivers.
//! There is no separate blocking driver. Boot, submission, snapshots and
//! restore remain synchronous and may enqueue work for the next async step.
//!
//! The opt-in `command` feature exposes executable process-tree handles and
//! command snapshots and enables their host protocol support. The embedded
//! kernel supports commands regardless of the crate's enabled features.

#![cfg_attr(
    not(feature = "command"),
    doc = r#"
Without the `command` feature, the command module and snapshot exports are absent:

```compile_fail
use hyperlight_unikraft::command::CommandSandbox;
```

```compile_fail
use hyperlight_unikraft::CommandSandboxBuilder;
```

```compile_fail
use hyperlight_unikraft::load_command_snapshot;
```

```compile_fail
use hyperlight_unikraft::save_command_snapshot;
```

Command builder entry points also require the feature:

```compile_fail
hyperlight_unikraft::SandboxBuilder::from_initrd("rootfs.cpio").boot_commands();
```

```compile_fail
let restore = hyperlight_unikraft::SandboxBuilder::from_command_snapshot;
```

```compile_fail
hyperlight_unikraft::SandboxBuilder::from_command_snapshot_dir("snapshot");
```
"#
)]

use std::fmt::Write as _;
use std::fs::File;
use std::io::{Read as _, Seek, SeekFrom};
use std::net::{IpAddr, SocketAddr};
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

pub use hyperlight_host;

use hyperlight_host::{
    HyperlightError, Sandbox, SandboxBuilder as VmBuilder,
    func::Registerable,
    sandbox::snapshot::{OciTag, SnapshotOptions},
};

// Re-export snapshot types so dependents don't need hyperlight-host directly.
pub use hyperlight_host::{HostFunctions, sandbox::snapshot::Snapshot};

use tracing::{debug, info};

mod async_batch;
mod async_calls;
mod cgroup;
#[cfg(feature = "command")]
pub mod command;
#[cfg(feature = "cpio")]
pub mod cpio;
mod errno;
#[cfg(feature = "fuzzing")]
#[doc(hidden)]
pub mod fuzzing;
mod hostconsole;
mod hostfs;
mod hostnet;
pub mod net_policy;
mod profile;
mod snapshot_oci;
mod timer;

const COMMAND_SNAPSHOT_METADATA: &str = "hluk.commands";
const COMMAND_HOST_METADATA: &str = "hluk.command-host";

pub use cgroup::{CONTAINER_SCRATCH_HEADROOM_MB, cgroup_memory_limit_mb, scratch_mb_within};
#[cfg(feature = "command")]
pub use command::snapshot::{load_command_snapshot, save_command_snapshot};
pub use hostfs::{DirEntry, FileStat, FsBackend, FsFuture, S_IFDIR, S_IFMT, S_IFREG};
pub use net_policy::{
    AllowList, BlockList, Destination, Filter, ListenPorts, NetworkFilter, NetworkPolicy,
    ResolveError,
};
pub use profile::Profile;

// ── Errors ──────────────────────────────────────────────────────────────

/// Why a sandbox operation failed.
///
/// The guest's conditions and this crate's contract have a variant each,
/// so an embedder can match them; what the hypervisor layer reports comes
/// through as [`Hyperlight`](Self::Hyperlight).
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum Error {
    /// This kernel lacks the async transport and restore interruption required
    /// by user host functions, including synchronous registrations.
    #[error("the kernel does not support async host calls with restore interruption")]
    AsyncHostCallsUnsupported,
    /// A host readiness wait failed.
    #[error("waiting for guest I/O: {0}")]
    Wait(#[source] std::io::Error),
    /// The driver reported the call failed, with the status it gave (see
    /// [`Yield::CallFailed`]).  The guest is alive; its output has the
    /// details.
    #[error("the call failed in the guest with status {status} (see its output)")]
    CallFailed { status: i32 },
    /// The guest process has exited with `status`: before the call
    /// returned, or before one could be submitted.  Nothing will run
    /// again.
    #[error("the guest exited with status {status}")]
    GuestExited { status: i32 },
    /// Every guest thread is blocked with no timer pending and no host
    /// socket that could wake it, while a call's return or the process's
    /// exit is still owed.
    #[error(
        "the guest is deadlocked: every thread is blocked with no timer pending and no host \
         socket that could wake it"
    )]
    Deadlocked,
    /// The guest has no driver to serve calls: its entry point is a plain
    /// program, driven with [`AppSandbox::join`].
    #[error(
        "the guest has no driver to serve calls: its entry point is a plain program (drive it \
         with join)"
    )]
    NoDriver,
    /// A call is already in flight; step until it is done first.
    #[error("a call is already in flight; step until it is done first")]
    CallInFlight,
    /// Nothing in the guest can exit: its driver is waiting for a call
    /// (use [`AppSandbox::run`] or [`AppSandbox::submit`], not `join`).
    #[error(
        "nothing in the guest can exit: its driver is waiting for a call (use run or submit \
         instead of join)"
    )]
    NothingToJoin,
    /// A call too large for the transport: a script, inline code, a guest
    /// command or a call's input of `bytes` bytes, past [`CALL_PAYLOAD_MAX`].
    #[error("a call of {bytes} bytes is past the {CALL_PAYLOAD_MAX} a guest function call carries")]
    CallTooLarge { bytes: usize },
    /// The kernel refused the call: nothing is reading `/dev/hlcall`.
    #[error("the guest refused the call: nothing is reading /dev/hlcall")]
    CallRejected,
    /// The guest halted without reporting a boundary or an exit: its
    /// kernel is not one of ours, or the entry failed.
    #[error("the guest halted without a word: its kernel reported neither a boundary nor an exit")]
    GuestSilent,
    /// The snapshot in `dir` was saved by a build with another
    /// [`SNAPSHOT_KEY`]: another kernel, or another host contract.
    #[error(
        "the snapshot in {} was saved by hyperlight-unikraft {saved_by}, whose kernel or host \
         contract differs from this build's, {this}; save it again with this build (`hluk \
         snapshot save`)",
        dir.display()
    )]
    SnapshotRelease {
        dir: PathBuf,
        saved_by: String,
        this: String,
    },
    /// More mounts, or longer entries, than the kernel takes.
    #[error(
        "a mount table of {mounts} mounts and {bytes} bytes of entries; the kernel takes at \
         most {MOUNTS_MAX} mounts and {FSTAB_ENTRIES_MAX} bytes"
    )]
    MountTable { mounts: usize, bytes: usize },
    /// A guest mount path the kernel's fstab list would misparse: not
    /// absolute, or containing whitespace, `:` or brackets.
    #[error(
        "guest mount path {guest_path:?} must be absolute and contain no whitespace, ':' or \
         brackets (it is passed to the kernel in its vfs.fstab list)"
    )]
    MountPath { guest_path: String },
    /// A host mount directory could not be opened.
    #[error(
        "cannot open the host directory {} for the guest mount {guest_path}: {source}",
        host_path.display()
    )]
    Mount {
        host_path: PathBuf,
        guest_path: String,
        #[source]
        source: std::io::Error,
    },
    /// A `from_snapshot` builder was given a kernel, initrd, entry point
    /// or scratch size; the snapshot carries its own.
    #[error(
        "a snapshot carries its own kernel, initrd, entry point and scratch size: \
         kernel/initrd/entry/scratch_mb do not apply to from_snapshot"
    )]
    SnapshotSettings,
    /// A name given to [`SandboxBuilder::host_function`] cannot be one:
    /// empty (it asks for the list of functions) or with a line break
    /// (the list has one name per line).
    #[error("{name:?} cannot name a host function: it must be non-empty and on one line")]
    HostFunctionName { name: String },
    /// A call's result was not UTF-8 text; [`AppSandbox::take_result`]
    /// hands it over as bytes.
    #[error("the call's result is not UTF-8 text")]
    ResultNotText,

    /// [`AppSandbox::set_network_policy`] on a sandbox booted without a
    /// network: give it one with [`SandboxBuilder::network`] (an empty
    /// [`AllowList`] reaches nothing until a policy replaces it).
    #[error("the sandbox was booted without a network, so no policy can give it one")]
    NetworkDisabled,
    /// The script of an [`Exec::File`] could not be read.
    #[error("failed to read script {}: {source}", path.display())]
    Script {
        path: PathBuf,
        #[source]
        source: std::io::Error,
    },
    /// The hypervisor layer failed.
    #[error(transparent)]
    Hyperlight(#[from] HyperlightError),
}

/// The result of a sandbox operation.
pub type Result<T, E = Error> = std::result::Result<T, E>;

/// A function the embedder offers the guest (see
/// [`SandboxBuilder::host_function`]): its argument text in, its result
/// text out, or an error message the guest raises as its own error.  The
/// drivers speak JSON on both sides; the library passes the text through.
pub type HostFunction =
    Arc<dyn Fn(&str) -> std::result::Result<String, String> + Send + Sync + 'static>;

fn closure_handler<F, Fut>(function: F) -> async_calls::Handler
where
    F: Fn(String) -> Fut + Send + Sync + 'static,
    Fut: std::future::Future<Output = std::result::Result<String, String>> + Send + 'static,
{
    Arc::new(move |args| Box::pin(function(args)))
}

/// The host functions a sandbox offers, by name.
#[derive(Clone)]
enum RegisteredHostFunction {
    Sync(HostFunction),
    Async(async_calls::Handler),
}

type HostFunctionTable = Arc<std::collections::BTreeMap<String, RegisteredHostFunction>>;

/// The function [`SandboxBuilder::on_interrupt_handle`] stores.  The mutex
/// keeps the builder `Sync` without asking that of the function, which is
/// only ever taken out whole by `boot`; it is never locked.
type InterruptHandleHook =
    Mutex<Box<dyn FnOnce(Arc<dyn hyperlight_host::hypervisor::InterruptHandle>) + Send + 'static>>;

/// What `HostCall` answers: a tag byte, then the result or the error
/// message.  The drivers read it back (`hl_driver.h`'s `hl_host_call`).
const HOST_CALL_OK: u8 = 0;
const HOST_CALL_ERR: u8 = 1;

/// Run the host function `name` for the guest and encode its reply.  The
/// empty name, which no function can have, lists the registered names one
/// per line: how a driver learns what to offer before anything is called
/// (the quickjs driver builds its `host:` modules from it).
fn dispatch_host_call(
    table: &HostFunctionTable,
    inbox: &Mutex<async_calls::Inbox>,
    name: &str,
    args: &[u8],
) -> Vec<u8> {
    // The name is the guest's: quoted in an error, it is cut short, so a
    // long one cannot push the reply past what the guest can take.
    let shown = || name.chars().take(128).collect::<String>();
    let reply = if name.is_empty() {
        Ok(table
            .keys()
            .map(String::as_str)
            .collect::<Vec<_>>()
            .join("\n"))
    } else {
        match (table.get(name), std::str::from_utf8(args)) {
            (Some(function), Ok(args)) => {
                let function = function.clone();
                let handler = closure_handler(move |args: String| {
                    let function = function.clone();
                    async move {
                        match function {
                            RegisteredHostFunction::Sync(f) => f(&args),
                            RegisteredHostFunction::Async(f) => f(args).await,
                        }
                    }
                });
                match inbox
                    .lock()
                    .unwrap()
                    .submit(name.into(), args.into(), handler)
                {
                    Ok(id) => {
                        return async_calls::pending_reply(id);
                    }
                    Err(error) => Err(error),
                }
            }
            (Some(_), Err(_)) => Err(format!("{}: the arguments are not UTF-8 text", shown())),
            (None, _) => Err(format!("no host function {:?}", shown())),
        }
    };
    encode_host_reply(name, reply)
}

fn encode_host_reply(name: &str, reply: std::result::Result<String, String>) -> Vec<u8> {
    let shown = || name.chars().take(128).collect::<String>();
    let (tag, text) = match reply {
        Ok(text) => (HOST_CALL_OK, text),
        Err(message) => (HOST_CALL_ERR, message),
    };
    // A reply the guest's buffer cannot take would be refused by the
    // kernel, and the call fail with nothing to say why; it becomes an
    // error the guest can report instead.
    let (tag, text) = if text.len() + 1 > HOST_CALL_MAX {
        (
            HOST_CALL_ERR,
            format!(
                "{}: a {}-byte result exceeds the {HOST_CALL_MAX}-byte host call limit",
                shown(),
                text.len()
            ),
        )
    } else {
        (tag, text)
    };
    let mut out = Vec::with_capacity(text.len() + 1);
    out.push(tag);
    out.extend_from_slice(text.as_bytes());
    out
}

// ── Constants ───────────────────────────────────────────────────────────

/// Embedded Unikraft app-elfloader kernel binary, built for the host's
/// architecture: a guest runs on the host CPU.
#[cfg(target_arch = "x86_64")]
static KERNEL: &[u8] = include_bytes!("../kernel/elfloader_hyperlight-x86_64");
#[cfg(target_arch = "aarch64")]
static KERNEL: &[u8] = include_bytes!("../kernel/elfloader_hyperlight-arm64");

/// Most bytes one GetRandomBytes answers: far more than a CSPRNG seed.
const RANDOM_BYTES_MAX: u64 = 4096;

/// GPA where the initrd is mapped via `map_file_cow`.
///
/// Past the x86 LAPIC MMIO page (0xFEE0_0000) to avoid collisions
/// with KVM's in-kernel IRQCHIP reservation.
#[cfg(target_arch = "x86_64")]
const INITRD_MAP_BASE: u64 = 0xFEF0_0000;

/// GPA where the initrd is mapped via `map_file_cow`.
///
/// At 4 GiB, above the guest physical ranges hyperlight-host gives WHP's
/// emulated GIC (`hyperlight_common::layout`: the distributor sits at
/// 0xFFFF_0000, so an initrd mapped just below 4 GiB reads GIC registers
/// past its first ~17 MiB).  Aligned for HVF's 16 KiB pages, and far
/// below the scratch region at the top of the 36-bit guest physical space.
#[cfg(target_arch = "aarch64")]
const INITRD_MAP_BASE: u64 = 0x1_0000_0000;

// Clear of WHP's GIC: the ITS translator and distributor take 64 KiB
// each, the one vCPU's redistributor 128 KiB.
#[cfg(target_arch = "aarch64")]
const _: () = {
    use hyperlight_common::layout::{
        WHP_GICD_BASE_GPA, WHP_GICR_BASE_GPA, WHP_GITS_TRANSLATOR_BASE_GPA,
    };
    assert!(INITRD_MAP_BASE >= WHP_GITS_TRANSLATOR_BASE_GPA + 0x1_0000);
    assert!(INITRD_MAP_BASE >= WHP_GICR_BASE_GPA + 0x2_0000);
    assert!(INITRD_MAP_BASE >= WHP_GICD_BASE_GPA + 0x1_0000);
};

/// Scratch memory in MiB for a guest with no initrd to size from (a
/// native kernel), and the fallback when the initrd cannot be read.  A
/// guest booted from an initrd is sized by [`default_scratch_mb`].
///
/// The frame allocator gets 75% of the scratch; the rest covers CoW
/// faults and boot overhead.
pub const DEFAULT_SCRATCH_MB: usize = 256;

/// Guest memory per runtime image, in MiB: the sizes the repository's
/// tests and benchmarks run each published image with (the justfile's
/// `scratch_*`).  A rootfs is unpacked into this memory, so an image that
/// has grown past what these leave free needs more, and `hluk` says so.
pub const RUNTIME_SCRATCH_MB: &[(&str, usize)] = &[
    ("c", 64),
    ("rust", 64),
    ("quickjs", 64),
    ("go", 128),
    ("php", 128),
    ("bash", 256),
    ("python", 256),
    ("python-shell", 256),
    ("wasmtime", 256),
    ("dotnet-aot", 256),
    ("node", 512),
    ("java", 512),
    ("dotnet-jit", 768),
    ("powershell", 1024),
    ("agent", 1536),
];

/// The runtime image a driver binary belongs to, for an initrd that is
/// only a file.  The two Python variants share a driver and resolve to the
/// smaller; the `agent` image is known by name (see
/// [`runtime_scratch_mb`]).
const DRIVER_RUNTIME: &[(&str, &str)] = &[
    ("hl_pydriver", "python"),
    ("hl_pywarmdriver", "python-shell"),
    ("hl_nodedriver", "node"),
    ("hl_dotnetdriver", "dotnet-jit"),
    ("hl_javadriver", "java"),
    ("hl_pwshdriver", "powershell"),
    ("hl_quickjsdriver", "quickjs"),
    ("hl_phpdriver", "php"),
    ("hl_wasmtimedriver", "wasmtime"),
    ("hl_bashdriver", "bash"),
    ("hl_godriver", "go"),
    ("hl_cdriver", "c"),
    ("hl_rustdriver", "rust"),
    ("hl_dotnetaotdriver", "dotnet-aot"),
];

/// The tested memory for a runtime image, by name (`python`, `node`,
/// `agent`, …): [`RUNTIME_SCRATCH_MB`].
pub fn runtime_scratch_mb(runtime: &str) -> Option<usize> {
    RUNTIME_SCRATCH_MB
        .iter()
        .find(|(name, _)| *name == runtime)
        .map(|(_, mb)| *mb)
}

/// The scratch memory a guest booted from `initrd` gets when none is asked
/// for: the runtime named in `etc/hluk-runtime` if the image carries one,
/// else the tested size of the runtime image its driver belongs to
/// ([`RUNTIME_SCRATCH_MB`]), else [`DEFAULT_SCRATCH_MB`].
/// [`SandboxBuilder::boot`] uses it when
/// [`scratch_mb`](SandboxBuilder::scratch_mb) was not called.
pub fn default_scratch_mb(initrd: &Path) -> usize {
    let scan = scan_cpio(initrd);
    // A runtime marker takes priority: images that share a driver binary
    // (agent and python-shell both use hl_pywarmdriver) write it so the
    // right scratch size is chosen without --scratch-mb.
    if let Some(mb) = scan.runtime.as_deref().and_then(runtime_scratch_mb) {
        return mb;
    }
    scan.entry
        .as_deref()
        .and_then(|p| p.rsplit('/').next())
        .and_then(driver_scratch_mb)
        .unwrap_or(DEFAULT_SCRATCH_MB)
}

/// Whether `name` is the file name of one of the runtime drivers
/// (`hl_pydriver`, …), each of which takes the host's environment again
/// before every call.
pub fn is_runtime_driver(name: &str) -> bool {
    DRIVER_RUNTIME.iter().any(|(d, _)| *d == name)
}

/// [`default_scratch_mb`] from the driver's file name.
fn driver_scratch_mb(driver: &str) -> Option<usize> {
    DRIVER_RUNTIME
        .iter()
        .find(|(d, _)| *d == driver)
        .and_then(|(_, runtime)| runtime_scratch_mb(runtime))
}

#[cfg(test)]
mod scratch_tests {
    use super::*;

    #[test]
    fn every_driver_maps_to_a_tested_size() {
        for (driver, runtime) in DRIVER_RUNTIME {
            assert!(
                runtime_scratch_mb(runtime).is_some(),
                "{driver}: {runtime} is not in RUNTIME_SCRATCH_MB"
            );
        }
        assert_eq!(runtime_scratch_mb("python"), Some(256));
        assert_eq!(runtime_scratch_mb("agent"), Some(1536));
        assert_eq!(runtime_scratch_mb("cobol"), None);
        assert_eq!(driver_scratch_mb("hl_nodedriver"), Some(512));
        assert_eq!(
            driver_scratch_mb("hl_pywarmdriver"),
            Some(256),
            "the shared Python driver resolves to the smaller image"
        );
        assert_eq!(driver_scratch_mb("hl_execdriver"), None);
        assert!(is_runtime_driver("hl_pywarmdriver"));
        assert!(!is_runtime_driver("hl_server"));
    }

    #[test]
    fn an_unreadable_initrd_gets_the_flat_default() {
        assert_eq!(
            default_scratch_mb(Path::new("/nonexistent/rootfs.cpio")),
            DEFAULT_SCRATCH_MB
        );
    }
}

/// Guest page size, the unit the virtqueue pools are sized in.
const PAGE_SIZE: usize = hyperlight_common::vmem::PAGE_SIZE;

/// What the guest keeps back from each half of the G2H pool: the
/// message header, and a 4 KiB reserve for the Postcard control data
/// (`HL_HCALL_FRAMING` in `plat/hyperlight/hcall.c`).
const MSG_OVERHEAD: usize = hyperlight_common::transport::MsgHeader::SIZE + 4096;

/// Pages in each half of the guest-to-host pool.  The guest splits the
/// pool in two, a host call's request and its reply, and each half
/// carries a 64 KiB payload (a file or socket transfer) plus
/// [`MSG_OVERHEAD`].  Hyperlight's default pool (12 pages) is too small
/// for that.
const G2H_HALF_PAGES: usize = (64 * 1024 + MSG_OVERHEAD).div_ceil(PAGE_SIZE);
const G2H_POOL_PAGES: usize = 2 * G2H_HALF_PAGES;

/// Largest payload of one host call, in either direction: exactly what
/// the guest computes from the pool geometry (`hl_hcall_max_payload()`
/// in `plat/hyperlight/hcall.c`), 69,616 bytes. The host decides it
/// alone, through the pool sizes, and the guest sizes every transfer
/// buffer from it.  So a guest never sends more than this, and the host
/// functions that hand back data (`fs_*` reads and listings,
/// `net_recvfrom`, `HostCall` results) keep their whole reply within it,
/// data and what comes with it; the kernel refuses a larger result rather
/// than cut it short.
pub(crate) const HOST_CALL_MAX: usize = G2H_HALF_PAGES * PAGE_SIZE - MSG_OVERHEAD;

/// The largest guest function call, in bytes: a script, inline code or a
/// call's input.  The kernel sizes its call buffers from the host-to-guest
/// pool, so this is the host's alone to set.  1 MiB: past what a script
/// usually is.  The pool and each buffer sized from it (the kernel's two
/// copies of a call; a driver's call, result and reply buffers) take that
/// much of the guest's memory, about 6 MiB, though pages only a call that
/// large touches cost a snapshot and a restore nothing.
pub const GUEST_CALL_MAX: usize =
    H2G_BUFFERS * H2G_BUFFER_SIZE - hyperlight_common::transport::MsgHeader::SIZE;

/// Receive buffers posted on the host-to-guest queue, one per descriptor of
/// Hyperlight's default queue: the guest posts no more than the queue holds.
const H2G_BUFFERS: usize = VmBuilder::DEFAULT_HOST_TO_GUEST_QUEUE_SIZE;

/// Each host-to-guest receive buffer, sized for [`H2G_BUFFERS`] to carry
/// 1 MiB and its message header.
const H2G_BUFFER_SIZE: usize = 32 * 1024;

const H2G_POOL_PAGES: usize = H2G_BUFFERS * H2G_BUFFER_SIZE / PAGE_SIZE;

/// The most a guest function call's strings may hold together (a script
/// and its environment version, say): [`GUEST_CALL_MAX`] less a 4 KiB
/// reserve for the Postcard control data, as a host call keeps
/// ([`MSG_OVERHEAD`]).  A larger call is refused before it is sent
/// ([`Error::CallTooLarge`]).
pub const CALL_PAYLOAD_MAX: usize = GUEST_CALL_MAX - 4096;

const _: () = {
    assert!(HOST_CALL_MAX >= 64 * 1024);
    // A guest function call can be as large as a host call's whole
    // message (the kernel sizes `/dev/hlcall` buffers, which also take
    // host call replies, from the larger of the two).
    assert!(GUEST_CALL_MAX >= HOST_CALL_MAX);
    assert!(H2G_BUFFER_SIZE.is_multiple_of(PAGE_SIZE));
};

/// Size the virtqueue pools for [`HOST_CALL_MAX`] and [`GUEST_CALL_MAX`]
/// transfers.  The queue depths keep Hyperlight's defaults: this guest
/// copies every message out of the pools, so buffer sizes and queue
/// depths change nothing it measures, past how large a guest function
/// call can be (see the transport notes in `docs/`).
fn apply_transport(builder: VmBuilder) -> VmBuilder {
    builder
        .guest_to_host_pool_pages(G2H_POOL_PAGES)
        .host_to_guest_buffer_size(H2G_BUFFER_SIZE)
        .host_to_guest_pool_pages(H2G_POOL_PAGES)
}

/// A decoder for one stream of guest console output.  The guest sends
/// bytes; a character split between two writes is held back until its end
/// arrives, across drains (a program may print half of one in one step and
/// the rest in the next), or the guest ends; bytes that are not UTF-8 read
/// as U+FFFD.
#[derive(Default)]
struct GuestOutput {
    /// The start of a character whose end is still to come.
    partial: Vec<u8>,
}

impl GuestOutput {
    /// Take `bytes` in; returns the text they completed.
    fn push(&mut self, bytes: &[u8]) -> String {
        let mut text = String::new();
        self.join(bytes, &mut text);
        text
    }

    /// [`push`](Self::push), for a write the caller owns: with nothing held
    /// and bytes that are UTF-8, perhaps but for a character cut short at
    /// the end (most writes), the text is the bytes themselves, not a copy.
    fn push_owned(&mut self, bytes: Vec<u8>) -> String {
        if !self.partial.is_empty() {
            return self.push(&bytes);
        }
        match String::from_utf8(bytes) {
            Ok(text) => text,
            Err(e) if e.utf8_error().error_len().is_none() => {
                let valid = e.utf8_error().valid_up_to();
                let mut bytes = e.into_bytes();
                self.partial = bytes.split_off(valid);
                // `valid_up_to` bytes are UTF-8: this never falls back.
                String::from_utf8(bytes).unwrap_or_default()
            }
            Err(e) => self.push(e.as_bytes()),
        }
    }

    /// End the output: a character still cut short reads as U+FFFD.
    /// Returns the text that adds.
    fn finish(&mut self) -> String {
        if self.partial.is_empty() {
            return String::new();
        }
        self.partial.clear();
        char::REPLACEMENT_CHARACTER.to_string()
    }

    fn join(&mut self, mut bytes: &[u8], text: &mut String) {
        // Finish a character cut short by the last write with the few
        // bytes it lacks; the rest is decoded where it lies.  The joined
        // bytes can leave a new character cut short (the held one was
        // not continued, and what follows starts another), so this goes
        // on until nothing is held or the write is used up.
        while let Some(&lead) = self.partial.first() {
            if bytes.is_empty() {
                return;
            }
            let width: usize = match lead {
                0xf0.. => 4,
                0xe0.. => 3,
                _ => 2,
            };
            let take = width
                .saturating_sub(self.partial.len())
                .clamp(1, bytes.len());
            self.partial.extend_from_slice(&bytes[..take]);
            bytes = &bytes[take..];
            let joined = std::mem::take(&mut self.partial);
            self.decode(&joined, text);
        }
        self.decode(bytes, text);
    }

    fn decode(&mut self, mut rest: &[u8], text: &mut String) {
        loop {
            match std::str::from_utf8(rest) {
                Ok(s) => {
                    text.push_str(s);
                    return;
                }
                Err(e) => {
                    let (valid, after) = rest.split_at(e.valid_up_to());
                    // `valid_up_to` bytes are UTF-8: this never falls back.
                    text.push_str(std::str::from_utf8(valid).unwrap_or_default());
                    match e.error_len() {
                        Some(bad) => {
                            text.push(char::REPLACEMENT_CHARACTER);
                            rest = &after[bad..];
                        }
                        // Cut short: keep it for the next write.
                        None => {
                            self.partial.extend_from_slice(after);
                            return;
                        }
                    }
                }
            }
        }
    }
}

/// What a snapshot depends on, as a tag suffix `k<kernel>-c<contract>`:
/// the embedded kernel's SHA-256 (its first 16 hex digits; the kernel's
/// code and host-call protocol are in the snapshot's memory) and the host
/// contract number kept in `build.rs` (the host functions and their
/// meaning, the pool sizes, the layout, the MSRs, the hyperlight-host
/// release).  A snapshot loads under any release with the same key, so a
/// release that changes neither keeps every saved snapshot.  (Hyperlight
/// versions its own snapshot format besides, and refuses one it cannot
/// read.)
pub const SNAPSHOT_KEY: &str = env!("HLUK_SNAPSHOT_KEY");

/// The name a snapshot is saved under in its directory: this release and
/// its [`SNAPSHOT_KEY`], `<release>-<key>`.  A load matches the key
/// ([`load_snapshot`]), preferring this release when several tags match.
/// (Both must stay valid in an OCI tag: no `+build` metadata; the unit
/// test below keeps that honest.)
fn snapshot_tag() -> OciTag {
    format!("{}-{SNAPSHOT_KEY}", env!("CARGO_PKG_VERSION"))
        .parse()
        .expect("the crate version and the snapshot key make a valid OCI tag")
}

/// The key of a snapshot tag, `<release>-<key>`, or `None` for a tag of
/// another shape (a snapshot from before keys was tagged by release alone).
fn snapshot_tag_key(tag: &str) -> Option<&str> {
    let at = tag.rfind("-k")?;
    let key = &tag[at + 1..];
    let (kernel, contract) = key[1..].split_once("-c")?;
    let hex = kernel.len() == 16 && kernel.bytes().all(|b| b.is_ascii_hexdigit());
    (hex && !contract.is_empty() && contract.bytes().all(|b| b.is_ascii_digit())).then_some(key)
}

/// A snapshot tag as a message names it: `0.14.1 (k…-c1)`, or the tag
/// itself when it carries no key.
fn describe_snapshot_tag(tag: &str) -> String {
    match snapshot_tag_key(tag) {
        Some(key) => format!("{} ({key})", &tag[..tag.len() - key.len() - 1]),
        None => tag.to_string(),
    }
}

/// A MiB, the unit guest memory is sized in.
pub const MIB: usize = 1024 * 1024;

/// `n` MiB as a guest memory size: more than nothing, and a byte count
/// that fits.
pub fn scratch_mb_from(n: u64) -> Option<usize> {
    usize::try_from(n)
        .ok()
        .filter(|mb| *mb > 0 && mb.checked_mul(MIB).is_some())
}

/// The namespace of what `hluk` records in a snapshot's metadata.
const SNAPSHOT_META: &str = "hluk";

/// The guest memory a snapshot was taken with, in MiB, as
/// [`AppSandbox::snapshot`] records it; `None` for a snapshot a release
/// before that took, or one of a guest restored from such a snapshot,
/// whose size `hluk` does not know.
pub fn snapshot_scratch_mb(snapshot: &Snapshot) -> Option<usize> {
    let meta = snapshot
        .metadata::<serde_json::Value>(SNAPSHOT_META)
        .ok()??;
    scratch_mb_from(meta.get("scratch_mb")?.as_u64()?)
}

/// Record in `snapshot` the guest memory it restores with, `scratch_mb`:
/// the snapshot's layout holds it but does not show it, and a restore
/// wants to tell whether the memory limit it runs under holds the guest.
/// A snapshot taken to restore at another size records that size.  `None`
/// (a guest restored from a snapshot that recorded nothing) records
/// nothing rather than a guess.
fn record_scratch_mb(snapshot: Arc<Snapshot>, scratch_mb: Option<usize>) -> Result<Arc<Snapshot>> {
    #[cfg(feature = "command")]
    let snapshot = snapshot.with_metadata(COMMAND_HOST_METADATA, &true)?;
    let Some(scratch_mb) = scratch_mb else {
        return Ok(snapshot);
    };
    Ok(snapshot.with_metadata(
        SNAPSHOT_META,
        &serde_json::json!({ "scratch_mb": scratch_mb }),
    )?)
}

/// Write a snapshot from [`AppSandbox::snapshot`] (or
/// [`AppSandbox::snapshot_with_scratch_mb`], whose scratch size it keeps)
/// to `dir` as an OCI image layout, named by this release and its
/// [`SNAPSHOT_KEY`].  Another process, or a later run of this one, reads
/// it back with [`load_snapshot`], [`SandboxBuilder::from_snapshot_dir`]
/// or [`AppSandbox::restore_from`]. The restoring build needs the same key
/// and any host features registered when the snapshot was captured.
/// [`AppSandbox::snapshot_to`] does both steps in one.
pub fn save_snapshot(snapshot: &Snapshot, dir: impl AsRef<Path>) -> Result<()> {
    let digest = snapshot.save(dir.as_ref(), &snapshot_tag())?;
    debug!(dir = %dir.as_ref().display(), %digest, "snapshot saved");
    Ok(())
}

/// Read a snapshot written by [`save_snapshot`] back into memory, to boot
/// ([`SandboxBuilder::from_snapshot`]) or restore ([`AppSandbox::restore`])
/// any number of guests from one load.  The snapshot must have been saved
/// with this build's [`SNAPSHOT_KEY`]; see [`save_snapshot`].
/// Command snapshots are rejected; enable the `command` feature and use
/// `load_command_snapshot` for those.
pub fn load_snapshot(dir: impl AsRef<Path>) -> Result<Arc<Snapshot>> {
    let snapshot = load_snapshot_image(dir.as_ref())?;
    if snapshot
        .metadata::<serde_json::Value>(COMMAND_SNAPSHOT_METADATA)?
        .is_some()
    {
        return Err(hyperlight_host::new_error!(
            "this is a command snapshot; use load_command_snapshot"
        )
        .into());
    }
    Ok(snapshot)
}

fn load_snapshot_image(dir: &Path) -> Result<Arc<Snapshot>> {
    let tag = snapshot_reference(dir)?;
    if snapshot_oci::is_command(dir, tag.as_str())? {
        let guidance = if cfg!(feature = "command") {
            "this is a command snapshot; use load_command_snapshot"
        } else {
            "restoring this snapshot requires the command feature"
        };
        return Err(hyperlight_host::new_error!("{}", guidance).into());
    }
    let snapshot = Arc::new(Snapshot::load(dir, tag)?);
    #[cfg(not(feature = "command"))]
    check_snapshot_features(&snapshot)?;
    Ok(snapshot)
}

#[cfg(not(feature = "command"))]
fn check_snapshot_features(snapshot: &Snapshot) -> Result<()> {
    if snapshot
        .metadata::<serde_json::Value>(COMMAND_SNAPSHOT_METADATA)?
        .is_some()
        || snapshot.metadata::<bool>(COMMAND_HOST_METADATA)? == Some(true)
    {
        return Err(hyperlight_host::new_error!(
            "restoring this snapshot requires the command feature"
        )
        .into());
    }
    Ok(())
}

fn snapshot_reference(dir: &Path) -> Result<OciTag> {
    // Prefer this release's save, then another release with this build's
    // key; otherwise say which
    // releases did, and what to do.  With no index to read, the layout
    // code reports that.
    let current = snapshot_tag();
    let tag = match snapshot_tags(dir) {
        Some(tags) => match tags
            .iter()
            .find(|t| t.as_str() == current.as_str())
            .or_else(|| {
                tags.iter()
                    .find(|t| snapshot_tag_key(t) == Some(SNAPSHOT_KEY))
            }) {
            Some(tag) => tag.parse::<OciTag>().map_err(|e| {
                Error::Hyperlight(hyperlight_host::new_error!("snapshot tag {:?}: {}", tag, e))
            })?,
            None => {
                return Err(Error::SnapshotRelease {
                    dir: dir.to_path_buf(),
                    saved_by: if tags.is_empty() {
                        "an unknown release".to_string()
                    } else {
                        tags.iter()
                            .map(|t| describe_snapshot_tag(t))
                            .collect::<Vec<_>>()
                            .join(", ")
                    },
                    this: format!("{} ({SNAPSHOT_KEY})", env!("CARGO_PKG_VERSION")),
                });
            }
        },
        None => current,
    };
    Ok(tag)
}

/// The tags of the OCI index in `dir`, one per save.  `None` when there
/// is no index to read, which [`Snapshot::load`] reports.
fn snapshot_tags(dir: &Path) -> Option<Vec<String>> {
    let index: serde_json::Value =
        serde_json::from_slice(&std::fs::read(dir.join("index.json")).ok()?).ok()?;
    Some(
        index["manifests"]
            .as_array()?
            .iter()
            .filter_map(|m| m["annotations"]["org.opencontainers.image.ref.name"].as_str())
            .map(str::to_string)
            .collect(),
    )
}

/// MSRs the Unikraft guest reads/writes, which hyperlight 0.17.0's
/// default-deny KVM MSR filter must permit (x86 only).
///
/// From 0.17.0 the vCPU runs behind a KVM MSR filter that faults (#GP)
/// on any guest rdmsr/wrmsr of an MSR the host has not declared.  The
/// kernel needs the SYSCALL entry set so the elfloader can drop ring-3
/// ELFs into a `syscall`, plus PAT, which the native paging init resets.
///
/// Both the boot path and the restore path (both under
/// [`SandboxBuilder::boot`]) must declare the SAME set: a snapshot persists exactly
/// the declared MSRs and restore rejects any it cannot map back onto the
/// restoring VM's declared set.
#[cfg(target_arch = "x86_64")]
const GUEST_MSRS: &[u32] = &[
    0x277,       // IA32_PAT   — page-attribute table (paging init)
    0xC000_0081, // IA32_STAR  — syscall CS/SS selectors
    0xC000_0082, // IA32_LSTAR — syscall entry RIP
    0xC000_0084, // IA32_FMASK — syscall RFLAGS mask
];

/// The TSC frequency, in Hz, measured once against the monotonic clock.
///
/// Hyperlight passes the host TSC through unscaled (it only saves and
/// restores the TSC register), so the rate the guest sees is this one.
/// Twenty milliseconds against a nanosecond clock give it to a few parts
/// per million, provided the two endpoints are clean: each clock reading
/// is bracketed by two counter reads and kept only when nothing ran in
/// between, so a preemption cannot skew the one sample the process keeps.
/// The invariant TSC does not drift with the core frequency, so measuring
/// once is enough.
///
/// TODO: the kernel asks only at boot.  A snapshot restored on a host with
/// a different TSC rate keeps the old frequency, so its monotonic clock
/// and sleeps run fast or slow by the ratio; the resume entry should ask
/// again and re-base the clock (the wall clock is already re-anchored
/// there).
/// Yield flags (plat/hyperlight/step.c): the call in flight started and is
/// still running; it returned, with a status and a result.
const YIELD_CALL_STARTED: i32 = 1;
const YIELD_CALL_DONE: i32 = 2;

/// A fresh environment version: the kernel answers a driver's GETENV
/// from its copy while calls carry the version it fetched under.  Unique
/// across processes in practice (seeded from the clock), so a snapshot
/// taken by one never matches a version another hands out.
fn next_env_version() -> u64 {
    static NEXT: std::sync::OnceLock<std::sync::atomic::AtomicU64> = std::sync::OnceLock::new();
    NEXT.get_or_init(|| std::sync::atomic::AtomicU64::new(wall_clock_ns() | 1))
        .fetch_add(1, std::sync::atomic::Ordering::Relaxed)
}

/// The host's wall clock, in ns since the Unix epoch (0 if it is set
/// before it): GetWallClockNs's answer, and GetResumeState's.
fn wall_clock_ns() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_nanos() as u64)
        .unwrap_or(0)
}

fn host_tsc_hz() -> u64 {
    static HZ: std::sync::OnceLock<u64> = std::sync::OnceLock::new();
    *HZ.get_or_init(|| {
        #[cfg(target_arch = "x86_64")]
        {
            use std::arch::x86_64::_rdtsc;
            /// The clock and the counter at one instant: the tightest of
            /// up to a hundred brackets, taken at once when the bracket is
            /// under 10 000 ticks (a few microseconds at any plausible
            /// rate, which no preemption fits in).
            fn sample() -> (Instant, u64) {
                let mut best: Option<(u64, Instant, u64)> = None;
                for _ in 0..100 {
                    let a = unsafe { _rdtsc() };
                    let t = Instant::now();
                    let b = unsafe { _rdtsc() };
                    let width = b.wrapping_sub(a);
                    if best.is_none_or(|(w, _, _)| width < w) {
                        best = Some((width, t, a + width / 2));
                    }
                    if width < 10_000 {
                        break;
                    }
                }
                let (_, t, c) = best.expect("at least one sample");
                (t, c)
            }
            let (t0, c0) = sample();
            std::thread::sleep(Duration::from_millis(20));
            let (t1, c1) = sample();
            let ns = t1.duration_since(t0).as_nanos();
            ((c1 - c0) as u128 * 1_000_000_000 / ns) as u64
        }
        #[cfg(not(target_arch = "x86_64"))]
        {
            0
        }
    })
}

/// Declare [`GUEST_MSRS`] on a VM builder.
#[cfg(target_arch = "x86_64")]
fn apply_guest_msrs(builder: VmBuilder) -> Result<VmBuilder> {
    builder
        .guest_msrs(GUEST_MSRS)
        .map_err(|e| Error::Hyperlight(hyperlight_host::new_error!("declaring guest MSRs: {}", e)))
}

/// arm64 has no MSRs to declare.
#[cfg(not(target_arch = "x86_64"))]
fn apply_guest_msrs(builder: VmBuilder) -> Result<VmBuilder> {
    Ok(builder)
}

// ── Windows surrogate processes ────────────────────────────────────────

/// Choose how many WHP *surrogate processes* Hyperlight may use.
///
/// On Windows, Hyperlight maps each VM's memory through a helper
/// process so that many VMs can share one host process, and by default
/// pre-spawns 512 of them the first time a sandbox is created.  Pass
/// `0` to disable them: memory is mapped directly, there is no start-up
/// cost, and the process may hold **one live sandbox at a time**, which
/// is right for anything that runs one guest per process (the `hluk`
/// CLI does this).  Pass `max > 0` to allow that many concurrent
/// sandboxes, with helpers spawned on demand instead of up front.
///
/// Hyperlight reads this only from the environment, once, before the
/// first sandbox exists, so this sets `HYPERLIGHT_MAX_SURROGATES` and
/// `HYPERLIGHT_INITIAL_SURROGATES` and must be called before any
/// sandbox is created; later calls have no effect.  Left alone,
/// Hyperlight's own default applies.
#[cfg(windows)]
pub fn configure_surrogates(max: usize) {
    // SAFETY: on Windows `set_var` is backed by `SetEnvironmentVariableW`,
    // which is thread-safe; the unsafety of `set_var` concerns POSIX
    // `getenv` races, which cannot occur here.
    unsafe {
        std::env::set_var("HYPERLIGHT_MAX_SURROGATES", max.to_string());
        std::env::set_var("HYPERLIGHT_INITIAL_SURROGATES", "0");
    }
}

// ── Mount ───────────────────────────────────────────────────────────────

/// A host filesystem mount passed to the guest: a host directory, or an
/// embedder's [`FsBackend`].
#[derive(Clone)]
pub struct Mount {
    /// Guest-visible mount point (e.g. `/mnt/data`).
    pub guest_path: String,
    /// Host directory to expose; empty for a mount served by a backend.
    pub host_path: PathBuf,
    /// Mount read-only (`true` → `MNT_RDONLY`, writes return `EROFS`).
    pub readonly: bool,
    backend: Option<Arc<dyn FsBackend>>,
}

impl std::fmt::Debug for Mount {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("Mount")
            .field("guest_path", &self.guest_path)
            .field("host_path", &self.host_path)
            .field("readonly", &self.readonly)
            .field("backend", &self.backend.is_some())
            .finish()
    }
}

impl Mount {
    /// Create a read-write mount.
    ///
    /// Parameter order matches Docker convention: host (source) first,
    /// guest (target) second.
    pub fn rw(host_path: impl Into<PathBuf>, guest_path: impl Into<String>) -> Self {
        Self {
            guest_path: guest_path.into(),
            host_path: host_path.into(),
            readonly: false,
            backend: None,
        }
    }

    /// Create a read-only mount.
    ///
    /// Parameter order matches Docker convention: host (source) first,
    /// guest (target) second.
    pub fn ro(host_path: impl Into<PathBuf>, guest_path: impl Into<String>) -> Self {
        Self {
            readonly: true,
            ..Self::rw(host_path, guest_path)
        }
    }

    /// Create a mount whose file operations `backend` serves, instead of
    /// a host directory: the embedder decides each one (see
    /// [`FsBackend`]).  Read-only if `readonly`, and then the backend is
    /// asked only to read.
    ///
    /// The mount has no host directory: its `host_path` is empty.
    ///
    /// ```no_run
    /// # use std::sync::Arc;
    /// # use hyperlight_unikraft::{FsBackend, Mount, SandboxBuilder};
    /// # fn quota_backend() -> Arc<dyn FsBackend> { unimplemented!() }
    /// # #[tokio::main(flavor = "current_thread")]
    /// # async fn main() -> hyperlight_unikraft::Result<()> {
    /// let mut sandbox = SandboxBuilder::from_initrd("rootfs/python.cpio")
    ///     .mount(Mount::backend(quota_backend(), "/output", false))
    ///     .boot()?;
    /// sandbox.run("open('/output/result.txt', 'w').write('42')").await?;
    /// # Ok::<(), hyperlight_unikraft::Error>(())
    /// # }
    /// ```
    pub fn backend(
        backend: Arc<dyn FsBackend>,
        guest_path: impl Into<String>,
        readonly: bool,
    ) -> Self {
        Self {
            guest_path: guest_path.into(),
            host_path: PathBuf::new(),
            readonly,
            backend: Some(backend),
        }
    }
}

// ── Cooperative step ────────────────────────────────────────────────────

/// Why [`AppSandbox::step`] handed control back.
///
/// The guest runs its scheduler only until every thread is blocked, then
/// yields the vCPU with a report; the host waits for what the report says
/// and re-enters.  Guest memory — every parked thread, the scheduler
/// queues, the application heap — persists across the boundary, and a
/// snapshot taken there resumes exactly where the guest left off.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Yield {
    /// The guest process ended and the kernel shut down with its exit
    /// status.  Nothing will run again; every later step reports this.
    Exited { status: i32 },
    /// The call started with [`AppSandbox::submit`] has returned.  The
    /// guest is alive and can take another.
    CallDone,
    /// The call returned but the driver reported it failed, with `status`
    /// as the driver put it: a program's or an `exit()`'s own code, 1 for
    /// an uncaught exception (what the runtime's script would exit with),
    /// -1 when the driver could not run the call at all.  The guest is
    /// alive and can take another call; its output has the details.
    CallFailed { status: i32 },
    /// Every guest thread is blocked.  `until` is the guest's next timer,
    /// or `None` when only I/O on one of its host sockets can wake it.
    ///
    /// [`AppSandbox::step`] returns this in two cases it does not tell
    /// apart: the guest ran and blocked again, or the timeout ran out and
    /// the VM was never entered (then `until` is the last one heard).
    /// TODO: a distinct variant if a caller ever needs to know whether
    /// guest code ran.
    Blocked { until: Option<Instant> },
}

/// One thing the guest said, through one of its six event host functions
/// (see the kernel's `plat/hyperlight/step.c`).  Three of them are a
/// [`Yield`] as is: `Yield(ns)` is [`Yield::Blocked`], `CallDone(status)`
/// is [`Yield::CallDone`] or [`Yield::CallFailed`], `Exited(status)` is
/// [`Yield::Exited`].  The other three are facts about the guest that no
/// step returns by themselves.  An entry can say several (`CallDone`,
/// then `Blocked`; or nothing at all), while the VM is still running; once
/// it halts, [`GuestConfig::absorb`] reads them in order and reduces them
/// to the one [`Yield`] the entry amounts to.
#[derive(Debug, Clone, Copy)]
enum Event {
    /// A way the entry could end, as the guest put it.
    Outcome(Yield),
    /// `/dev/hlcall` was opened: named calls are served.
    DriverReady,
    /// The driver took a named call.
    CallStarted,
    /// A named call had no reader, or did not fit: it never ran.
    CallRejected,
}

/// The host's standing picture of the guest, folded from its events.
#[derive(Debug, Default)]
struct Guest {
    /// Named calls are served.
    has_driver: bool,
    /// Between `CallStarted` and `CallDone`.
    call_in_flight: bool,
    /// Absolute deadline of its next timer, from its last `Yield`.
    next_wakeup_at: Option<Instant>,
}

// ── GuestConfig ─────────────────────────────────────────────────────────

/// A guest output stream, and the host function that carries it.
#[derive(Clone, Copy)]
enum Stream {
    Out = 0,
    Err = 1,
}

impl Stream {
    fn host_function(self) -> &'static str {
        match self {
            Stream::Out => "HostWrite",
            Stream::Err => "HostWriteErr",
        }
    }
}

/// Guest output taken from a sandbox ([`AppSandbox::take_output`],
/// [`AppSandbox::take_stderr`]).
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct CapturedOutput {
    /// What was kept: everything the guest wrote since the last drain, or
    /// its first bytes, up to [`SandboxBuilder::output_limit`], cut between
    /// characters.
    pub text: String,
    /// How many bytes of text were left out: `text.len() + omitted` is all
    /// the guest wrote since the last drain, as text (UTF-8, with a byte
    /// that is not read as U+FFFD, three bytes); a character the guest has
    /// only begun to write is in neither until it ends.
    pub omitted: u64,
}

impl CapturedOutput {
    /// Whether the limit left anything out.
    pub fn truncated(&self) -> bool {
        self.omitted > 0
    }
}

/// What the write host functions keep of one stream until it is drained.
#[derive(Default)]
struct Capture {
    text: String,
    omitted: u64,
}

impl Capture {
    /// Keep `msg`, or as much of it as fits in `limit` bytes, cut between
    /// characters, and count the rest.  Once anything is left out, so is
    /// everything after it until the next drain: what is kept is always the
    /// beginning of the stream, never a beginning with holes.
    fn push(&mut self, msg: &str, limit: usize) {
        let mut keep = if self.omitted > 0 {
            0
        } else {
            msg.len().min(limit.saturating_sub(self.text.len()))
        };
        while !msg.is_char_boundary(keep) {
            keep -= 1;
        }
        if keep > 0 {
            // Grown up to the limit and no further: doubling the capacity
            // would allocate up to twice the limit.
            let need = self.text.len() + keep;
            if need > self.text.capacity() {
                let want = need.max(self.text.capacity() * 2).min(limit);
                self.text.reserve_exact(want - self.text.len());
            }
            self.text.push_str(&msg[..keep]);
        }
        self.omitted += (msg.len() - keep) as u64;
    }

    fn take(&mut self) -> CapturedOutput {
        let Capture { text, omitted } = std::mem::take(self);
        CapturedOutput { text, omitted }
    }
}

/// The guest's output on the host: where the write host functions send it,
/// and what they keep of it for the embedder ([`SandboxBuilder::output_limit`],
/// [`SandboxBuilder::echo_output`]).
struct Console {
    /// Bytes each capture keeps between drains.
    limit: usize,
    /// Whether the output also goes to this process's stdout and stderr.
    echo: bool,
    /// Whether the guest may see its console as a terminal, where this
    /// process's stdio is one ([`AppSandbox::console_terminal`]).
    terminal: std::sync::atomic::AtomicBool,
    /// Standard output and standard error, in the order written.
    output: Mutex<Capture>,
    /// Standard error alone.
    stderr: Mutex<Capture>,
    /// Each stream's decoder (standard output, standard error), so a
    /// character one leaves cut short is not joined to the other's next
    /// write.
    decoders: Mutex<[GuestOutput; 2]>,
    /// Whether each stream's echo is its decoded text rather than its bytes
    /// (standard output, standard error): only for a Windows console, which
    /// takes nothing but UTF-8 (Rust's stdio refuses other bytes there), so
    /// there bytes that are not UTF-8, and a character the guest leaves cut
    /// short, read as U+FFFD, as in the captures.
    echo_text: [bool; 2],
}

impl Console {
    fn new(limit: usize, echo: bool, terminal: bool) -> Self {
        Self {
            limit,
            echo,
            terminal: terminal.into(),
            output: Mutex::default(),
            stderr: Mutex::default(),
            decoders: Mutex::default(),
            echo_text: [Stream::Out, Stream::Err].map(|stream| {
                use std::io::IsTerminal;
                echo && cfg!(windows)
                    && match stream {
                        Stream::Out => std::io::stdout().is_terminal(),
                        Stream::Err => std::io::stderr().is_terminal(),
                    }
            }),
        }
    }

    /// Take `bytes` written to `stream` in: echo them, decode them as they
    /// come (see [`GuestOutput`]), and capture the text.  Echoed before they
    /// are decoded, so a failed echo (a closed pipe) leaves the decoder and
    /// both captures as they were, unless the echo is the decoded text
    /// ([`echo_text`](Self::echo_text)).
    fn write(&self, stream: Stream, bytes: Vec<u8>) {
        let echo_text = self.echo_text[stream as usize];
        if !echo_text {
            self.echo(stream, &bytes);
        }
        let text = self.decoders.lock().unwrap()[stream as usize].push_owned(bytes);
        if echo_text {
            self.echo(stream, text.as_bytes());
        }
        self.capture(stream, &text);
    }

    /// Echo `bytes`, written to `stream`, to this process's stdout or
    /// stderr as they are, flushed, unless echo is off.  [`write`](Self::write)
    /// passes the guest's bytes, not their decoded text, but for a text echo
    /// ([`echo_text`](Self::echo_text)): what a program writes need not be
    /// UTF-8 (`gzip -c`, `tar c`, an image), and a character split between
    /// two writes goes out whole once both have.  A failed write panics, as
    /// `print!` does, so `hluk run | head -1` ends when its reader does.
    /// A chunk that is UTF-8 on its own goes through `print!`/`eprint!`, so a
    /// test harness still captures it; only one that is not is written as
    /// bytes, past that capture: a test of such output runs the program, or
    /// itself, in a child.  Either way the same bytes reach the fd.
    fn echo(&self, stream: Stream, bytes: &[u8]) {
        use std::io::Write;
        if !self.echo || bytes.is_empty() {
            return;
        }
        match stream {
            Stream::Out => {
                let mut out = std::io::stdout().lock();
                match std::str::from_utf8(bytes) {
                    Ok(text) => {
                        print!("{text}");
                        out.flush()
                    }
                    Err(_) => out.write_all(bytes).and_then(|()| out.flush()),
                }
                .unwrap_or_else(|e| panic!("failed printing to stdout: {e}"));
            }
            // Unbuffered: nothing to flush.
            Stream::Err => match std::str::from_utf8(bytes) {
                Ok(text) => eprint!("{text}"),
                Err(_) => std::io::stderr()
                    .lock()
                    .write_all(bytes)
                    .unwrap_or_else(|e| panic!("failed printing to stderr: {e}")),
            },
        }
    }

    /// Keep `text`, written to `stream`, up to the limit: with the rest, and
    /// on its own for standard error.
    fn capture(&self, stream: Stream, text: &str) {
        if let Stream::Err = stream {
            self.stderr.lock().unwrap().push(text, self.limit);
        }
        self.output.lock().unwrap().push(text, self.limit);
    }

    /// End the output: a character either stream left cut short reads as
    /// U+FFFD in the captures, and in a text echo
    /// ([`echo_text`](Self::echo_text)); a byte echo already has its bytes.
    fn finish(&self) {
        for stream in [Stream::Out, Stream::Err] {
            let text = self.decoders.lock().unwrap()[stream as usize].finish();
            if self.echo_text[stream as usize] {
                self.echo(stream, text.as_bytes());
            }
            self.capture(stream, &text);
        }
    }

    /// Drop a character cut short, on a restore: the bytes held may be the
    /// discarded timeline's, and which they are is not known here, so a
    /// character the snapshot's own timeline left cut short is dropped too
    /// (its end, should the restored guest write it, reads as U+FFFD).
    fn forget(&self) {
        for decoder in self.decoders.lock().unwrap().iter_mut() {
            decoder.partial.clear();
        }
    }
}

impl Default for Console {
    fn default() -> Self {
        Self::new(usize::MAX, true, false)
    }
}

/// Runtime parameters for the guest's host functions.
///
/// Built once during sandbox setup, then used to register identical
/// host functions for both the init and snapshot-restore paths.
///
/// The fields are internal — a caller receives a `GuestConfig` from
/// [`SandboxBuilder::boot`] and interacts with it through the
/// methods ([`set_env_vars`](Self::set_env_vars), [`take_stderr`](Self::take_stderr),
/// [`drain_output`](Self::drain_output)).
pub(crate) struct GuestConfig {
    cmdline: String,
    #[cfg(feature = "command")]
    boot_commands: bool,
    /// The guest's memory in bytes; `None` for a guest restored from a
    /// snapshot that did not record its size, which the snapshot's own
    /// layout sizes.
    scratch_size: Option<usize>,
    initrd_base: u64,
    initrd_size: u64,
    /// Host filesystem mounts.
    mounts: Vec<Mount>,
    /// The guest's output, captured by the HostWrite and HostWriteErr
    /// callbacks.
    console: Arc<Console>,
    /// NUL-separated KEY=VALUE pairs for guest env vars.
    env_str: Arc<Mutex<String>>,
    /// The guest's `/etc/resolv.conf`, written by the kernel at boot and on
    /// every restore; empty leaves the rootfs's own file in place.
    resolv_conf: Arc<Mutex<String>>,
    /// Host networking state (`None` = networking disabled).  Shared with
    /// the `net_*` host functions; kept here for the inter-step wait of
    /// the cooperative step model.
    net: Option<Arc<hostnet::Net>>,
    /// Events from the guest's last entry, in order; shared with the event
    /// host functions, which push, and drained by [`absorb`](Self::absorb).
    events: Arc<Mutex<Vec<Event>>>,
    /// What the call in flight returned (with `CallDone`), taken by
    /// [`AppSandbox::take_result`]; cleared when a call is submitted.
    result: Arc<Mutex<Option<Vec<u8>>>>,
    /// The embedder's functions, served through `HostCall`.
    host_functions: HostFunctionTable,
    async_inbox: Arc<Mutex<async_calls::Inbox>>,
    batch_filesystem: Mutex<Arc<hostfs::BatchFunctions>>,
    halt_failed: std::sync::atomic::AtomicBool,
    #[cfg(feature = "command")]
    executions: Arc<command::execution::Executions>,
    /// What those events add up to.
    guest: Mutex<Guest>,
    /// Where this sandbox's time goes (off unless asked for).
    profile: Arc<profile::Profile>,
    /// The environment's version, sent with every call (see
    /// [`next_env_version`]): new when it changes, and on every restore.
    env_version: std::sync::atomic::AtomicU64,
}

impl GuestConfig {
    /// Assemble a config; `register` must be called on the sandbox next.
    #[allow(clippy::too_many_arguments)]
    fn new(
        cmdline: String,
        scratch_size: Option<usize>,
        initrd_base: u64,
        initrd_size: u64,
        mounts: Vec<Mount>,
        network: Option<NetworkPolicy>,
        listen_ports: Option<ListenPorts>,
        listen_redirect: Option<IpAddr>,
    ) -> Self {
        // Networking is opt-in: no policy, no host sockets and nothing for
        // the inter-step wait to watch (the `net_*` functions still exist,
        // refusing; see `register`).  Ports to listen on are an opt-in of
        // their own, for inbound only: the guest may serve on them but
        // reach nothing, as under an allow list that lists nothing.
        let network = network.or_else(|| {
            listen_ports
                .as_ref()
                .map(|_| NetworkPolicy::AllowList(AllowList::empty()))
        });
        let net = network.map(|policy| {
            Arc::new(hostnet::Net::new(policy, listen_ports).with_listen_redirect(listen_redirect))
        });
        Self {
            cmdline,
            #[cfg(feature = "command")]
            boot_commands: false,
            scratch_size,
            initrd_base,
            initrd_size,
            mounts,
            console: Arc::default(),
            env_str: Arc::new(Mutex::new(String::new())),
            resolv_conf: Arc::new(Mutex::new(String::new())),
            net,
            events: Arc::new(Mutex::new(Vec::new())),
            result: Arc::new(Mutex::new(None)),
            host_functions: HostFunctionTable::default(),
            async_inbox: Arc::default(),
            batch_filesystem: Mutex::default(),
            halt_failed: std::sync::atomic::AtomicBool::new(false),
            #[cfg(feature = "command")]
            executions: Arc::default(),
            guest: Mutex::new(Guest::default()),
            profile: profile::Profile::new(),
            env_version: std::sync::atomic::AtomicU64::new(next_env_version()),
        }
    }

    /// The embedder's host functions; set before [`register`](Self::register).
    fn with_host_functions(mut self, table: HostFunctionTable) -> Self {
        self.host_functions = table;
        self
    }

    /// Where the guest's output goes; set before [`register`](Self::register).
    fn with_console(mut self, console: Console) -> Self {
        self.console = Arc::new(console);
        self
    }

    /// How much scratch memory to give the paging frame allocator (75%).
    fn paging_budget(&self) -> u64 {
        (self.scratch_size.unwrap_or(DEFAULT_SCRATCH_MB * MIB) as u64) * 3 / 4
    }

    /// Top of the exception stack in guest virtual address space.
    fn exn_stack_top(&self) -> u64 {
        hyperlight_common::layout::SCRATCH_TOP_GVA as u64
            - hyperlight_common::layout::SCRATCH_TOP_EXN_STACK_OFFSET
            + 1
    }

    /// Set environment variables to pass to the guest.
    ///
    /// For env that should be present from the guest's first dispatch,
    /// prefer [`SandboxBuilder::env`], which applies these before the guest
    /// boots.  This setter updates the environment for subsequent `run()`
    /// dispatches: each dispatch calls `hl_env_refresh()`, which re-queries
    /// the host and sets each returned variable that changed.
    ///
    /// **Caveat — full replace, not merge**: This replaces the entire
    /// env var set, not merging with the previous one.  The Python
    /// drivers unset a variable removed from the host side; the others'
    /// `hl_env_refresh()` only sets variables, never unsets them, so
    /// there stale variables from earlier dispatches linger until the
    /// guest is restored from a snapshot.
    ///
    /// ```no_run
    /// # use hyperlight_unikraft::SandboxBuilder;
    /// let sandbox = SandboxBuilder::from_initrd("rootfs/python.cpio").boot().unwrap();
    /// sandbox.set_env_vars(&[("MY_VAR", "hello"), ("DEBUG", "1")]);
    /// // the next sandbox.run(…) observes them
    /// ```
    pub fn set_env_vars(&self, vars: &[(&str, &str)]) {
        let mut s = String::new();
        // A name given twice (a project's and a run's): the last wins, and
        // the guest is told it once.
        let last = |i: usize, k: &str| !vars[i + 1..].iter().any(|(later, _)| *later == k);
        for (_, (k, v)) in vars.iter().enumerate().filter(|(i, (k, _))| last(*i, k)) {
            s.push_str(k);
            s.push('=');
            s.push_str(v);
            s.push('\0');
        }
        *self.env_str.lock().unwrap() = s;
        self.env_version
            .store(next_env_version(), std::sync::atomic::Ordering::Relaxed);
    }

    fn env_version(&self) -> u64 {
        self.env_version.load(std::sync::atomic::Ordering::Relaxed)
    }

    /// The resolver configuration the kernel writes as the guest's
    /// `/etc/resolv.conf`: at boot, and again on every restore, so a
    /// snapshot taken elsewhere resolves names where it now runs.  Empty
    /// leaves the rootfs's own file in place.
    ///
    /// glibc's parallel A and AAAA queries do not work through the socket
    /// layer, so `options single-request` is added unless the caller set
    /// an options line of their own that has it.
    fn set_resolv_conf(&self, content: &str) {
        *self.resolv_conf.lock().unwrap() = with_single_request(content);
    }

    /// Take the captured guest output, clearing it and the standard-error
    /// capture, so a caller that never drains standard error does not
    /// grow it.
    pub fn take_output(&self) -> CapturedOutput {
        self.console.stderr.lock().unwrap().take();
        self.console.output.lock().unwrap().take()
    }

    /// Take the captured guest standard error, clearing it.
    pub fn take_stderr(&self) -> CapturedOutput {
        self.console.stderr.lock().unwrap().take()
    }

    /// Drain captured guest output: [`take_output`](Self::take_output)'s
    /// text.
    pub fn drain_output(&self) -> String {
        self.take_output().text
    }

    /// The write host function for `stream`: the guest's bytes, echoed and
    /// captured up to the limit (see [`Console::write`]) — standard error
    /// both with the rest and on its own.  The guest is told all of its
    /// bytes were written, kept or not.
    fn write_host_function(
        &self,
        stream: Stream,
    ) -> impl Fn(Vec<u8>) -> hyperlight_host::Result<i32> + Send + Sync + 'static {
        let prof = self.profile.clone();
        let console = self.console.clone();
        let name = stream.host_function();
        move |bytes: Vec<u8>| {
            let _profile = prof.host(name);
            let written = bytes.len() as i32;
            console.write(stream, bytes);
            Ok(written)
        }
    }

    /// Register `stream`'s write host function, name and closure from the
    /// one value so they cannot disagree.
    fn register_write(&self, target: &mut impl Registerable, stream: Stream) -> Result<()> {
        target.register_host_function(stream.host_function(), self.write_host_function(stream))?;
        Ok(())
    }

    /// Register host functions on any [`Registerable`] target.
    ///
    /// Both a boot and a snapshot restore register into a `HostFunctions`
    /// that the VM builder takes.
    pub fn register(&self, target: &mut impl Registerable) -> Result<()> {
        #[cfg(feature = "command")]
        self.executions.register(target)?;
        // Guest console output, uncolored (Hyperlight's own HostPrint wraps
        // it in green ANSI), and captured for programmatic access.
        self.register_write(target, Stream::Out)?;

        // Hyperlight registers a HostPrint of its own, which this kernel
        // does not call; one that another guest or driver might is taken as
        // standard output, so it is captured and echoed like the rest
        // rather than printed in green past `echo_output(false)`.
        // Through the same decoder, so it lands in order with HostWrite
        // (and is timed as HostWrite by `--profile`).
        let write = self.write_host_function(Stream::Out);
        target.register_host_function(
            "HostPrint",
            move |msg: String| -> hyperlight_host::Result<i32> { write(msg.into_bytes()) },
        )?;

        self.register_write(target, Stream::Err)?;

        let cmdline = self.cmdline.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "GetCmdLine",
            move || -> hyperlight_host::Result<String> {
                let _profile = prof.host("GetCmdLine");
                Ok(cmdline.clone())
            },
        )?;

        #[cfg(feature = "command")]
        {
            let boot_commands = self.boot_commands;
            target.register_host_function(
                "CommandBootMode",
                move || -> hyperlight_host::Result<i32> { Ok(i32::from(boot_commands)) },
            )?;
        }

        // The mount table this host serves.  A restored guest makes its own
        // match on `resume`; a fresh guest boots with the same list from its
        // cmdline.
        let fstab = fstab_entries(&self.mounts)?;
        let mounts = fstab.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "GetMounts",
            move || -> hyperlight_host::Result<String> {
                let _profile = prof.host("GetMounts");
                Ok(mounts.clone())
            },
        )?;

        let budget = self.paging_budget();
        let prof = self.profile.clone();
        target.register_host_function(
            "GetPagingBudget",
            move || -> hyperlight_host::Result<u64> {
                let _profile = prof.host("GetPagingBudget");
                Ok(budget)
            },
        )?;

        let base = self.initrd_base;
        let prof = self.profile.clone();
        target.register_host_function(
            "GetInitrdBase",
            move || -> hyperlight_host::Result<u64> {
                let _profile = prof.host("GetInitrdBase");
                Ok(base)
            },
        )?;

        let size = self.initrd_size;
        let prof = self.profile.clone();
        target.register_host_function(
            "GetInitrdSize",
            move || -> hyperlight_host::Result<u64> {
                let _profile = prof.host("GetInitrdSize");
                Ok(size)
            },
        )?;

        let est = self.exn_stack_top();
        let prof = self.profile.clone();
        target.register_host_function(
            "GetExnStackTop",
            move || -> hyperlight_host::Result<u64> {
                let _profile = prof.host("GetExnStackTop");
                Ok(est)
            },
        )?;

        let prof = self.profile.clone();
        target.register_host_function(
            "GetWallClockNs",
            move || -> hyperlight_host::Result<u64> {
                let _profile = prof.host("GetWallClockNs");
                Ok(wall_clock_ns())
            },
        )?;

        // The guest's clock is the TSC, whose frequency KVM does not tell
        // it (no CPUID.15H, no hypervisor leaf); without this it assumes
        // 2.5 GHz and its clock runs fast or slow by the difference.
        let prof = self.profile.clone();
        target.register_host_function("GetTscHz", move || -> hyperlight_host::Result<u64> {
            let _profile = prof.host("GetTscHz");
            Ok(host_tsc_hz())
        })?;

        // Entropy for the guest's CSPRNG where the CPU has no generator the
        // kernel can use (arm64 without FEAT_RNG).  The guest asks at boot
        // and again when it reseeds after a restore, so clones diverge.
        let prof = self.profile.clone();
        target.register_host_function(
            "GetRandomBytes",
            move |len: u64| -> hyperlight_host::Result<Vec<u8>> {
                let _profile = prof.host("GetRandomBytes");
                let mut buf = vec![0u8; len.min(RANDOM_BYTES_MAX) as usize];
                getrandom::fill(&mut buf)
                    .map_err(|e| hyperlight_host::new_error!("host entropy unavailable: {}", e))?;
                Ok(buf)
            },
        )?;

        let prof = self.profile.clone();
        target.register_host_function(
            "GetHostFsChunkSize",
            move || -> hyperlight_host::Result<u64> {
                let _profile = prof.host("GetHostFsChunkSize");
                Ok(hostfs::CHUNK as u64)
            },
        )?;

        // ── Environment variables ─────────────────────────────────
        let env_str = self.env_str.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "GetEnvVars",
            move || -> hyperlight_host::Result<String> {
                let _profile = prof.host("GetEnvVars");
                Ok(env_str.lock().unwrap().clone())
            },
        )?;

        // ── Resume state ──────────────────────────────────────────
        // What a restored guest asks its new host for on `resume`, in one
        // exit rather than three: the wall clock (u64 ns), then the mount
        // table and the resolver configuration, each a u32 length and its
        // bytes, as GetMounts and GetResolvConf answer them.
        let mounts = fstab;
        let resolv_conf = self.resolv_conf.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "GetResumeState",
            move || -> hyperlight_host::Result<Vec<u8>> {
                let _profile = prof.host("GetResumeState");
                // The same answers GetWallClockNs, GetMounts and
                // GetResolvConf give, one exit for all three.
                let resolv = resolv_conf.lock().unwrap();
                let mut state = Vec::with_capacity(16 + mounts.len() + resolv.len());
                state.extend_from_slice(&wall_clock_ns().to_le_bytes());
                for part in [mounts.as_bytes(), resolv.as_bytes()] {
                    state.extend_from_slice(&(part.len() as u32).to_le_bytes());
                    state.extend_from_slice(part);
                }
                Ok(state)
            },
        )?;

        // ── Resolver configuration ────────────────────────────────
        let resolv_conf = self.resolv_conf.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "GetResolvConf",
            move || -> hyperlight_host::Result<String> {
                let _profile = prof.host("GetResolvConf");
                Ok(resolv_conf.lock().unwrap().clone())
            },
        )?;

        // ── Stdin ─────────────────────────────────────────────────
        // Bytes, as stdin has them: a read can end inside a character, and
        // what is piped in need not be text.
        let prof = self.profile.clone();
        target.register_host_function(
            "ReadStdin",
            move || -> hyperlight_host::Result<Vec<u8>> {
                let _profile = prof.host("ReadStdin");
                use std::io::Read;
                let mut data = vec![0u8; 4096];
                let n = std::io::stdin()
                    .read(&mut data)
                    .map_err(|error| hyperlight_host::new_error!("stdin read failed: {}", error))?;
                data.truncate(n);
                Ok(data)
            },
        )?;

        // ── Terminal ──────────────────────────────────────────────
        // Whether the guest's console is a terminal, which programs ask
        // (isatty) to choose colours, prompts and buffering.  Stream 0 is
        // its input and output, one file in the guest: a terminal only
        // where this process's stdin is one and the output reaches one.
        // Stream 1 is its standard error.  Never before the embedder says
        // ([`AppSandbox::console_terminal`]), and asked each time, so a
        // restored guest answers for the run that restored it.
        let console = self.console.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "ConsoleIsTerminal",
            move |stream: i32| -> hyperlight_host::Result<i32> {
                let _profile = prof.host("ConsoleIsTerminal");
                Ok(hostconsole::is_terminal(&console, stream))
            },
        )?;

        // ── Cooperative step ──────────────────────────────────────
        // The guest reports through named host functions, one fact each.
        // They are only recorded here, in order; `absorb` reads them once
        // the entry has halted.
        let events = self.events.clone();
        let prof = self.profile.clone();
        let result = self.result.clone();
        let report_yield = move |ns: u64,
                                 flags: i32,
                                 status: i32,
                                 bytes: Vec<u8>|
              -> hyperlight_host::Result<i32> {
            let _profile = prof.host("Yield");
            Self::record_yield(&events, &result, ns, flags, status, bytes)
                .map_err(|error| HyperlightError::Error(error.to_string()))?;
            Ok(0)
        };
        target.register_host_function("Yield", report_yield.clone())?;
        #[cfg(feature = "command")]
        let executions = self.executions.clone();
        #[cfg(feature = "command")]
        target.register_host_function(
            "CommandYield",
            move |ns: u64,
                  flags: i32,
                  status: i32,
                  bytes: Vec<u8>,
                  records: Vec<u8>|
                  -> hyperlight_host::Result<i32> {
                executions.events(&records)?;
                report_yield(ns, flags, status, bytes)
            },
        )?;
        let events = self.events.clone();
        let prof = self.profile.clone();
        target.register_host_function("DriverReady", move || -> hyperlight_host::Result<i32> {
            let _profile = prof.host("DriverReady");
            events.lock().unwrap().push(Event::DriverReady);
            Ok(0)
        })?;
        let events = self.events.clone();
        let prof = self.profile.clone();
        target.register_host_function("CallStarted", move || -> hyperlight_host::Result<i32> {
            let _profile = prof.host("CallStarted");
            events.lock().unwrap().push(Event::CallStarted);
            Ok(0)
        })?;
        // The call returned: its status, and what it returned (empty:
        // nothing), in one exit.
        let events = self.events.clone();
        let result = self.result.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "CallDone",
            move |status: i32, bytes: Vec<u8>| -> hyperlight_host::Result<i32> {
                let _profile = prof.host("CallDone");
                if !bytes.is_empty() {
                    *result.lock().unwrap() = Some(bytes);
                }
                let done = if status == 0 {
                    Yield::CallDone
                } else {
                    Yield::CallFailed { status }
                };
                events.lock().unwrap().push(Event::Outcome(done));
                Ok(0)
            },
        )?;
        // The embedder's functions, all behind one name: the kernel
        // forwards a driver's HLCALL_IOC_HOSTCALL here as it is.
        let table = self.host_functions.clone();
        let inbox = self.async_inbox.clone();
        #[cfg(feature = "command")]
        let executions = self.executions.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "HostCall",
            move |name: String, args: Vec<u8>| -> hyperlight_host::Result<Vec<u8>> {
                let _profile = prof.host("HostCall");
                #[cfg(feature = "command")]
                let execution = executions.current()?;
                let inbox = &inbox;
                #[cfg(feature = "command")]
                let inbox = execution.as_ref().map_or(inbox, |e| &e.inbox);
                Ok(dispatch_host_call(&table, inbox, &name, &args))
            },
        )?;
        let inbox = self.async_inbox.clone();
        #[cfg(feature = "command")]
        let executions = self.executions.clone();
        target.register_host_function(
            "AsyncHostCallInit",
            move |version: u64| -> hyperlight_host::Result<u64> {
                if version != async_calls::VERSION {
                    return Err(HyperlightError::Error(
                        "incompatible async host-call ABI".into(),
                    ));
                }
                inbox.lock().unwrap().negotiated = true;
                #[cfg(feature = "command")]
                executions.negotiate(&inbox);
                Ok(async_calls::VERSION)
            },
        )?;
        let filesystem = hostfs::register(
            target,
            &self.mounts,
            &self.profile,
            &self.async_inbox,
            #[cfg(feature = "command")]
            &self.executions,
        )?;
        *self.batch_filesystem.lock().unwrap() = filesystem.clone();
        let table = self.host_functions.clone();
        let inbox = self.async_inbox.clone();
        let net = self
            .net
            .clone()
            .unwrap_or_else(|| Arc::new(hostnet::Net::disabled()));
        let prof = self.profile.clone();
        let console = self.console.clone();
        #[cfg(feature = "command")]
        let executions = self.executions.clone();
        target.register_host_function(
            "AsyncHostCallBatch",
            move |bytes: Vec<u8>| -> hyperlight_host::Result<Vec<u8>> {
                let _profile = prof.host("AsyncHostCallBatch");
                #[cfg(feature = "command")]
                let execution = executions.current()?;
                let net = &net;
                #[cfg(feature = "command")]
                let net = execution.as_ref().map_or(net, |e| &e.net);
                let inbox = &inbox;
                #[cfg(feature = "command")]
                let inbox = execution.as_ref().map_or(inbox, |e| &e.inbox);
                async_batch::submit(
                    &bytes,
                    &table,
                    net,
                    inbox,
                    &filesystem,
                    &console,
                    &prof,
                    false,
                )
                .map_err(|error| HyperlightError::Error(error.to_string()))
            },
        )?;
        let events = self.events.clone();
        let prof = self.profile.clone();
        target.register_host_function(
            "CallRejected",
            move || -> hyperlight_host::Result<i32> {
                let _profile = prof.host("CallRejected");
                events.lock().unwrap().push(Event::CallRejected);
                Ok(0)
            },
        )?;
        let events = self.events.clone();
        let prof = self.profile.clone();
        let console = self.console.clone();
        target.register_host_function(
            "Exited",
            move |status: i32| -> hyperlight_host::Result<i32> {
                let _profile = prof.host("Exited");
                // Nothing will finish a character the process left cut short.
                console.finish();
                events
                    .lock()
                    .unwrap()
                    .push(Event::Outcome(Yield::Exited { status }));
                Ok(0)
            },
        )?;

        // The `fs_*` and `net_*` functions are registered on every path, so
        // a restore offers every host function the snapshot's guest can
        // call.  Without a policy the network refuses every `socket()`, so
        // a guest saved under one and restored without it has its sockets
        // die on resume, and one saved without and restored under one gets
        // to use the network.
        match &self.net {
            Some(net) => hostnet::register(
                target,
                net,
                &self.profile,
                &self.async_inbox,
                #[cfg(feature = "command")]
                &self.executions,
            )?,
            None => hostnet::register(
                target,
                &Arc::new(hostnet::Net::disabled()),
                &self.profile,
                &self.async_inbox,
                #[cfg(feature = "command")]
                &self.executions,
            )?,
        }

        Ok(())
    }

    // ── Cooperative step (driven by AppSandbox) ─────────────────────

    /// Whether a runtime driver is serving named calls, per what the
    /// guest has said.
    fn has_driver(&self) -> bool {
        self.guest.lock().unwrap().has_driver
    }

    /// Whether the guest is serving a named call, per what it has said.
    fn call_in_flight(&self) -> bool {
        self.guest.lock().unwrap().call_in_flight
    }

    /// The guest's next timer, from its last `Yield`.
    fn next_wakeup_at(&self) -> Option<Instant> {
        self.guest.lock().unwrap().next_wakeup_at
    }

    /// One VM entry: call `name`, then read what the guest said during it.
    /// The guest runs its scheduler until every thread is blocked and
    /// halts; see [`absorb`](Self::absorb) for how the events reduce.
    fn enter<Args>(&self, sandbox: &mut Sandbox, name: &str, args: Args) -> Result<Yield>
    where
        Args: hyperlight_host::func::ParameterTuple,
    {
        // An entry starts with an empty inbox: a previous one that failed
        // in the hypervisor may have left events behind.
        self.events.lock().unwrap().clear();
        let report = match self
            .profile
            .entry(name, || sandbox.call::<Vec<u8>>(name, args))
        {
            Ok(report) => report,
            Err(e) => {
                // A guest stopped short (an abort, a crash, a cancel) poisons
                // the sandbox: its timeline ends here, and a character it left
                // cut short with it.  A call refused before the guest ran (too
                // large for H2G, say) leaves it going, and the character too.
                if sandbox.status().is_poisoned() {
                    self.console.finish();
                }
                return Err(e.into());
            }
        };
        if !report.is_empty()
            && let Err(error) = self.accept_halt_report(&report)
        {
            self.halt_failed
                .store(true, std::sync::atomic::Ordering::Relaxed);
            self.async_inbox.lock().unwrap().clear();
            self.console.finish();
            return Err(Error::Wait(std::io::Error::other(error.to_string())));
        }
        let yielded = self.absorb()?;
        debug!(?yielded, name, "entry");
        Ok(yielded)
    }

    fn record_yield(
        events: &Mutex<Vec<Event>>,
        result: &Mutex<Option<Vec<u8>>>,
        ns: u64,
        flags: i32,
        status: i32,
        bytes: Vec<u8>,
    ) -> anyhow::Result<()> {
        let until = if ns == 0 {
            None
        } else {
            Some(
                Instant::now()
                    .checked_add(Duration::from_nanos(ns))
                    .ok_or_else(|| anyhow::anyhow!("guest deadline out of range"))?,
            )
        };
        let mut events = events.lock().unwrap();
        if flags & YIELD_CALL_STARTED != 0 {
            events.push(Event::CallStarted);
        }
        if flags & YIELD_CALL_DONE != 0 {
            if !bytes.is_empty() {
                *result.lock().unwrap() = Some(bytes);
            }
            events.push(Event::Outcome(if status == 0 {
                Yield::CallDone
            } else {
                Yield::CallFailed { status }
            }));
        }
        events.push(Event::Outcome(Yield::Blocked { until }));
        Ok(())
    }

    fn accept_halt_report(&self, bytes: &[u8]) -> anyhow::Result<()> {
        let report = async_batch::HaltReport::decode(bytes)?;
        #[cfg(not(feature = "command"))]
        anyhow::ensure!(
            report.execution == 0 && report.events.is_empty(),
            "command halt report requires the command feature"
        );
        #[cfg(feature = "command")]
        let execution = self.executions.owner(report.execution)?;
        let inbox = &self.async_inbox;
        #[cfg(feature = "command")]
        let inbox = execution.as_ref().map_or(inbox, |e| &e.inbox);
        inbox
            .lock()
            .unwrap()
            .check_guest_ids(&report.ids)
            .map_err(anyhow::Error::msg)?;
        // Anchor the deadline before preparing host operations.
        Self::record_yield(
            &self.events,
            &self.result,
            report.ns,
            report.flags,
            report.status,
            report.result.to_vec(),
        )?;
        if !report.batch.is_empty() {
            let filesystem = self.batch_filesystem.lock().unwrap().clone();
            let net = self
                .net
                .clone()
                .unwrap_or_else(|| Arc::new(hostnet::Net::disabled()));
            let net = &net;
            #[cfg(feature = "command")]
            let net = execution.as_ref().map_or(net, |e| &e.net);
            let ids = self.profile.time("halt submissions", || {
                async_batch::submit(
                    report.batch,
                    &self.host_functions,
                    net,
                    inbox,
                    &filesystem,
                    &self.console,
                    &self.profile,
                    true,
                )
            })?;
            let mut inbox = inbox.lock().unwrap();
            for (record, guest_id) in ids.as_chunks::<12>().0.iter().zip(report.ids) {
                let id = u64::from_le_bytes(record[..8].try_into()?);
                inbox.bind_guest_id(id, guest_id);
            }
        }
        #[cfg(feature = "command")]
        self.executions.events(report.events)?;
        Ok(())
    }

    /// Take the events of the entry that just halted, in order, fold them
    /// into the standing picture of the guest, and reduce them to what the
    /// entry amounts to: a terminal event (the call returned, the process
    /// ended) wins; else a `Yield` means a boundary was reached.  A halt
    /// with neither is an error: every kernel on this platform reports one
    /// or the other, so silence is a kernel that is not one of ours or a
    /// dispatch that failed.  A rejected call is an error too: nothing in
    /// the guest could run it.
    fn absorb(&self) -> Result<Yield> {
        let events = std::mem::take(&mut *self.events.lock().unwrap());
        let mut guest = self.guest.lock().unwrap();
        let mut terminal = None;
        let mut boundary = None;
        let mut rejected = false;

        guest.next_wakeup_at = None;
        for event in events {
            match event {
                Event::Outcome(Yield::Blocked { until }) => {
                    guest.next_wakeup_at = until;
                    boundary = Some(Yield::Blocked { until });
                }
                Event::Outcome(Yield::Exited { status }) => {
                    terminal = Some(Yield::Exited { status });
                }
                Event::Outcome(done @ (Yield::CallDone | Yield::CallFailed { .. })) => {
                    guest.call_in_flight = false;
                    // A failed call's result, should a driver send one, is
                    // not the call's.
                    if matches!(done, Yield::CallFailed { .. }) {
                        *self.result.lock().unwrap() = None;
                    }
                    terminal = Some(done);
                }
                Event::DriverReady => guest.has_driver = true,
                Event::CallStarted => guest.call_in_flight = true,
                Event::CallRejected => rejected = true,
            }
        }
        if rejected {
            return Err(Error::CallRejected);
        }
        terminal.or(boundary).ok_or(Error::GuestSilent)
    }

    /// Forget everything heard: the guest state the picture described was
    /// just replaced by a restored snapshot.  The `resume` entry that
    /// follows has the guest say again what still holds.
    fn forget(&self) {
        self.events.lock().unwrap().clear();
        // A result from the timeline the restore discarded is not this one's,
        // nor is the start of a character it printed.
        *self.result.lock().unwrap() = None;
        self.console.forget();
        *self.guest.lock().unwrap() = Guest::default();
        // The kernel's copy of the environment is the snapshot's.
        self.env_version
            .store(next_env_version(), std::sync::atomic::Ordering::Relaxed);
    }

    /// Whether anything can make the guest runnable again: a pending
    /// timer, or a host socket that can still produce an event.  False
    /// means the guest is blocked for good: nothing the host watches, or
    /// could watch, will ever change its state.
    fn can_wake(&self) -> bool {
        self.next_wakeup_at().is_some() || self.net.as_ref().is_some_and(|n| n.has_waitable())
    }
}

// ── CPIO helpers (private) ─────────────────────────────────────────────

/// Scan a newc-format CPIO archive for a Hyperlight driver binary.
///
/// The initrd is a CPIO archive containing the guest's root filesystem.
/// This function walks entries looking for `usr/local/bin/hl_*` or
/// `usr/bin/hl_*` — the conventional path for Hyperlight driver binaries
/// (e.g. `hl_pydriver`, `hl_nodedriver`) — and returns the first match
/// as a guest-absolute path.
///
/// Used internally by [`SandboxBuilder::boot`] to auto-detect the entry
/// point so callers don't need to set one manually.
fn find_cpio_entry(path: &Path) -> Option<String> {
    scan_cpio(path).entry
}

/// The runtime driver a rootfs CPIO carries (`/usr/local/bin/hl_pydriver`,
/// …), the guest's entry point when none is named; `None` for an image
/// that runs a program of its own.
pub fn driver_entry(initrd: &Path) -> Option<String> {
    find_cpio_entry(initrd)
}

/// What a single pass over a CPIO archive found.
#[derive(Default)]
struct CpioScan {
    /// The driver entry point (`/usr/local/bin/hl_pydriver`), if any.
    entry: Option<String>,
    /// The runtime name from `etc/hluk-runtime`, if the image carries
    /// one.  Images that share a driver binary (the `agent` image and
    /// `python-shell` both use `hl_pywarmdriver`) write this file so
    /// [`default_scratch_mb`] sizes them correctly; without it, the
    /// driver-based fallback applies and the scratch hint fires when
    /// the rootfs outgrows that.
    runtime: Option<String>,
}

/// Scan a CPIO archive in one pass for the driver entry point and an
/// optional runtime marker file.
fn scan_cpio(path: &Path) -> CpioScan {
    scan_cpio_inner(path).unwrap_or_default()
}

fn scan_cpio_inner(path: &Path) -> Option<CpioScan> {
    let mut file = File::open(path).ok()?;
    let mut header = [0u8; 110];
    let mut entry = None;
    let mut runtime = None;

    loop {
        if file.read_exact(&mut header).is_err() {
            break;
        }

        let magic = std::str::from_utf8(&header[0..6]).ok()?;
        if magic != "070701" && magic != "070702" {
            break;
        }

        let namesize = u32::from_str_radix(std::str::from_utf8(&header[94..102]).ok()?, 16).ok()?;
        let filesize = u64::from_str_radix(std::str::from_utf8(&header[54..62]).ok()?, 16).ok()?;

        let mut name_buf = vec![0u8; namesize as usize];
        file.read_exact(&mut name_buf).ok()?;
        let name = std::str::from_utf8(&name_buf).ok()?.trim_end_matches('\0');

        if name == "TRAILER!!!" {
            break;
        }

        let name_padding = (4 - ((110 + namesize) % 4)) % 4;
        file.seek(SeekFrom::Current(name_padding as i64)).ok()?;

        if entry.is_none()
            && (name.starts_with("usr/local/bin/hl_") || name.starts_with("usr/bin/hl_"))
        {
            entry = Some(format!("/{name}"));
        }

        // A rootfs may carry its runtime name so scratch memory can be
        // sized even when the driver binary is shared between images.
        if runtime.is_none() && name == "etc/hluk-runtime" && filesize < 64 {
            let mut buf = vec![0u8; filesize as usize];
            if file.read_exact(&mut buf).is_ok() {
                if let Ok(s) = std::str::from_utf8(&buf) {
                    let s = s.trim();
                    if !s.is_empty() {
                        runtime = Some(s.to_string());
                    }
                }
                let data_padding = (4 - (filesize % 4)) % 4;
                file.seek(SeekFrom::Current(data_padding as i64)).ok()?;
                if entry.is_some() {
                    break;
                }
                continue;
            }
        }

        let data_padding = (4 - (filesize % 4)) % 4;
        file.seek(SeekFrom::Current((filesize + data_padding) as i64))
            .ok()?;

        if entry.is_some() && runtime.is_some() {
            break;
        }
    }

    Some(CpioScan { entry, runtime })
}

/// Resolve the entry point: explicit value → auto-detected from initrd → None.
fn resolve_entry(entry: &Option<String>, initrd: &Option<PathBuf>) -> Option<String> {
    if let Some(e) = entry {
        return Some(e.clone());
    }
    if let Some(path) = initrd
        && let Some(detected) = find_cpio_entry(path)
    {
        info!(entry = %detected, "auto-detected driver entry point");
        return Some(detected);
    }
    None
}

// ── Public API ─────────────────────────────────────────────────────────

/// Mounts the kernel takes: its resume-time reconcile keeps this many
/// (`HOSTFS_RESUME_MOUNTS_MAX` in lib/hostfs).
pub const MOUNTS_MAX: usize = 32;

/// Bytes of `vfs.fstab` entries the kernel takes: its cmdline buffer holds
/// 4 KiB, less the program name, the entry point and the parameter's own
/// syntax; its resume-time list buffer is larger.
pub const FSTAB_ENTRIES_MAX: usize = 3584;

/// The guest's mount table for `mounts`, as `vfs.fstab` entries: one
/// hostfs entry per mount, whose source-device field is the mount's index
/// (hostfs routes host calls by it) and whose options make the mount
/// point and say whether the mount answers at once (a host directory's
/// does, a backend's may not).  A fresh guest reads them off its cmdline ([`fstab_arg`]); a
/// restored guest fetches them through `GetMounts` on its `resume` entry.
/// The list is unquoted: entries are separated by spaces and fields by
/// colons, so a guest path holding either is refused here, where the
/// error can say why.
fn fstab_entries(mounts: &[Mount]) -> Result<String> {
    let mut entries = String::new();
    for (i, m) in mounts.iter().enumerate() {
        let unfit = |c: char| c.is_whitespace() || matches!(c, ':' | '[' | ']');
        if !m.guest_path.starts_with('/') || m.guest_path.contains(unfit) {
            return Err(Error::MountPath {
                guest_path: m.guest_path.clone(),
            });
        }
        if i > 0 {
            entries.push(' ');
        }
        // Format: sdev:path:drv:flags:opts:ukopts.  flags: MNT_RDONLY is
        // 0x1.  ukopts: mkmp creates the mount point if missing.  No
        // quotes: uk_libparam does not strip them.
        let flags = if m.readonly { "0x1" } else { "0x0" };
        // opts: a host directory answers every call at once, so the guest
        // makes its calls for the mount without parking the calling thread
        // (hostfs_call_int() in the kernel says what parking would risk).
        // A backend may take its time: its mount's calls park.
        let opts = if m.backend.is_none() { "immediate" } else { "" };
        // Without trailing slashes, as the kernel keeps a mount point:
        // one with them would not match its own mount on a restore.
        let path = match m.guest_path.trim_end_matches('/') {
            "" => "/",
            path => path,
        };
        write!(entries, "{i}:{path}:hostfs:{flags}:{opts}:mkmp").unwrap();
    }
    if mounts.len() > MOUNTS_MAX || entries.len() > FSTAB_ENTRIES_MAX {
        return Err(Error::MountTable {
            mounts: mounts.len(),
            bytes: entries.len(),
        });
    }
    Ok(entries)
}

/// The kernel's `vfs.fstab` cmdline parameter for `mounts` (empty for
/// none): [`fstab_entries`] in the brackets uk_libparam expects.
fn fstab_arg(mounts: &[Mount]) -> Result<String> {
    let entries = fstab_entries(mounts)?;
    if entries.is_empty() {
        return Ok(entries);
    }
    Ok(format!(" vfs.fstab=[{entries}]"))
}

/// MiB to bytes, saturating: a size that overflows is larger than any
/// hyperlight accepts, so it is rejected as too big, against the maximum
/// memory size.
fn mb_to_bytes(mb: usize) -> usize {
    mb.saturating_mul(MIB)
}

/// Assemble the uninitialized sandbox and its [`GuestConfig`] from the
/// pieces a [`SandboxBuilder`] gathered.  `kernel` is `None` for the
/// embedded [`KERNEL`], `Some` for an external one; `initrd` is `None`
/// for a self-contained kernel that carries its own workload.
#[allow(clippy::too_many_arguments)]
fn assemble_sandbox(
    kernel: &Option<PathBuf>,
    initrd: &Option<PathBuf>,
    entry: &Option<String>,
    boot_commands: bool,
    scratch_mb: usize,
    mounts: Vec<Mount>,
    network: Option<NetworkPolicy>,
    listen_ports: Option<ListenPorts>,
    listen_redirect: Option<IpAddr>,
    host_functions: HostFunctionTable,
    guest_log_level: Option<tracing::level_filters::LevelFilter>,
    console: Console,
) -> Result<(VmBuilder, GuestConfig)> {
    let scratch_size = mb_to_bytes(scratch_mb);
    info!(scratch_mb, "guest memory");
    let mut builder = match kernel {
        Some(path) => {
            info!(path = %path.display(), "booting external kernel (advanced)");
            VmBuilder::from_file(path)
        }
        None => VmBuilder::from_bytes(KERNEL),
    };
    builder = apply_transport(builder.scratch_size(scratch_size));
    if let Some(level) = guest_log_level {
        builder = builder.guest_log_level(level);
    }

    // Permit the guest to touch the MSRs the Unikraft kernel programs
    builder = apply_guest_msrs(builder)?;

    let (initrd_base, initrd_size) = if let Some(path) = initrd {
        // The builder maps the file when it builds the sandbox, and the
        // guest is told the size now: the file's, in host pages, as the
        // mapping covers it.  A file it cannot map fails the build, as
        // mapping it here did.
        builder = builder.mapped_file_cow(path, INITRD_MAP_BASE);
        let page = page_size::get() as u64;
        let size = std::fs::metadata(path).map_or(0, |m| m.len().div_ceil(page) * page);
        info!(
            path = %path.display(),
            size,
            gpa = format_args!("{INITRD_MAP_BASE:#x}"),
            "initrd to map at boot",
        );
        (INITRD_MAP_BASE, size)
    } else {
        (0, 0)
    };

    let entry = if boot_commands {
        None
    } else {
        resolve_entry(entry, initrd)
    };

    // Build the kernel command line.
    //
    // Unikraft's uklibparam parser requires a `--` separator between
    // kernel parameters (like vfs.fstab) and application arguments
    // (like the entry point path).  Without `--`, uklibparam skips
    // parsing entirely and cmdline parameters are silently ignored.
    //
    // Layout: <progname> [kernel params...] -- [entry point]
    let mut cmdline = "unikraft-hyperlight".to_string();

    cmdline.push_str(&fstab_arg(&mounts)?);

    // Entry point path.  The `--` separator is needed only when there
    // are kernel params (like vfs.fstab) before it — uklibparam strips
    // everything up to `--` and adjusts argv so the elfloader sees the
    // driver path at argv[1].  Without kernel params, skip `--` so
    // argv[1] is the path directly (uklibparam's scan returns 0 for a
    // leading `--` and skips adjustment).
    if let Some(e) = &entry {
        if !mounts.is_empty() {
            write!(cmdline, " -- {e}").unwrap();
        } else {
            write!(cmdline, " {e}").unwrap();
        }
    } else if boot_commands && !mounts.is_empty() {
        cmdline.push_str(" --");
    }

    let config = GuestConfig::new(
        cmdline,
        Some(scratch_size),
        initrd_base,
        initrd_size,
        mounts,
        network,
        listen_ports,
        listen_redirect,
    )
    .with_host_functions(host_functions)
    .with_console(console);
    #[cfg(feature = "command")]
    let config = {
        let mut config = config;
        config.boot_commands = boot_commands;
        config
    };

    let mut host_funcs = HostFunctions::default();
    config.register(&mut host_funcs)?;
    let builder = builder.host_functions(host_funcs);

    debug!(cmdline = %config.cmdline, "sandbox created");

    Ok((builder, config))
}

/// Builds and boots a sandbox.
///
/// Pick a source — [`from_initrd`](SandboxBuilder::from_initrd) (a CPIO rootfs on the
/// embedded kernel, the usual case), [`from_kernel`](SandboxBuilder::from_kernel) (a
/// self-contained external kernel), or [`from_snapshot`](SandboxBuilder::from_snapshot)
/// (resume a saved guest) — chain the settings you need, then
/// [`boot`](SandboxBuilder::boot).  Everything but the source has a default, so
/// `SandboxBuilder::from_initrd(path).boot()` is a complete call.
///
/// [`boot`](SandboxBuilder::boot) brings the guest to a running state (evolving a fresh
/// guest, or restoring a snapshot) and hands back a [`AppSandbox`].
/// With the `command` feature, `boot_commands` instead boots without an application
/// entry and returns a `command::CommandSandbox`. Command snapshots use a
/// distinct `CommandSandboxBuilder` that cannot return an app sandbox.
///
/// ```no_run
/// use hyperlight_unikraft::{SandboxBuilder, Mount, NetworkPolicy};
///
/// # #[tokio::main(flavor = "current_thread")]
/// # async fn main() -> hyperlight_unikraft::Result<()> {
/// let mut sandbox = SandboxBuilder::from_initrd("rootfs/python.cpio")
///     .scratch_mb(256)
///     .mount(Mount::ro("/data", "/mnt/data"))
///     .network(NetworkPolicy::AllowAll)
///     .env("GREETING", "hi")
///     .boot()?;
/// sandbox.run("import os; print(os.environ['GREETING'])").await?;
/// # Ok(())
/// # }
/// ```
pub struct SandboxBuilder<Mode = AppSandbox> {
    mode: std::marker::PhantomData<fn() -> Mode>,
    kernel: Option<PathBuf>,
    initrd: Option<PathBuf>,
    entry: Option<String>,
    scratch_mb: Option<usize>,
    /// When set, booting restores this snapshot instead of
    /// booting a fresh guest; `kernel`/`initrd`/`entry`/`scratch_mb` are
    /// then an error (the snapshot carries them).
    snapshot: Option<Arc<Snapshot>>,
    #[cfg(feature = "command")]
    snapshot_files: Vec<Arc<tempfile::TempDir>>,
    #[cfg(feature = "command")]
    command_state: Option<command::execution::ExecutionSnapshot>,
    mounts: Vec<Mount>,
    network: Option<NetworkPolicy>,
    listen_ports: Option<ListenPorts>,
    listen_redirect: Option<IpAddr>,
    env_vars: Vec<(String, String)>,
    resolv_conf: Option<String>,
    host_functions: std::collections::BTreeMap<String, RegisteredHostFunction>,
    profile: Option<bool>,
    output_limit: usize,
    echo_output: bool,
    console_terminal: bool,
    guest_log_level: Option<tracing::level_filters::LevelFilter>,
    on_interrupt_handle: Option<InterruptHandleHook>,
}

/// A builder that restores a command snapshot without exposing an [`AppSandbox`].
///
/// Created by [`SandboxBuilder::from_command_snapshot`]. It supports the same
/// configuration methods, but finishes only with
/// [`boot_commands`](Self::boot_commands), not `boot`.
#[cfg(feature = "command")]
pub type CommandSandboxBuilder = SandboxBuilder<command::CommandSandbox>;

// A builder is made on one thread and booted on another, or shared before
// the boot.
const _: () = {
    fn send_sync<T: Send + Sync>() {}
    let _ = send_sync::<SandboxBuilder>;
    #[cfg(feature = "command")]
    let _ = send_sync::<CommandSandboxBuilder>;
};

impl<Mode> SandboxBuilder<Mode> {
    /// A builder with no source and every setting at its default.
    fn empty() -> Self {
        Self {
            mode: std::marker::PhantomData,
            kernel: None,
            initrd: None,
            entry: None,
            scratch_mb: None,
            snapshot: None,
            #[cfg(feature = "command")]
            snapshot_files: Vec::new(),
            #[cfg(feature = "command")]
            command_state: None,
            mounts: Vec::new(),
            network: None,
            listen_ports: None,
            listen_redirect: None,
            env_vars: Vec::new(),
            resolv_conf: None,
            host_functions: std::collections::BTreeMap::new(),
            profile: None,
            output_limit: usize::MAX,
            echo_output: true,
            console_terminal: false,
            guest_log_level: None,
            on_interrupt_handle: None,
        }
    }
}

impl SandboxBuilder {
    /// Boot the embedded kernel with `path` — a CPIO archive — as the guest
    /// rootfs.  The usual entry point: the workload lives in the rootfs.
    pub fn from_initrd(path: impl Into<PathBuf>) -> Self {
        Self {
            initrd: Some(path.into()),
            ..Self::empty()
        }
    }

    /// Boot an external kernel that carries its own workload — a native
    /// app-in-kernel build, or a locally built `elfloader_hyperlight-<arch>`
    /// for kernel development.
    ///
    /// **Advanced.** The embedded kernel is the only combination this crate is
    /// tested against; an external kernel must match the ABI the host expects
    /// (entry ABI, load/base address, and the host-function set the drivers
    /// rely on) or the guest faults at boot.  Add an [`initrd`](Self::initrd)
    /// if the external kernel also wants a rootfs.
    pub fn from_kernel(path: impl Into<PathBuf>) -> Self {
        Self {
            kernel: Some(path.into()),
            ..Self::empty()
        }
    }

    /// Resume a guest from a saved snapshot instead of booting a fresh one.
    /// The snapshot carries the guest's cmdline/initrd/layout, so the
    /// kernel/initrd/entry/scratch settings do not apply here.
    ///
    /// The guest re-establishes its own host sockets on its first step: a
    /// listener is bound again (its port must be in this sandbox's
    /// [`listen_ports`](Self::listen_ports); under
    /// [`redirect_listeners`](Self::redirect_listeners), on a new port of
    /// the host's), and connections whose peers
    /// died with the old host read as closed.  Nothing needs to be saved
    /// beside the snapshot.
    ///
    /// The [`mount`](Self::mount)s given here are the restored guest's: on
    /// its `resume` entry the kernel makes its mount table match them, so a
    /// snapshot saved without mounts serves any mount set.
    ///
    /// The sandbox gets the snapshot's scratch size: `mb` for a snapshot
    /// from [`AppSandbox::snapshot_with_scratch_mb`].
    pub fn from_snapshot(snapshot: Arc<Snapshot>) -> Self {
        Self {
            snapshot: Some(snapshot),
            ..Self::empty()
        }
    }

    /// Restore a command sandbox, including its parked executions and pending
    /// stdin, but not output already delivered to host pipes.
    /// Configure host functions, mounts and network policy, then call
    /// [`CommandSandboxBuilder::boot_commands`].
    /// No command is driven until its child handle is reacquired and polled.
    ///
    /// The returned builder cannot expose an app sandbox, whose snapshot API
    /// would omit the command metadata:
    ///
    /// ```compile_fail
    /// use hyperlight_unikraft::{SandboxBuilder, command::CommandSnapshot};
    /// fn restore(snapshot: &CommandSnapshot) {
    ///     let app = SandboxBuilder::from_command_snapshot(snapshot).boot();
    /// }
    /// ```
    #[cfg(feature = "command")]
    pub fn from_command_snapshot(snapshot: &command::CommandSnapshot) -> CommandSandboxBuilder {
        SandboxBuilder {
            snapshot: Some(snapshot.guest.clone()),
            snapshot_files: snapshot.files.clone(),
            command_state: Some(snapshot.executions.clone()),
            ..SandboxBuilder::empty()
        }
    }

    /// [`from_snapshot`](Self::from_snapshot) with the snapshot read from
    /// `dir`, where [`AppSandbox::snapshot_to`] or [`save_snapshot`] wrote it.
    pub fn from_snapshot_dir(dir: impl AsRef<Path>) -> Result<Self> {
        Ok(Self::from_snapshot(load_snapshot(dir)?))
    }

    /// [`from_command_snapshot`](Self::from_command_snapshot) with a snapshot
    /// read from `dir` by [`load_command_snapshot`]. Configure host resources
    /// again, then call [`CommandSandboxBuilder::boot_commands`].
    #[cfg(feature = "command")]
    pub fn from_command_snapshot_dir(dir: impl AsRef<Path>) -> Result<CommandSandboxBuilder> {
        Ok(Self::from_command_snapshot(&load_command_snapshot(dir)?))
    }

    /// Register the host functions, bring the guest to a running state, and
    /// return it as an [`AppSandbox`].
    ///
    /// A fresh guest ([`from_initrd`](Self::from_initrd) /
    /// [`from_kernel`](Self::from_kernel)) is evolved (booted); a
    /// [`from_snapshot`](Self::from_snapshot) source is restored.
    /// The entry itself needs no executor. Host calls queued during boot
    /// or resume are driven by subsequent async driving methods.
    pub fn boot(self) -> Result<AppSandbox> {
        self.boot_inner(false)
    }
}

impl<Mode> SandboxBuilder<Mode> {
    /// CPIO rootfs to map for the guest (see [`SandboxBuilder::from_initrd`]).
    pub fn initrd(mut self, path: impl Into<PathBuf>) -> Self {
        self.initrd = Some(path.into());
        self
    }

    /// Swap in an external kernel (see [`SandboxBuilder::from_kernel`] for
    /// the ABI caveats).
    pub fn kernel(mut self, path: impl Into<PathBuf>) -> Self {
        self.kernel = Some(path.into());
        self
    }

    /// Override the auto-detected guest entry point for [`SandboxBuilder::boot`].
    /// Ignored by `boot_commands` (available with the `command` feature).
    pub fn entry(mut self, entry: impl Into<String>) -> Self {
        self.entry = Some(entry.into());
        self
    }

    /// Scratch memory in MiB.  Without it, [`default_scratch_mb`] of the
    /// initrd, or [`DEFAULT_SCRATCH_MB`] for a kernel with none.
    pub fn scratch_mb(mut self, mb: usize) -> Self {
        self.scratch_mb = Some(mb);
        self
    }

    /// Add one host-directory mount.
    pub fn mount(mut self, mount: Mount) -> Self {
        self.mounts.push(mount);
        self
    }

    /// Add several host-directory mounts.
    pub fn mounts(mut self, mounts: impl IntoIterator<Item = Mount>) -> Self {
        self.mounts.extend(mounts);
        self
    }

    /// Enable host networking under the given policy.
    pub fn network(mut self, policy: NetworkPolicy) -> Self {
        self.network = Some(policy);
        self
    }

    /// Ports the guest may bind for inbound connections.  Without a
    /// [`network`](Self::network) policy the guest can only serve on them:
    /// it may open no connection of its own.
    pub fn listen_ports(mut self, ports: ListenPorts) -> Self {
        self.listen_ports = Some(ports);
        self
    }

    /// Bind the guest's TCP listeners at `ip`, on ports the host picks,
    /// whatever address and port the guest asks for: a guest that binds
    /// `0.0.0.0:80` is reachable at `ip` only, and two sandboxes restored
    /// from one snapshot each get a port of their own.
    /// [`AppSandbox::listen_addr`] says where the guest's port is.  The
    /// command API exposes the same lookup on each child handle, so commands
    /// sharing a guest port remain distinguishable. The
    /// guest still sees the address it bound (`getsockname`), for the
    /// listener and the connections it accepts, and its port must still
    /// be in [`listen_ports`](Self::listen_ports).  Applies only with a
    /// [`network`](Self::network) policy or listen ports.
    ///
    /// The host cannot tell a listener from a client choosing its source
    /// address before `listen` or `connect`, so a stream socket bound to a
    /// port of the guest's choosing is bound at `listen` (at `ip`) or at
    /// `connect` (where the guest asked); two may not have one guest port
    /// (`EADDRINUSE`).  One bound to port 0 is bound at `ip` at once, so
    /// the guest can ask which port it got before it listens, and is known
    /// by that port; a connect from it comes from `ip`.  Datagram sockets
    /// are bound where the guest asks.
    ///
    /// An IPv4 `ip` serves the guest's IPv6 sockets as its IPv4-mapped
    /// form; an IPv6 one serves IPv4 sockets only if it has an IPv4
    /// counterpart (IPv4-mapped, `::1` or `::`), and their `listen` fails
    /// with `EAFNOSUPPORT` otherwise.
    ///
    /// ```no_run
    /// # use std::net::Ipv4Addr;
    /// # use hyperlight_unikraft::{ListenPorts, SandboxBuilder};
    /// let mut sandbox = SandboxBuilder::from_initrd("rootfs/python.cpio")
    ///     .listen_ports(ListenPorts::from_ports([8080]))
    ///     .redirect_listeners(Ipv4Addr::LOCALHOST)
    ///     .boot()?;
    /// sandbox.submit("import socket; s = socket.socket(); s.bind(('0.0.0.0', 8080)); s.listen(); s.accept()")?;
    /// // 127.0.0.1 and a port of the host's.
    /// let addr = sandbox.listen_addr(8080).expect("the guest listens on 8080");
    /// # Ok::<(), hyperlight_unikraft::Error>(())
    /// ```
    pub fn redirect_listeners(mut self, ip: impl Into<IpAddr>) -> Self {
        self.listen_redirect = Some(ip.into());
        self
    }

    /// Set a guest environment variable (repeatable).
    pub fn env(mut self, key: impl Into<String>, value: impl Into<String>) -> Self {
        self.env_vars.push((key.into(), value.into()));
        self
    }

    /// The guest's `/etc/resolv.conf`: the kernel writes `content` there at
    /// boot, and again on a restore, so a snapshot resolves names where it
    /// now runs rather than where it was taken.  Without this the rootfs's
    /// own file stands.  `options single-request` is added unless present,
    /// since parallel A and AAAA queries do not work through the socket
    /// layer.
    pub fn resolv_conf(mut self, content: impl Into<String>) -> Self {
        self.resolv_conf = Some(content.into());
        self
    }

    /// Profile where this sandbox's time goes, host side: each VM entry
    /// split into guest and host function time, each host function, and
    /// Hyperlight's boot and restore.  [`AppSandbox::profile`] reports it.
    /// Also on with `HLUK_PROFILE=1`; `profile(false)` overrides that.
    pub fn profile(mut self, on: bool) -> Self {
        self.profile = Some(on);
        self
    }

    /// Offer the guest a function of the host's, by name: the way to give
    /// code in the sandbox one capability rather than a directory or the
    /// network.  It takes the guest's argument text and returns its result
    /// text, or an error message the guest raises; the drivers pass JSON.
    /// JavaScript calls it as `host.call(name, ...args)` (quickjs, node),
    /// and in quickjs `a.b` is also the export `b` of the module `host:a`;
    /// Python as `hyperlight.call(name, *args)` or `hyperlight.host.a.b()`
    /// (python, python-shell, agent); C# as `Host.Call(name, args)`
    /// (dotnet-jit); Java as `Host.call(name, args)` (java); PHP as
    /// `Hyperlight\call($name, ...$args)` (php); the wasmtime image
    /// satisfies a module's or a component's import `a.b` with it.
    ///
    /// ```no_run
    /// # use hyperlight_unikraft::SandboxBuilder;
    /// # #[tokio::main(flavor = "current_thread")]
    /// # async fn main() -> hyperlight_unikraft::Result<()> {
    /// let mut sandbox = SandboxBuilder::from_initrd("rootfs/quickjs.cpio")
    ///     .host_function("math.add", |args| {
    ///         let [a, b]: [f64; 2] = serde_json::from_str(args).map_err(|e| e.to_string())?;
    ///         Ok((a + b).to_string())
    ///     })
    ///     .boot()?;
    /// sandbox.run("import { add } from 'host:math'; console.log(add(2, 3))").await?;
    /// # Ok(())
    /// # }
    /// ```
    ///
    /// Registered with the sandbox, not the guest, so a guest restored from
    /// a snapshot calls the functions of the builder that restores it.
    /// Calls use the same batching and completion path as async handlers.
    /// The callback runs lazily on the driving executor, outside VM entry;
    /// keep it short and nonblocking. For blocking work, register an async
    /// handler that explicitly offloads to a blocking pool.
    pub fn host_function<F>(mut self, name: impl Into<String>, function: F) -> Self
    where
        F: Fn(&str) -> std::result::Result<String, String> + Send + Sync + 'static,
    {
        self.host_functions.insert(
            name.into(),
            RegisteredHostFunction::Sync(Arc::new(function)),
        );
        self
    }

    /// Register a host function whose work runs outside the VM entry.
    ///
    /// Arguments and results have the same JSON convention as
    /// [`host_function`](Self::host_function). Only the calling guest
    /// thread parks. Await [`AppSandbox::run`] or
    /// [`AppSandbox::step`] to drive its future. The factory is
    /// invoked lazily by the executor, so it may construct Tokio timers.
    /// Sync and async registrations share a namespace; the last wins.
    /// Restoring a pending-call snapshot interrupts unfinished calls with
    /// EINTR; the host never invokes their factories again automatically.
    ///
    /// ```no_run
    /// use hyperlight_unikraft::SandboxBuilder;
    /// #[tokio::main(flavor = "current_thread")]
    /// async fn main() -> hyperlight_unikraft::Result<()> {
    ///     let mut sandbox = SandboxBuilder::from_initrd("rootfs/python.cpio")
    ///         .async_host_function("later", |args| async move {
    ///             tokio::time::sleep(std::time::Duration::from_millis(10)).await;
    ///             Ok(args)
    ///         })
    ///         .boot()?;
    ///     sandbox.run("import hyperlight; hyperlight.call('later', 42)").await
    /// }
    /// ```
    pub fn async_host_function<F, Fut>(mut self, name: impl Into<String>, function: F) -> Self
    where
        F: Fn(String) -> Fut + Send + Sync + 'static,
        Fut: std::future::Future<Output = std::result::Result<String, String>> + Send + 'static,
    {
        self.host_functions.insert(
            name.into(),
            RegisteredHostFunction::Async(closure_handler(function)),
        );
        self
    }

    /// Keep at most `bytes` of the guest's output for
    /// [`drain_output`](AppSandbox::drain_output) between drains, and at
    /// most `bytes` of its standard error for
    /// [`drain_stderr`](AppSandbox::drain_stderr).  The host keeps the
    /// beginning, cut between characters, and counts what it leaves out
    /// ([`take_output`](AppSandbox::take_output)); the guest carries on,
    /// told its writes succeeded.  Unlimited by default; `0` keeps nothing.
    ///
    /// Enforced on the host, so no guest code gets past it, and the same
    /// for a fresh guest and a restored one.  What the guest prints while it
    /// boots counts toward the first drain; drain after every call to give
    /// each its own budget.  It bounds what the host keeps, not the echo:
    /// all of it still reaches this process's stdout and stderr unless
    /// [`echo_output(false)`](Self::echo_output).
    ///
    /// ```no_run
    /// # use hyperlight_unikraft::SandboxBuilder;
    /// # #[tokio::main(flavor = "current_thread")]
    /// # async fn main() -> hyperlight_unikraft::Result<()> {
    /// let mut sandbox = SandboxBuilder::from_initrd("rootfs/python.cpio")
    ///     .output_limit(1 << 20)
    ///     .echo_output(false)
    ///     .boot()?;
    /// sandbox.drain_output(); // the boot's
    /// sandbox.run("print('x' * (2 << 20))").await?;
    /// let output = sandbox.take_output();
    /// assert_eq!(output.text.len(), 1 << 20);
    /// assert!(output.truncated());
    /// # Ok(())
    /// # }
    /// ```
    pub fn output_limit(mut self, bytes: usize) -> Self {
        self.output_limit = bytes;
        self
    }

    /// Whether the guest's output also goes to this process's stdout, and
    /// its standard error to this process's stderr, as it is written.  On by
    /// default; off, the output is only captured, up to
    /// [`output_limit`](Self::output_limit).
    pub fn echo_output(mut self, on: bool) -> Self {
        self.echo_output = on;
        self
    }

    /// Whether the guest may see its console as a terminal from the start
    /// (see [`AppSandbox::console_terminal`]); off by default.
    pub fn console_terminal(mut self, on: bool) -> Self {
        self.console_terminal = on;
        self
    }

    /// The most verbose of the guest kernel's messages it sends to the
    /// host's log: Hyperlight's guest log, which the host logs through
    /// `tracing` as target `hyperlight_guest`, apart from the guest's
    /// output.  Unset, a fresh guest takes Hyperlight's default (from
    /// `RUST_LOG`, else errors), and a restored one keeps its snapshot's.
    pub fn guest_log_level(mut self, level: tracing::level_filters::LevelFilter) -> Self {
        self.guest_log_level = Some(level);
        self
    }

    /// Hand `f` the sandbox's interrupt handle (the one
    /// [`AppSandbox::interrupt_handle`] returns) as soon as the sandbox
    /// exists, before [`SandboxBuilder::boot`] or `boot_commands` returns.
    /// From a snapshot, that
    /// is before the `resume` entry, so a guest that spins there can be
    /// stopped: a kill that cancels the entry fails `boot` with
    /// `Error::Hyperlight(ExecutionCanceledByHost)` and frees the sandbox.
    /// A kill that races the end of the entry can lose: the guest halts as
    /// the kill lands, whatever `kill` returned, and `boot` succeeds.  A
    /// fresh guest boots inside Hyperlight's `evolve`, before there is a
    /// handle, so there `f` gets it after the boot, with no entry left to
    /// come; `boot` can still fail after it ([`Error::GuestSilent`], say),
    /// and the handle then belongs to a sandbox that is gone, where `kill`
    /// does nothing and returns `false`.  If `boot` fails before the
    /// sandbox exists ([`Error::HostFunctionName`] or
    /// [`Error::SnapshotSettings`], say, or a snapshot Hyperlight cannot
    /// make a sandbox from, or a fresh guest whose `evolve` fails), `f` is
    /// never called, only dropped: a channel it would send on disconnects.
    ///
    /// `f` runs on `boot`'s thread, before any entry still to come: it
    /// should not block, as `boot` waits for it, and a panic in it unwinds
    /// out of `boot`.  Kill from another thread.  A kill counts only once
    /// Hyperlight has started the guest call, which clears earlier kills
    /// as it begins, so one made earlier, in `f` say, is dropped.  A kill
    /// after the call has started but while the vCPU is not running
    /// (before it enters the guest, or during a host function call) has
    /// nothing to signal, so `kill` returns `false`, yet the call is
    /// cancelled when the vCPU next runs, if it does.  So keep killing
    /// until `kill` returns `true` or `boot` returns, then stop the killer,
    /// and wait for it, before the sandbox's next guest call: a late kill
    /// would cancel that call.
    pub fn on_interrupt_handle<F>(mut self, f: F) -> Self
    where
        F: FnOnce(Arc<dyn hyperlight_host::hypervisor::InterruptHandle>) + Send + 'static,
    {
        self.on_interrupt_handle = Some(Mutex::new(Box::new(f)));
        self
    }

    /// Boot directly into a [`command::CommandSandbox`], without an application entry.
    ///
    /// Ignores [`entry`](Self::entry) and the rootfs's auto-detected driver.
    /// Only kernel infrastructure and the command service start; applications
    /// run when explicitly spawned as commands. The sandbox stays alive with
    /// no commands, including after its last command exits. No executor is
    /// needed for this boot.
    ///
    /// Restores command snapshots supplied by
    /// [`SandboxBuilder::from_command_snapshot`]. App snapshots are rejected
    /// before entering the guest; restore them with [`SandboxBuilder::boot`].
    #[cfg(feature = "command")]
    pub fn boot_commands(mut self) -> Result<command::CommandSandbox> {
        if self.snapshot.is_some()
            && !self
                .command_state
                .as_ref()
                .is_some_and(|state| state.command_only)
        {
            return Err(Error::Wait(std::io::Error::new(
                std::io::ErrorKind::InvalidInput,
                "boot_commands requires a fresh boot or a command-only command snapshot; \
                 restore other snapshots with boot",
            )));
        }
        self.entry = None;
        let app = self.boot_inner(true)?;
        command::CommandSandbox::from_boot(app)
    }

    fn boot_inner(self, boot_commands: bool) -> Result<AppSandbox> {
        let Self {
            mode: _,
            kernel,
            initrd,
            entry,
            scratch_mb,
            snapshot,
            #[cfg(feature = "command")]
            snapshot_files,
            #[cfg(feature = "command")]
            command_state,
            mounts,
            network,
            listen_ports,
            listen_redirect,
            env_vars,
            resolv_conf,
            host_functions,
            profile,
            output_limit,
            echo_output,
            console_terminal,
            guest_log_level,
            on_interrupt_handle,
        } = self;
        // The empty name asks for the list of functions, one per line, so
        // neither it nor a line break can be in a function's name.
        if let Some(name) = host_functions
            .keys()
            .find(|n| n.is_empty() || n.contains(['\n', '\r']))
        {
            return Err(Error::HostFunctionName { name: name.clone() });
        }
        let host_functions: HostFunctionTable = Arc::new(host_functions);

        let restored = snapshot.is_some();
        if restored
            && (kernel.is_some() || initrd.is_some() || entry.is_some() || scratch_mb.is_some())
        {
            return Err(Error::SnapshotSettings);
        }
        let env_refs: Vec<(&str, &str)> = env_vars
            .iter()
            .map(|(k, v)| (k.as_str(), v.as_str()))
            .collect();
        // A guest that may reach only some names must still be able to ask
        // the resolver it was given.
        if let (Some(rc), Some(policy)) = (&resolv_conf, &network) {
            policy.exempt_resolvers(net_policy::resolv_conf_nameservers(rc));
        }
        let (sandbox, cfg) = match snapshot {
            Some(snapshot) => {
                let started = Instant::now();
                let (sandbox, cfg) = restore_snapshot(
                    snapshot,
                    mounts,
                    network,
                    listen_ports,
                    listen_redirect,
                    host_functions,
                    guest_log_level,
                    Console::new(output_limit, echo_output, console_terminal),
                )?;
                if let Some(on) = profile {
                    cfg.profile.set_enabled(on);
                }
                cfg.profile
                    .record("boot: sandbox from snapshot", started.elapsed());
                cfg.set_env_vars(&env_refs);
                // Read by the resume entry below, which rewrites the file.
                if let Some(rc) = &resolv_conf {
                    cfg.set_resolv_conf(rc);
                }
                (sandbox, cfg)
            }
            None => {
                // Scan the initrd once for the driver entry point and
                // the optional runtime marker; the result sizes the
                // scratch memory and resolves the entry so
                // `assemble_sandbox` does not scan a second time.
                let scan = if scratch_mb.is_none() || entry.is_none() {
                    initrd.as_deref().map(scan_cpio).unwrap_or_default()
                } else {
                    CpioScan::default()
                };
                let scratch = scratch_mb.unwrap_or_else(|| {
                    scan.runtime
                        .as_deref()
                        .and_then(runtime_scratch_mb)
                        .or_else(|| {
                            scan.entry
                                .as_deref()
                                .and_then(|p| p.rsplit('/').next())
                                .and_then(driver_scratch_mb)
                        })
                        .unwrap_or(DEFAULT_SCRATCH_MB)
                });
                let entry = entry.or_else(|| {
                    if boot_commands {
                        return None;
                    }
                    if let Some(ref d) = scan.entry {
                        info!(entry = %d, "auto-detected driver entry point");
                    }
                    scan.entry
                });
                let (builder, cfg) = assemble_sandbox(
                    &kernel,
                    &initrd,
                    &entry,
                    boot_commands,
                    scratch,
                    mounts,
                    network,
                    listen_ports,
                    listen_redirect,
                    host_functions,
                    guest_log_level,
                    Console::new(output_limit, echo_output, console_terminal),
                )?;
                // Before the boot: the kernel fetches the environment once
                // on its way to main(), so an entry-point program starts
                // with these; a driver refreshes them on every call anyway.
                cfg.set_env_vars(&env_refs);
                // Likewise fetched once the rootfs is mounted, before main().
                if let Some(rc) = &resolv_conf {
                    cfg.set_resolv_conf(rc);
                }
                if let Some(on) = profile {
                    cfg.profile.set_enabled(on);
                }
                let sandbox = match cfg
                    .profile
                    .time("boot: evolve (cold boot)", || builder.build())
                {
                    Ok(sandbox) => sandbox,
                    Err(e) => {
                        // The guest's output is the diagnosis: all of it, a
                        // character cut short included, or under a limit its
                        // beginning and how much is missing.  The kernel's
                        // own messages were logged as they came.
                        cfg.console.finish();
                        let output = cfg.take_output();
                        if !output.text.is_empty() || output.truncated() {
                            tracing::error!(
                                output = %output.text,
                                omitted = output.omitted,
                                "guest console output before the boot failure"
                            );
                        }
                        return Err(e.into());
                    }
                };
                (sandbox, cfg)
            }
        };
        // The earliest the handle exists.  No guest code has run in a
        // restored sandbox yet, and its resume entry below is the first; a
        // fresh guest booted inside evolve, and boot enters it no more.
        if let Some(f) = on_interrupt_handle {
            // Never poisoned: never locked.
            let f = f.into_inner().unwrap_or_else(|e| e.into_inner());
            f(sandbox.interrupt_handle());
        }

        // A fresh guest has spoken during boot: a step-model kernel reports
        // boot complete, and a process that ran to completion meanwhile (a
        // program as the entry point, a native kernel whose main()
        // returned) reports its exit status on the way down.  A restored
        // guest says nothing until its resume entry below.
        let exited = if restored {
            None
        } else {
            match cfg.absorb()? {
                exit @ Yield::Exited { .. } => Some(exit),
                _ => None,
            }
        };
        let mut app = AppSandbox {
            sandbox,
            async_calls: async_calls::PendingCalls::new(cfg.async_inbox.clone()),
            config: cfg,
            exited,
            pending: None,
            clean_scratch_bytes: 0,
            async_poisoned: false,
            #[cfg(feature = "command")]
            snapshot_files,
        };
        #[cfg(feature = "command")]
        if let Some(state) = command_state {
            app.config
                .executions
                .restore(&state, &app.config.async_inbox, app.config.net.as_ref());
        }
        if restored {
            // Put the image right for this host before anyone can observe
            // it: the kernel reseeds its CSPRNG and re-establishes the
            // guest's host sockets (see `resume`).
            app.resume()?;
        } else {
            app.mark_clean()?;
        }
        app.check_async_support()?;
        Ok(app)
    }
}

/// Whether a `resolv.conf` line is an `options` line carrying the
/// `single-request` option itself: as a token, so `single-request-reopen`
/// (another option) does not count, and not in a comment.
fn options_line_has_single_request(line: &str) -> bool {
    let line = line.trim_start();
    line.starts_with("options")
        && line
            .split_whitespace()
            .skip(1)
            .any(|t| t == "single-request")
}

/// `content` with `options single-request` in it: on its own options line if
/// it has one, else on a new line.  Empty content stays empty (the rootfs's
/// file stands).  glibc's parallel A and AAAA queries do not work through
/// the socket layer, and the option makes them sequential.
fn with_single_request(content: &str) -> String {
    let mut lines: Vec<String> = content.lines().map(str::to_string).collect();
    if !lines.is_empty() && !lines.iter().any(|l| options_line_has_single_request(l)) {
        match lines
            .iter_mut()
            .find(|l| l.trim_start().starts_with("options"))
        {
            Some(options) => options.push_str(" single-request"),
            None => lines.push("options single-request".into()),
        }
    }
    let mut s = lines.join("\n");
    if !s.is_empty() {
        s.push('\n');
    }
    s
}

/// What to execute in the guest.
#[derive(Debug, Clone)]
pub enum Exec {
    /// Inline code string — passed to the guest's dispatch callback.
    Code(String),
    /// Script file — read to string and passed to the guest's dispatch callback.
    File(PathBuf),
    /// Run a command that already lives in the guest filesystem: a path plus
    /// optional args (e.g. `"/app/server --port 8080"`). The driver runs the
    /// named guest file with that argv — the exec driver `execv`s it, the
    /// interpreters run it as a script with `sys.argv`/`process.argv` set.
    ///
    /// This is how a container runtime (urunc) drives the guest: the app is
    /// baked into the initrd and its command comes from the image, matching
    /// how every other urunc VMM passes the app's command line. An empty
    /// command means "run the conventional entrypoint" (`/entrypoint.py`,
    /// `/entrypoint`, …). Dispatched at the same point as any other `Exec`, so
    /// it works identically on a fresh boot or a restored snapshot.
    Guest(String),
    /// Call the function `function` the guest has defined, with `input`,
    /// for its result: in the quickjs and node images a global function,
    /// in the python ones a function of `__main__`, in dotnet-jit a public
    /// static method, in java a static method, in php a callable
    /// (`greet`, `Handlers::greet`), called with `input` parsed
    /// as JSON and its return
    /// value (awaited) serialized back; in the wasmtime image an export of
    /// the module or component the guest has loaded, `input` a JSON array
    /// of its arguments.  Other images fail the call.  [`AppSandbox::call`] waits for the result;
    /// [`AppSandbox::take_result`] collects it after a
    /// [`submit`](AppSandbox::submit).
    Call { function: String, input: String },
}

impl From<&str> for Exec {
    fn from(code: &str) -> Self {
        Exec::Code(code.to_string())
    }
}

impl From<String> for Exec {
    fn from(code: String) -> Self {
        Exec::Code(code)
    }
}

// ── AppSandbox ──────────────────────────────────────────────────────────

/// A booted guest: the Hyperlight sandbox and the host-side state its host
/// functions share, as one handle.  Returned by [`SandboxBuilder::boot`].
///
/// Between calls the guest is always parked at a *boundary*: every guest
/// thread is blocked and the vCPU is halted.  Each method here enters the
/// VM, lets the guest scheduler run until it blocks again, and returns at
/// the next boundary.  A [`snapshot`](Self::snapshot) taken at any
/// boundary resumes exactly there.
///
/// Two kinds of workload:
///
/// * A *driver* image (the Python, Node, … rootfs) boots a runtime that
///   waits for calls.  [`run`](Self::run) dispatches one and waits for it;
///   [`submit`](Self::submit) dispatches one and hands the boundaries in
///   between to the caller through [`step`](Self::step).
/// * An *entry-point* image (`--entry /bin/server`) is the workload
///   itself.  There is nothing to dispatch; [`join`](Self::join) keeps it
///   going until it exits.
///
/// A guest restored from a snapshot is announced to the kernel with a
/// `resume` entry before [`SandboxBuilder::boot`] (or
/// [`restore`](Self::restore)) returns.  The kernel reseeds its CSPRNG
/// there, so two guests restored from the same image do not draw the same
/// random bytes, and re-establishes its host sockets, so a server keeps
/// its listener and sees its old connections as closed.
///
/// [`snapshot`](Self::snapshot) captures the guest at the current
/// boundary and [`snapshot_to`](Self::snapshot_to) writes it to disk;
/// [`SandboxBuilder::from_snapshot`] / [`from_snapshot_dir`](SandboxBuilder::from_snapshot_dir)
/// and [`restore`](Self::restore) / [`restore_from`](Self::restore_from)
/// bring it back.  Dropping the sandbox tears
/// the VM down and releases every host socket it held.
pub struct AppSandbox {
    sandbox: Sandbox,
    config: GuestConfig,
    /// The [`Yield::Exited`] the guest process ended with, once it has;
    /// every later step reports it again.
    exited: Option<Yield>,
    /// A terminal result produced while delivering a call, handed out by
    /// the next [`step`](Self::step).
    pending: Option<Yield>,
    /// hyperlight's scratch allocation count when the guest was last made
    /// clean ([`dirty_bytes`](Self::dirty_bytes)): after the resume entry,
    /// so that what the kernel writes to resume is not the guest's.
    clean_scratch_bytes: u64,
    async_calls: async_calls::PendingCalls,
    async_poisoned: bool,
    #[cfg(feature = "command")]
    snapshot_files: Vec<Arc<tempfile::TempDir>>,
}

struct AsyncDriveDropGuard<'a> {
    sandbox: &'a mut AppSandbox,
    finished: bool,
}

impl Drop for AsyncDriveDropGuard<'_> {
    fn drop(&mut self) {
        if !self.finished {
            self.sandbox.async_poisoned = true;
            self.sandbox.async_calls.clear();
            self.sandbox.config.console.finish();
            tracing::warn!("unfinished async drive dropped; sandbox poisoned (restore to recover)");
        }
    }
}

impl AppSandbox {
    fn check_ready(&self) -> Result<()> {
        if self.sandbox.status().is_unrecoverable() {
            return Err(HyperlightError::UnrecoverableSandbox.into());
        }
        if self.async_poisoned
            || self.sandbox.status().is_poisoned()
            || self
                .config
                .halt_failed
                .load(std::sync::atomic::Ordering::Relaxed)
        {
            return Err(HyperlightError::PoisonedSandbox.into());
        }

        Ok(())
    }

    fn check_async_support(&self) -> Result<()> {
        if !self.config.host_functions.is_empty()
            && !self.config.async_inbox.lock().unwrap().negotiated
        {
            return Err(Error::AsyncHostCallsUnsupported);
        }
        Ok(())
    }

    /// Execute a call while driving async host functions, timers and I/O.
    ///
    /// Accepts inline code, a script file or a guest command (see [`Exec`]).
    /// Submits the call and awaits [`step`](Self::step) until it finishes.
    /// Errors if the guest has no driver ([`Error::NoDriver`]), its call fails
    /// ([`Error::CallFailed`]), it exits before returning ([`Error::GuestExited`]),
    /// or nothing can wake a guest that still owes a result ([`Error::Deadlocked`]).
    ///
    /// Requires a Tokio runtime with time and I/O enabled. Dropping the future
    /// after it starts but before it completes poisons the sandbox and
    /// drops its pending host calls. Restore a snapshot to recover.
    /// VM entries remain synchronous; an executor timeout cannot interrupt
    /// a CPU-bound guest. Use [`interrupt_handle`](Self::interrupt_handle).
    pub async fn run(&mut self, exec: impl Into<Exec>) -> Result<()> {
        self.submit(exec)?;
        loop {
            match self.step().await? {
                Yield::CallDone => return Ok(()),
                Yield::CallFailed { status } => return Err(Error::CallFailed { status }),
                Yield::Exited { status } => return Err(Error::GuestExited { status }),
                Yield::Blocked { .. } => tokio::task::yield_now().await,
            }
        }
    }

    /// Call a function the guest has defined and await its UTF-8 result.
    ///
    /// Load the handler with [`run`](Self::run) or from a warm snapshot.
    /// See [`Exec::Call`] for each image's function and input conventions.
    /// Runtime requirements, errors and cancellation are as for `run`;
    /// a non-UTF-8 result returns [`Error::ResultNotText`].
    ///
    /// ```no_run
    /// # use hyperlight_unikraft::SandboxBuilder;
    /// # #[tokio::main(flavor = "current_thread")]
    /// # async fn main() -> hyperlight_unikraft::Result<()> {
    /// let mut sandbox = SandboxBuilder::from_initrd("rootfs/quickjs.cpio").boot()?;
    /// sandbox.run("function greet(event) { return { message: 'Hello, ' + event.name } }").await?;
    /// let out = sandbox.call("greet", r#"{"name":"World"}"#).await?;
    /// assert_eq!(out, r#"{"message":"Hello, World"}"#);
    /// # Ok(())
    /// # }
    /// ```
    pub async fn call(&mut self, function: &str, input: &str) -> Result<String> {
        self.run(Exec::Call {
            function: function.to_string(),
            input: input.to_string(),
        })
        .await?;
        self.take_text_result()
    }

    /// Drive an entry-point image until it exits and return its status.
    ///
    /// An idle driver image returns [`Error::NothingToJoin`].
    /// Runtime requirements and cancellation are as for [`run`](Self::run).
    pub async fn join(&mut self) -> Result<i32> {
        self.check_ready()?;
        if self.exited.is_none() && self.has_driver() && !self.config.call_in_flight() {
            return Err(Error::NothingToJoin);
        }
        loop {
            match self.step().await? {
                Yield::Exited { status } => return Ok(status),
                Yield::CallDone | Yield::CallFailed { .. } if self.has_driver() => {
                    return Err(Error::NothingToJoin);
                }
                _ => {}
            }
        }
    }

    /// Wait asynchronously for work, then run the guest to its next boundary.
    ///
    /// Host-call completions, timers and socket readiness share one futures
    /// set. Ready events are coalesced with batched replies into one entry.
    /// Dropping the future during its wait poisons the sandbox and drops
    /// pending operations. An explicit restore is required to reuse it.
    /// An idle driver with nothing to wait for returns `Blocked` immediately.
    ///
    /// Requires Tokio's time and I/O drivers. This has no timeout argument.
    /// Cancelling it with `tokio::time::timeout` poisons the sandbox; it is not
    /// a bounded probe. Keep the future alive to wait again without cancellation.
    pub async fn step(&mut self) -> Result<Yield> {
        self.step_inner_guarded(None).await
    }

    /// [`step`](Self::step), but give up waiting at `deadline`.
    ///
    /// The wait for the guest to become runnable lasts at most until
    /// `deadline`: if nothing wakes the guest by then, this returns
    /// [`Yield::Blocked`] with `until` the guest's next timer, without
    /// entering the VM again for the wait (a guest with a network wait to
    /// submit may be entered once first, as [`step`](Self::step) does).
    /// Pending host calls, timers and socket waits are kept, so the sandbox
    /// can be stepped again or snapshotted: running out of time is not
    /// cancellation and does not poison it. This is the bounded probe
    /// `tokio::time::timeout` around [`step`](Self::step) is not, for an
    /// embedder that has work of its own between steps.
    ///
    /// The deadline bounds only the wait: a VM entry that has started runs
    /// to its next boundary (use [`interrupt_handle`](Self::interrupt_handle)
    /// to stop a guest that does not yield). Dropping the future before it
    /// completes poisons the sandbox, as for [`step`](Self::step).
    pub async fn step_until(&mut self, deadline: std::time::Instant) -> Result<Yield> {
        self.step_inner_guarded(Some(deadline)).await
    }

    async fn step_inner_guarded(&mut self, deadline: Option<std::time::Instant>) -> Result<Yield> {
        self.check_ready()?;
        let mut drive = AsyncDriveDropGuard {
            sandbox: self,
            finished: false,
        };
        let result = drive.sandbox.step_inner(deadline).await;
        drive.finished = result.is_ok();
        result
    }

    async fn step_inner(&mut self, deadline: Option<std::time::Instant>) -> Result<Yield> {
        use futures::future::poll_fn;

        if let Some(y) = self.pending.take() {
            return Ok(y);
        }
        if let Some(exit) = self.exited {
            return Ok(exit);
        }
        if !self.async_calls.is_pending()
            && self
                .config
                .net
                .as_ref()
                .is_some_and(|net| net.needs_async_wait())
        {
            let yielded = self.config.enter(&mut self.sandbox, "step", ())?;
            if !matches!(self.note(yielded), Yield::Blocked { .. }) {
                return Ok(yielded);
            }
            if self
                .config
                .net
                .as_ref()
                .is_some_and(|net| net.needs_async_wait())
            {
                return Err(Error::Wait(std::io::Error::other(
                    "the kernel did not submit an asynchronous network wait",
                )));
            }
        }
        self.async_calls.set_timer(self.config.next_wakeup_at());
        if !self.async_calls.is_pending() && !self.config.can_wake() {
            if self.config.call_in_flight() || !self.has_driver() {
                return Err(Error::Deadlocked);
            }
            return Ok(Yield::Blocked { until: None });
        }
        // Waiting holds no state outside `async_calls`: a completion is moved
        // into the batch only when poll_batch returns Ready, so giving up the
        // wait at `deadline` loses nothing and the sandbox stays usable.
        let woke = {
            let wait = poll_fn(|cx| self.async_calls.poll_batch(cx));
            match deadline {
                None => Some(wait.await),
                Some(deadline) => {
                    tokio::time::timeout_at(tokio::time::Instant::from_std(deadline), wait)
                        .await
                        .ok()
                }
            }
        };
        let Some(woke) = woke else {
            return Ok(Yield::Blocked {
                until: self.config.next_wakeup_at(),
            });
        };
        let completed = woke.map_err(Error::Wait)? == async_calls::Wake::Calls;
        let result = if completed {
            self.config.enter(
                &mut self.sandbox,
                "step_async",
                (self.async_calls.take_batch(),),
            )
        } else {
            self.config.enter(&mut self.sandbox, "step", ())
        };
        match result {
            Ok(yielded) => {
                if completed {
                    self.async_calls.delivered();
                }
                Ok(self.note(yielded))
            }
            Err(error) => {
                if self.sandbox.status().is_poisoned() {
                    self.async_calls.clear();
                }
                Err(error)
            }
        }
    }

    fn take_text_result(&self) -> Result<String> {
        let bytes = self.take_result().unwrap_or_default();
        String::from_utf8(bytes).map_err(|e| {
            // Put it back, so take_result hands it over as bytes.
            *self.config.result.lock().unwrap() = Some(e.into_bytes());
            Error::ResultNotText
        })
    }

    /// The result of the last call, if its driver sent one: for a call
    /// submitted with [`submit`](Self::submit) and driven with
    /// [`step`](Self::step) to [`Yield::CallDone`].  Taken, so a second
    /// take returns `None`.
    pub fn take_result(&self) -> Option<Vec<u8>> {
        self.config.result.lock().unwrap().take()
    }

    /// Hand the driver a call without waiting for it to finish.
    ///
    /// The call is delivered by one VM entry, so the guest runs until it
    /// blocks before this returns.  From then on drive it with
    /// [`step`](Self::step); [`Yield::CallDone`] marks the return.  This is
    /// how to keep the boundaries for yourself: to talk to a server the
    /// script started, or to checkpoint in the middle of the call.
    /// Queued host calls are not polled here, even outside a Tokio runtime;
    /// await [`step`](Self::step) to drive them. (Inside a runtime, a
    /// filesystem backend is asked once as the guest makes its call, and a
    /// result that is ready is the guest's at once.)
    /// Socket creation and listener setup can themselves queue host calls.
    /// Wait for an explicit guest readiness signal before connecting a peer;
    /// returning from `submit` does not mean the server is listening yet.
    ///
    /// ```no_run
    /// # use hyperlight_unikraft::{SandboxBuilder, Yield};
    /// # #[tokio::main(flavor = "current_thread")]
    /// # async fn main() -> hyperlight_unikraft::Result<()> {
    /// # let mut sandbox = SandboxBuilder::from_initrd("rootfs/python.cpio").boot()?;
    /// sandbox.submit("import select; print('a'); select.select([], [], [], 1); print('b')")?;
    /// // 'a' is printed and the script is parked on its one-second wait.
    /// let y = sandbox.step().await?;
    /// // Waited ~1 s (VM halted), re-entered, 'b' printed, script returned.
    /// assert_eq!(y, Yield::CallDone);
    /// # Ok(())
    /// # }
    /// ```
    ///
    /// Errors if the guest has exited ([`Error::GuestExited`]), has no
    /// driver ([`Error::NoDriver`]), or already has a call in flight
    /// ([`Error::CallInFlight`]: the kernel serves one at a time).
    pub fn submit(&mut self, exec: impl Into<Exec>) -> Result<()> {
        self.check_ready()?;
        self.ensure_running()?;
        // The kernel would reject it too (nothing reads /dev/hlcall);
        // refusing here is earlier and says why.
        if !self.has_driver() {
            return Err(Error::NoDriver);
        }
        if self.config.call_in_flight() {
            return Err(Error::CallInFlight);
        }
        // A finished outcome still waiting for a step (the call a restored
        // snapshot had in flight, finishing on its resume) is not this
        // call's: it must not end this call's wait.
        if matches!(
            self.pending,
            Some(Yield::CallDone | Yield::CallFailed { .. })
        ) {
            self.pending = None;
        }
        *self.config.result.lock().unwrap() = None;
        // Trailing on every call: the kernel answers the driver's
        // environment refresh from its copy while this matches.
        let env = self.config.env_version();
        // Refused here, whole and with the reason, rather than by the transport
        let fits = |bytes: usize| {
            if bytes > CALL_PAYLOAD_MAX {
                Err(Error::CallTooLarge { bytes })
            } else {
                Ok(())
            }
        };
        let yielded = match exec.into() {
            Exec::Code(code) => {
                fits(code.len())?;
                self.config.enter(&mut self.sandbox, "Exec", (code, env))?
            }
            Exec::File(path) => {
                let code = std::fs::read_to_string(&path).map_err(|source| Error::Script {
                    path: path.clone(),
                    source,
                })?;
                fits(code.len())?;
                self.config.enter(&mut self.sandbox, "Exec", (code, env))?
            }
            // Dispatched under its own name so the driver runs the named
            // guest file (empty command → its conventional entrypoint)
            // rather than treating the payload as inline code.
            Exec::Guest(cmd) => {
                fits(cmd.len())?;
                self.config
                    .enter(&mut self.sandbox, "GuestExec", (cmd, env))?
            }
            Exec::Call { function, input } => {
                fits(function.len() + input.len())?;
                self.config
                    .enter(&mut self.sandbox, "Call", (function, input, env))?
            }
        };
        match self.note(yielded) {
            Yield::Blocked { .. } => {}
            terminal => self.pending = Some(terminal),
        }
        Ok(())
    }

    /// Announce a restore to the kernel with one `resume` entry, on which
    /// it reseeds its CSPRNG and re-establishes the guest's host sockets.
    /// Like a step, it runs the scheduler to the next boundary, so a
    /// terminal outcome (a call in flight at snapshot time finishing, or
    /// the process exiting) is kept for the next [`step`](Self::step).
    fn resume(&mut self) -> Result<()> {
        let yielded = self.config.enter(&mut self.sandbox, "resume", ());
        // Count from here even when the entry failed: the last baseline
        // belongs to the guest state the restore discarded.
        let clean = self.mark_clean();
        match self.note(yielded?) {
            Yield::Blocked { .. } => {}
            terminal => self.pending = Some(terminal),
        }
        clean
    }

    /// Bytes of memory the guest has written since this sandbox was last
    /// restored ([`restore`](Self::restore), or a boot from a snapshot) or
    /// snapshotted.  What the kernel writes on a restore to resume the
    /// guest is not counted; after a snapshot, what it writes to pick up
    /// again on the next entry is.
    ///
    /// Every page the guest writes after a restore comes from its scratch
    /// page allocator, and this is how far that allocator has moved.  The
    /// kernel takes pages for its own frame allocator a chunk at a time, so
    /// this can be ahead of what the guest wrote by up to about 1 MiB, and
    /// by more around a large allocation, whose chunk is several times its
    /// size.  The guest controls the value: a malicious guest can make it
    /// report less or more than it wrote.
    ///
    /// A freshly booted sandbox writes into memory its kernel set aside at
    /// boot, so until its first snapshot or restore this stays near 0.
    pub fn dirty_bytes(&self) -> Result<u64> {
        let allocated = self.sandbox.scratch_allocated_bytes()?;
        Ok(allocated.saturating_sub(self.clean_scratch_bytes))
    }

    /// Count [`dirty_bytes`](Self::dirty_bytes) from here.
    fn mark_clean(&mut self) -> Result<()> {
        self.clean_scratch_bytes = self.sandbox.scratch_allocated_bytes()?;
        Ok(())
    }

    /// Remember an exit.
    fn note(&mut self, yielded: Yield) -> Yield {
        if let Yield::Exited { .. } = yielded {
            self.async_calls.clear();
            self.exited = Some(yielded);
        }
        yielded
    }

    /// Capture the guest at the current boundary: every parked thread, the
    /// scheduler queues, the application heap.  A guest resumed from it
    /// (in this process with [`restore`](Self::restore), or anywhere with
    /// [`SandboxBuilder::from_snapshot`]) picks up exactly here, in the
    /// middle of a call or not, and re-establishes its host sockets by
    /// itself.
    ///
    /// Errors with [`Error::GuestExited`] once the guest process has
    /// exited: there is nothing left to resume.
    ///
    /// Pending host calls are allowed. Taking the snapshot does not cancel or
    /// poll the original calls. Unfinished calls in the restored
    /// branch return EINTR without invoking host handlers. Completed but undelivered host
    /// results are interrupted too. Already-delivered guest results are preserved.
    /// This does not undo external effects or make arbitrary retries safe.
    /// Capturing with the `command` feature requires it on restore, even for
    /// this app API: snapshots retain their registered host-function signatures.
    pub fn snapshot(&mut self) -> Result<Arc<Snapshot>> {
        self.check_snapshot()?;
        let snapshot = self.sandbox.snapshot()?;
        self.mark_clean()?;
        record_scratch_mb(snapshot, self.config.scratch_size.map(|size| size / MIB))
    }

    #[cfg(feature = "command")]
    pub(crate) fn checkpoint_command_inputs(&mut self, batch: Vec<u8>) -> Result<()> {
        self.check_snapshot()?;
        self.sandbox.call::<()>("CommandCheckpoint", (batch,))?;
        Ok(())
    }

    fn check_snapshot(&self) -> Result<()> {
        self.check_ready()?;
        self.ensure_running()?;
        Ok(())
    }

    /// [`snapshot`](Self::snapshot), but with `mb` MiB of scratch: this
    /// sandbox continues on `mb` MiB, and so does a sandbox restored from
    /// the snapshot.  Booting needs room to unpack the rootfs; guest
    /// function calls need far less, so restores of a smaller snapshot cost
    /// less.  A larger one gives guest function calls more room than the
    /// sandbox booted with.  The snapshot records `mb`
    /// ([`snapshot_scratch_mb`]), as do later plain snapshots of this
    /// sandbox.
    ///
    /// - `mb` above hyperlight's maximum memory size errors with
    ///   `Error::Hyperlight(MemoryRequestTooBig)`.
    /// - A size too small for the transport errors with
    ///   `Error::Hyperlight(MemoryRequestTooSmall)` before the guest is
    ///   entered.  Room for the page tables is checked when the snapshot is
    ///   built, after any pending transport checkpoint has run in the guest;
    ///   that error, the same variant, leaves the sandbox usable.  So does
    ///   the error for a larger size whose scratch would cover a guest
    ///   mapping, which the kernel does not make.
    /// - Whether the kernel fits is not checked.  If it does not, this
    ///   sandbox's next entry, and [`restore`](Self::restore) of the
    ///   snapshot, fail with `Error::Hyperlight(GuestAborted)`; until a
    ///   restore of a snapshot that fits recovers the sandbox, a snapshot
    ///   fails with `Error::Hyperlight(PoisonedSandbox)`, as does a guest
    ///   function call after a failed restore.  A
    ///   new sandbox booted from the snapshot fails to boot, with
    ///   `Error::Hyperlight(GuestAborted)`.
    /// - Scratch also holds the transport, page tables and the kernel's own
    ///   state, so a guest function call gets less than `mb`.  One that
    ///   runs out either gets its process killed when the kernel's memory
    ///   budget runs out ([`Error::GuestExited`], status 137, with a
    ///   single-process driver such as python's), or aborts the guest
    ///   (`Error::Hyperlight(GuestAborted)`) when scratch itself runs out,
    ///   which copies of the snapshot's pages also draw on.  A restore
    ///   recovers the sandbox from either.
    /// - At the sandbox's own size this is [`snapshot`](Self::snapshot).
    ///   Any other size captures a new snapshot and moves the sandbox to
    ///   it.
    /// - Errors with [`Error::GuestExited`] once the guest process has
    ///   exited.
    pub fn snapshot_with_scratch_mb(&mut self, mb: usize) -> Result<Arc<Snapshot>> {
        self.check_snapshot()?;
        let options = SnapshotOptions::default().scratch_size(mb_to_bytes(mb));
        let snapshot = self.sandbox.snapshot_with_options(&options)?;
        // The sandbox continues from the capture, on its scratch size.
        self.config.scratch_size = Some(mb_to_bytes(mb));
        self.mark_clean()?;
        record_scratch_mb(snapshot, Some(mb))
    }

    /// A guest that has exited cannot serve a guest function call or be
    /// snapshotted.
    fn ensure_running(&self) -> Result<()> {
        match self.exited {
            Some(Yield::Exited { status }) => Err(Error::GuestExited { status }),
            _ => Ok(()),
        }
    }

    /// [`snapshot`](Self::snapshot), then [`save_snapshot`] it to `dir`.
    /// The snapshot is also returned, for use in this process.
    pub fn snapshot_to(&mut self, dir: impl AsRef<Path>) -> Result<Arc<Snapshot>> {
        let snapshot = self.snapshot()?;
        save_snapshot(&snapshot, dir)?;
        Ok(snapshot)
    }

    /// Restore a snapshot into this sandbox in place and put the restored
    /// guest right for this host with a `resume` entry, as
    /// [`SandboxBuilder::boot`] does, with this sandbox's mounts.
    ///
    /// The guest's network goes back to the policy the sandbox was booted
    /// with, with every DNS answer recorded since boot forgotten, those
    /// given before the snapshot was taken too: the restored guest starts
    /// as one booted from the snapshot in another process would, and an
    /// address it kept in memory (a runtime's DNS cache) must be asked for
    /// again under an allow list or a filter.  A policy
    /// [`set_network_policy`](Self::set_network_policy) gave lasts until
    /// here.  Every connection the guest held ends.
    ///
    /// The sandbox takes the snapshot's scratch size.  If a resized
    /// snapshot is too small for the kernel, the restore fails, and until a
    /// restore of a snapshot that fits succeeds, guest function calls,
    /// snapshots and driving fail with `Error::Hyperlight(PoisonedSandbox)`.
    pub fn restore(&mut self, snapshot: Arc<Snapshot>) -> Result<()> {
        #[cfg(not(feature = "command"))]
        check_snapshot_features(&snapshot)?;
        let recorded = snapshot_scratch_mb(&snapshot);
        self.async_poisoned = true;
        let sandbox = &mut self.sandbox;
        self.config
            .profile
            .time("restore: hyperlight", || sandbox.restore(snapshot))?;
        // The sandbox takes the snapshot's scratch size, which can differ
        // from its own: known where the snapshot recorded it, unknown
        // where it did not.
        self.config.scratch_size = recorded.map(mb_to_bytes);
        // The host sockets belong to the guest state just discarded; the
        // restored guest re-creates the ones it holds on its resume entry.
        if let Some(net) = &self.config.net {
            net.reset();
        }
        self.exited = None;
        self.pending = None;
        self.async_calls.clear();
        self.config
            .halt_failed
            .store(false, std::sync::atomic::Ordering::Relaxed);
        self.config.async_inbox.lock().unwrap().negotiated = false;
        self.config.forget();
        self.resume()?;
        self.check_async_support()?;
        self.async_poisoned = false;
        Ok(())
    }

    /// [`restore`](Self::restore) with the snapshot read from `dir`, where
    /// [`snapshot_to`](Self::snapshot_to) or [`save_snapshot`] wrote it.
    pub fn restore_from(&mut self, dir: impl AsRef<Path>) -> Result<()> {
        self.restore(load_snapshot(dir)?)
    }

    /// Whether a runtime driver in the guest serves calls, so whether
    /// [`run`](Self::run) and [`submit`](Self::submit) can work.  False for
    /// an entry-point image, which is driven with [`join`](Self::join).
    /// Known once [`SandboxBuilder::boot`] returns, for a fresh and a
    /// restored guest alike.
    pub fn has_driver(&self) -> bool {
        self.config.has_driver()
    }

    /// Let the guest see its console as a terminal where this process's
    /// stdio is one and the output is echoed to it, or not.  Off until
    /// turned on ([`SandboxBuilder::console_terminal`]): what a runtime
    /// decides about its console at boot, in a call before a snapshot, and
    /// so in the snapshot, is then the same whatever process made it.  Turn
    /// it on for the workload whose output a person reads.
    pub fn console_terminal(&self, on: bool) {
        self.config
            .console
            .terminal
            .store(on, std::sync::atomic::Ordering::Relaxed);
    }

    /// Take the guest output captured so far: standard output and
    /// standard error, in the order the guest wrote them.  It also drops
    /// what [`take_stderr`](Self::take_stderr) would return, text and
    /// omitted count, so take that first.
    pub fn drain_output(&self) -> String {
        self.config.drain_output()
    }

    /// Take the guest standard error captured so far, apart from standard
    /// output.  [`drain_output`](Self::drain_output) has it too, in place.
    pub fn drain_stderr(&self) -> String {
        self.config.take_stderr().text
    }

    /// [`drain_output`](Self::drain_output), and how many bytes
    /// [`SandboxBuilder::output_limit`] left out of it.
    pub fn take_output(&self) -> CapturedOutput {
        self.config.take_output()
    }

    /// [`drain_stderr`](Self::drain_stderr), and how many bytes
    /// [`SandboxBuilder::output_limit`] left out of it.
    pub fn take_stderr(&self) -> CapturedOutput {
        self.config.take_stderr()
    }

    /// This sandbox's profile ([`SandboxBuilder::profile`]): print its
    /// [`report`](Profile::report), or [`reset`](Profile::reset) it after a
    /// warm-up.  Empty unless profiling is on.
    pub fn profile(&self) -> &Profile {
        &self.config.profile
    }

    /// Set guest environment variables for the next call.
    pub fn set_env_vars(&self, vars: &[(&str, &str)]) {
        self.config.set_env_vars(vars)
    }

    /// Give the guest an outbound network policy of its own until the next
    /// [`restore`](Self::restore), in place of the one
    /// [`SandboxBuilder::network`] set: for a sandbox reused across runs,
    /// set each run's after the restore that starts it.  The restore puts
    /// the boot policy back, so a run's policy never reaches the next run;
    /// boot with an empty [`AllowList`] for a sandbox that reaches nothing
    /// between runs.
    ///
    /// The sandbox takes `policy` with nothing learned: the DNS answers
    /// recorded under the old policy, or by another sandbox `policy` was
    /// cloned for, allow nothing under it.  An [`AllowList`] built for the
    /// run with [`AllowList::from_hosts`] resolves its hosts then, and fails
    /// for one that no longer resolves, so an address a host had before is
    /// refused unless it still has it.  The nameservers of the guest's
    /// [`resolv_conf`](SandboxBuilder::resolv_conf) stay exempt, as at boot.
    ///
    /// The policy decides every check from now on: each TCP connect, UDP
    /// send and DNS question, on sockets old and new.  A TCP connection
    /// already made is not checked again; a restore ends every one the
    /// guest held, so a policy set between a restore and the next run
    /// governs all of that run's traffic.  A DNS answer to a question that
    /// went out before teaches the new policy nothing, and a check still
    /// waiting on a block-list lookup refuses.  Questions are tracked per
    /// socket: an answer that arrives late on a new socket the host gave the
    /// same port can still teach, though only for a name the new policy
    /// allows, from a resolver it trusts.
    ///
    /// Fails with [`Error::NetworkDisabled`] if the sandbox was booted
    /// without a network ([`SandboxBuilder::network`] or
    /// [`SandboxBuilder::listen_ports`]).  The listen ports stay as they were.
    pub fn set_network_policy(&mut self, policy: NetworkPolicy) -> Result<()> {
        let Some(net) = &self.config.net else {
            return Err(Error::NetworkDisabled);
        };
        let policy = policy.detached();
        let resolv_conf = self.config.resolv_conf.lock().unwrap().clone();
        if !resolv_conf.is_empty() {
            policy.exempt_resolvers(net_policy::resolv_conf_nameservers(&resolv_conf));
        }
        // A sandbox with a `Net` was booted with a policy to replace.
        let replaced = net.set_policy(policy);
        debug_assert!(replaced);
        Ok(())
    }

    /// A handle that can break an entry in progress from another thread
    /// (see [`hyperlight_host::hypervisor::InterruptHandle`]), the way out
    /// of a step that will not come back, at the cost of the guest, which
    /// serves nothing more until a restore.  It stays the sandbox's across
    /// [`restore`](Self::restore) and [`restore_from`](Self::restore_from),
    /// so it also stops their `resume` entry, which then fails with
    /// `Error::Hyperlight(ExecutionCanceledByHost)`; a later restore
    /// recovers the sandbox.  For a boot, see
    /// [`SandboxBuilder::on_interrupt_handle`].
    pub fn interrupt_handle(&self) -> Arc<dyn hyperlight_host::hypervisor::InterruptHandle> {
        self.sandbox.interrupt_handle()
    }

    /// Where the host listens for the guest's TCP listener on `port`, the
    /// port the guest bound: under
    /// [`SandboxBuilder::redirect_listeners`], the redirect address and the
    /// port the host picked; otherwise the address the guest bound.  A
    /// listener the guest bound to port 0 is known by the port it was
    /// given.  `None` if the guest does not listen on `port`.  A restore
    /// binds the listeners again ([`restore`](Self::restore) and
    /// [`restore_from`](Self::restore_from) return once they are), under a
    /// redirect on new ports; one the guest bound to port 0 is given a new
    /// guest port too.
    pub fn listen_addr(&self, port: u16) -> Option<SocketAddr> {
        self.config.net.as_ref()?.listen_addr(port)
    }
}

/// Restore a sandbox from a saved snapshot — the [`SandboxBuilder::from_snapshot`]
/// path.
///
/// Creates a default [`GuestConfig`] (the snapshot already has the guest's
/// cmdline/initrd), registers host functions, and rebuilds a
/// [`Sandbox`] from the snapshot.  `mounts` are the restored
/// guest's: the kernel reads them through `GetMounts` on its `resume`
/// entry and makes its mount table match.
#[allow(clippy::too_many_arguments)]
fn restore_snapshot(
    snapshot: Arc<Snapshot>,
    mounts: Vec<Mount>,
    network: Option<NetworkPolicy>,
    listen_ports: Option<ListenPorts>,
    listen_redirect: Option<IpAddr>,
    host_functions: HostFunctionTable,
    guest_log_level: Option<tracing::level_filters::LevelFilter>,
    console: Console,
) -> Result<(Sandbox, GuestConfig)> {
    #[cfg(not(feature = "command"))]
    check_snapshot_features(&snapshot)?;
    // The snapshot's own layout sizes the guest; the config carries the
    // size the snapshot recorded, if it did.
    let config = GuestConfig::new(
        String::new(),
        snapshot_scratch_mb(&snapshot).map(mb_to_bytes),
        0,
        0,
        mounts,
        network,
        listen_ports,
        listen_redirect,
    )
    .with_host_functions(host_functions)
    .with_console(console);
    let mut hf = HostFunctions::default();
    config.register(&mut hf)?;

    // The restoring VM must declare the same MSRs as the saving VM: the
    // snapshot persists exactly those MSRs and restore validates them
    // against this set (see [`GUEST_MSRS`]).  from_snapshot takes the
    // layout sizes from the snapshot itself, so we only set the ones we
    // know to match (avoiding a spurious layout-override warning) and let
    // it override scratch.
    let mut builder = apply_guest_msrs(apply_transport(
        VmBuilder::from_snapshot(snapshot).host_functions(hf),
    ))?;
    if let Some(level) = guest_log_level {
        builder = builder.guest_log_level(level);
    }

    let sandbox = builder.build()?;
    Ok((sandbox, config))
}

// ── Tests ───────────────────────────────────────────────────────────────

#[cfg(test)]
mod tests {
    use std::io::Write;

    use super::*;

    #[cfg(not(feature = "command"))]
    #[test]
    fn command_halt_reports_require_the_feature() {
        let config = GuestConfig::new(String::new(), None, 0, 0, vec![], None, None, None);
        let mut root = vec![0; 44];
        root[..4].copy_from_slice(&2u32.to_le_bytes());
        let mut owned = root.clone();
        owned[32..40].copy_from_slice(&1u64.to_le_bytes());
        let mut events = root.clone();
        events[40..44].copy_from_slice(&24u32.to_le_bytes());
        events.extend_from_slice(&[0; 24]);
        for report in [owned, events] {
            let error = config.accept_halt_report(&report).unwrap_err();
            assert!(error.to_string().contains("command feature"), "{error}");
            assert!(config.events.lock().unwrap().is_empty());
        }
        config.accept_halt_report(&root).unwrap();
        assert!(!config.events.lock().unwrap().is_empty());
    }

    #[tokio::test]
    #[ignore = "requires a hypervisor and build-elfloader/python-rootfs.cpio"]
    async fn pending_network_calls_are_interrupted_on_restore() {
        let rootfs =
            Path::new(env!("CARGO_MANIFEST_DIR")).join("build-elfloader/python-rootfs.cpio");
        for (socket_type, setup, operation) in [
            ("SOCK_STREAM", "", "s.connect(('192.0.2.1', 9))"),
            ("SOCK_DGRAM", "", "s.sendto(b'data', ('192.0.2.1', 9))"),
            (
                "SOCK_DGRAM",
                "s.connect(('192.0.2.1', 9))\n",
                "s.send(b'data')",
            ),
        ] {
            let mut app = SandboxBuilder::from_initrd(&rootfs)
                .network(NetworkPolicy::BlockList(
                    BlockList::from_hosts(&["localhost"]).unwrap(),
                ))
                .echo_output(false)
                .boot()
                .unwrap();
            // Python retries interrupted sends; restored connected sockets are dead.
            let completion = if socket_type == "SOCK_STREAM" || !setup.is_empty() {
                let error = if setup.is_empty() { "EINTR" } else { "EPIPE" };
                format!(
                    "try:\n    {operation}\n    raise AssertionError('not interrupted')\n\
                     except OSError as e:\n    assert e.errno == errno.{error}, e\n"
                )
            } else {
                // Python may retry EINTR before restored writable readiness
                // has been published for this nonblocking datagram socket.
                format!(
                    "try:\n    assert {operation} == 4\n\
                     except BlockingIOError as e:\n    assert e.errno == errno.EAGAIN, e\n"
                )
            };
            app.run(format!(
                "import socket, errno\ns = socket.socket(socket.AF_INET, socket.{socket_type})\n\
                 s.setblocking(False)\n\
                 {setup}\n\
                 import select\n\
                 if s.type == socket.SOCK_DGRAM: assert select.select([], [s], [], 1)[1]"
            ))
            .await
            .unwrap();
            app.submit(format!("{completion}s.close()\nprint('resumed')"))
                .unwrap();
            assert!(app.async_calls.is_pending());
            let snapshot = app.snapshot().unwrap();
            app.restore(snapshot).unwrap();
            let result = tokio::time::timeout(std::time::Duration::from_secs(5), async {
                loop {
                    match app.step().await.unwrap() {
                        Yield::Blocked { .. } => {}
                        result => break result,
                    }
                }
            })
            .await
            .unwrap();
            assert_eq!(
                result,
                Yield::CallDone,
                "{operation}\n{}{}",
                app.drain_output(),
                app.drain_stderr()
            );
            assert!(app.drain_output().contains("resumed"));
            if app.async_calls.is_pending() {
                app.snapshot().unwrap();
                assert_eq!(app.step().await.unwrap(), Yield::Blocked { until: None });
            }
            assert!(!app.async_calls.is_pending());
            app.snapshot().unwrap();
        }
    }

    #[test]
    #[ignore = "requires a hypervisor and build-elfloader/python-rootfs.cpio"]
    fn restore_discards_prepared_replies() {
        use futures::{FutureExt, future::poll_fn};
        let rootfs =
            Path::new(env!("CARGO_MANIFEST_DIR")).join("build-elfloader/python-rootfs.cpio");
        let mut app = SandboxBuilder::from_initrd(rootfs)
            .async_host_function("work", |_| async { Ok("7".into()) })
            .echo_output(false)
            .boot()
            .unwrap();
        app.submit(
            "import hyperlight\ntry:\n    hyperlight.call('work')\n    raise AssertionError('stale result')\n\
             except RuntimeError as e:\n    assert 'Interrupted system call' in str(e), e\n\
             print('interrupted')"
        ).unwrap();
        assert_eq!(
            poll_fn(|cx| app.async_calls.poll_batch(cx))
                .now_or_never()
                .unwrap()
                .unwrap(),
            async_calls::Wake::Calls
        );
        let snapshot = app.snapshot().unwrap();
        app.restore(snapshot).unwrap();
        tokio::runtime::Builder::new_current_thread()
            .enable_all()
            .build()
            .unwrap()
            .block_on(async {
                loop {
                    match app.step().await.unwrap() {
                        Yield::CallDone => break,
                        Yield::Blocked { .. } => {}
                        other => panic!("{other:?}: {}", app.drain_output()),
                    }
                }
            });
        assert!(app.drain_output().contains("interrupted"));
        app.snapshot().unwrap();
    }

    #[test]
    #[ignore = "requires a hypervisor and build-elfloader/python-rootfs.cpio"]
    fn malformed_batches_do_not_partially_wake_waiters() {
        let rootfs =
            Path::new(env!("CARGO_MANIFEST_DIR")).join("build-elfloader/python-rootfs.cpio");
        let mut app = SandboxBuilder::from_initrd(rootfs)
            .async_host_function("wait", |_| std::future::pending())
            .echo_output(false)
            .boot()
            .unwrap();
        app.submit("import hyperlight; assert hyperlight.call('wait') == 7")
            .unwrap();
        let mut valid = vec![
            1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, b'7',
        ];
        valid[8..16].copy_from_slice(&(async_calls::GUEST_ID_BIT + 1).to_le_bytes());
        let mut bad_version = valid.clone();
        bad_version[0] = 2;
        let mut unknown_id = valid.clone();
        unknown_id[8] = 2;
        let mut bad_length = valid.clone();
        bad_length[16..20].copy_from_slice(&u32::MAX.to_le_bytes());
        let mut duplicate = valid.clone();
        duplicate[4] = 2;
        duplicate.extend_from_slice(&valid[8..]);
        let mut bad_tag = valid.clone();
        bad_tag[20] = 2;
        let mut bad_interrupt = valid.clone();
        bad_interrupt[20] = 3;
        let mut single_byte_interrupt = bad_interrupt.clone();
        single_byte_interrupt[16..20].copy_from_slice(&1u32.to_le_bytes());
        single_byte_interrupt.pop();
        let mut trailing = valid.clone();
        trailing.push(0);
        for batch in [
            vec![],
            bad_version,
            unknown_id,
            bad_length,
            duplicate,
            bad_tag,
            bad_interrupt,
            single_byte_interrupt,
            valid[..valid.len() - 1].to_vec(),
            trailing,
        ] {
            assert!(matches!(
                app.config.enter(&mut app.sandbox, "step_async", (batch,)),
                Err(Error::GuestSilent)
            ));
            assert!(app.config.call_in_flight());
        }
        assert_eq!(
            app.config
                .enter(&mut app.sandbox, "step_async", (valid,))
                .unwrap(),
            Yield::CallDone
        );
        app.async_calls.clear();
    }

    /// OCI tags forbid `+`, so a `+build` suffix on the crate version would
    /// make every snapshot save panic.
    #[test]
    fn snapshot_tag_is_the_release_and_the_key() {
        let tag = snapshot_tag().to_string();
        assert_eq!(tag, format!("{}-{SNAPSHOT_KEY}", env!("CARGO_PKG_VERSION")));
        assert_eq!(snapshot_tag_key(&tag), Some(SNAPSHOT_KEY));
        assert_eq!(
            describe_snapshot_tag(&tag),
            format!("{} ({SNAPSHOT_KEY})", env!("CARGO_PKG_VERSION"))
        );
    }

    #[test]
    fn snapshot_reference_prefers_current_release_over_compatible_tags() {
        let dir = tempfile::tempdir().unwrap();
        let older = format!("0.0.0-{SNAPSHOT_KEY}");
        let current = snapshot_tag().to_string();
        for tags in [
            vec![older.as_str(), current.as_str()],
            vec![current.as_str(), older.as_str()],
            vec![older.as_str()],
        ] {
            let manifests: Vec<_> = tags
                .iter()
                .map(|tag| {
                    serde_json::json!({
                        "annotations": {"org.opencontainers.image.ref.name": tag}
                    })
                })
                .collect();
            std::fs::write(
                dir.path().join("index.json"),
                serde_json::to_vec(&serde_json::json!({"manifests": manifests})).unwrap(),
            )
            .unwrap();
            assert_eq!(
                snapshot_reference(dir.path()).unwrap().as_str(),
                if tags.contains(&current.as_str()) {
                    &current
                } else {
                    &older
                }
            );
        }
    }

    /// The builder is `Sync` without the function being so: it may hold a
    /// `Cell`, or an `mpsc::Receiver`.
    #[test]
    fn the_interrupt_handle_hook_need_not_be_sync() {
        let cell = std::cell::Cell::new(false);
        let (_tx, rx) = std::sync::mpsc::channel::<()>();
        let builder = SandboxBuilder::from_initrd("rootfs.cpio").on_interrupt_handle(move |_| {
            cell.set(true);
            let _ = rx.try_recv();
        });
        fn sync<T: Sync>(_: &T) {}
        sync(&builder);
    }

    /// A boot that fails before the sandbox exists drops the function
    /// uncalled, so a channel it would send on disconnects.
    #[test]
    fn a_boot_that_fails_first_never_calls_the_interrupt_handle_hook() {
        let (tx, rx) = std::sync::mpsc::channel();
        let err = SandboxBuilder::from_initrd("rootfs.cpio")
            .host_function("", |_| Ok(String::new()))
            .on_interrupt_handle(move |h| tx.send(h).unwrap())
            .boot()
            .err()
            .expect("booted with an empty host function name");
        assert!(matches!(err, Error::HostFunctionName { .. }), "{err:?}");
        assert!(matches!(
            rx.try_recv(),
            Err(std::sync::mpsc::TryRecvError::Disconnected)
        ));
    }

    #[test]
    fn guest_output_push_owned_matches_push() {
        let writes: &[&[u8]] = &[
            b"plain",
            "olé".as_bytes(),
            b"ends mid \xe2\x82",
            b"\xac done",
            b"\xff bad",
            b"\xc3",
            b"A",
            b"\xf0\x9f",
            b"\x98\x80!",
            b"",
            b"tail \xe2",
        ];
        let (mut a, mut b) = (GuestOutput::default(), GuestOutput::default());
        let (mut ta, mut tb) = (String::new(), String::new());
        for w in writes {
            ta += &a.push(w);
            tb += &b.push_owned(w.to_vec());
            assert_eq!(ta, tb);
            assert_eq!(a.partial, b.partial);
        }
        assert_eq!(a.finish(), b.finish());
    }

    #[test]
    fn guest_output_joins_split_characters_and_replaces_bad_bytes() {
        let mut out = GuestOutput::default();
        let mut text = out.push(b"ol\xc3");
        assert_eq!(text, "ol");
        text += &out.push(b"\xa9 \xff!");
        assert_eq!(text, "olé \u{fffd}!");
        text += &out.push(b"\xe2\x82");
        text += &out.push(b"\xac");
        assert_eq!(text, "olé \u{fffd}!€");
        assert!(out.partial.is_empty());
        // Finished by the next write, even after the text so far is taken.
        text += &out.push(b"x\xf0\x9f");
        assert_eq!(std::mem::take(&mut text), "olé \u{fffd}!€x");
        text += &out.push(b"\x98");
        text += &out.push(b"\x80 ok");
        assert_eq!(text, "\u{1f600} ok");
        // A lead byte the next write does not continue.
        text += &out.push(b"\xc3");
        text += &out.push(b"A");
        assert_eq!(text, "\u{1f600} ok\u{fffd}A");
        assert!(out.partial.is_empty());

        // A stray lead byte, then a write that starts a character of its
        // own: the character survives, in order.
        let mut out = GuestOutput::default();
        let mut text = out.push(b"ol\xe9");
        text += &out.push("€5".as_bytes());
        text += &out.push(b"\n");
        assert_eq!(text, "ol\u{fffd}€5\n");
        // Ones that leave a new cut-short character behind each time.
        let mut out = GuestOutput::default();
        let mut text = out.push(b"\xc3");
        text += &out.push(b"\xe2a\xf0\x9f\x98");
        let tail = out.push(b"\x80");
        assert_eq!(tail, "\u{1f600}");
        text += &tail;
        assert_eq!(text, "\u{fffd}\u{fffd}a\u{1f600}");
        assert!(out.partial.is_empty());
        // The guest ends with half a character: it reads as U+FFFD.
        assert_eq!(out.push(b"!\xe2\x82"), "!");
        assert_eq!(out.finish(), "\u{fffd}");
        assert_eq!(out.finish(), "");
    }

    #[test]
    fn snapshot_tag_key_reads_only_a_keyed_tag() {
        assert_eq!(snapshot_tag_key("0.14.0"), None);
        assert_eq!(
            snapshot_tag_key("0.15.0-rc1-kdeadbeefdeadbeef-c2"),
            Some("kdeadbeefdeadbeef-c2")
        );
        assert_eq!(snapshot_tag_key("0.15.0-kappa-c2"), None);
        assert_eq!(
            snapshot_tag_key(snapshot_tag().as_ref()),
            Some(SNAPSHOT_KEY)
        );
        assert_eq!(describe_snapshot_tag("0.14.0"), "0.14.0");
    }

    /// A name given twice reaches the guest once, with the last value.
    #[test]
    fn env_names_given_twice_keep_the_last() {
        let config = GuestConfig::new(String::new(), None, 0, 0, Vec::new(), None, None, None);
        config.set_env_vars(&[("A", "1"), ("B", "2"), ("A", "3")]);
        assert_eq!(*config.env_str.lock().unwrap(), "B=2\0A=3\0");
    }

    /// Listen ports alone opt into networking, inbound only (see
    /// hostnet's empty_allow_list_serves_but_reaches_nothing); neither
    /// leaves it off.
    #[test]
    fn listen_ports_alone_enable_networking() {
        let config =
            |ports| GuestConfig::new(String::new(), None, 0, 0, Vec::new(), None, ports, None);
        assert!(config(None).net.is_none());
        assert!(config(Some(ListenPorts::from_ports([8080]))).net.is_some());
    }

    #[test]
    fn capture_keeps_everything_under_the_limit() {
        let mut c = Capture::default();
        c.push("hello ", 16);
        c.push("world", 16);
        assert_eq!(
            c.take(),
            CapturedOutput {
                text: "hello world".into(),
                omitted: 0
            }
        );
    }

    #[test]
    fn capture_keeps_the_beginning_and_counts_the_rest() {
        let mut c = Capture::default();
        c.push("abcdef", 4);
        // Room for one more byte later, but the stream has a hole now.
        c.push("g", 8);
        let out = c.take();
        assert_eq!(out.text, "abcd");
        assert_eq!(out.omitted, 3);
        assert!(out.truncated());
        // Drained: a new budget.
        c.push("xy", 4);
        assert_eq!(c.take().text, "xy");
    }

    #[test]
    fn capture_cuts_between_characters() {
        let mut c = Capture::default();
        // "é" is two bytes; the limit falls inside the second one.
        c.push("aéb", 2);
        let out = c.take();
        assert_eq!(out.text, "a");
        assert_eq!(out.omitted, 3);
    }

    #[test]
    fn capture_of_nothing() {
        let mut c = Capture::default();
        c.push("abc", 0);
        c.push("", 0);
        let out = c.take();
        assert_eq!(out.text, "");
        assert_eq!(out.omitted, 3);
    }

    #[test]
    fn capture_allocates_no_more_than_the_limit() {
        let mut c = Capture::default();
        for _ in 0..1000 {
            c.push(&"x".repeat(100), 10_000);
        }
        assert_eq!(c.text.len(), 10_000);
        assert_eq!(c.text.capacity(), 10_000);
        assert_eq!(c.omitted, 90_000);
    }

    #[test]
    fn paging_budget_is_75_percent() {
        let cfg = GuestConfig::new(
            String::new(),
            Some(256 * 1024 * 1024),
            0,
            0,
            Vec::new(),
            None,
            None,
            None,
        );
        assert_eq!(cfg.paging_budget(), 192 * 1024 * 1024);
    }

    #[test]
    fn resolve_entry_prefers_explicit() {
        let explicit = Some("/custom/bin/myapp".to_string());
        let initrd = Some(PathBuf::from("/nonexistent/initrd.cpio"));
        assert_eq!(
            resolve_entry(&explicit, &initrd),
            Some("/custom/bin/myapp".to_string())
        );
    }

    // -- CPIO parsing --
    //
    // These test the internal CPIO scanner against synthetic archives
    // to verify it correctly finds driver binaries and handles edge
    // cases (no driver, data-heavy entries, empty archives).

    /// Build a minimal newc-format CPIO entry.
    fn cpio_entry(name: &str, data: &[u8]) -> Vec<u8> {
        let namesize = name.len() + 1; // include NUL
        let filesize = data.len();
        let header = format!(
            "070701\
             00000000\
             00000000\
             00000000\
             00000000\
             00000001\
             00000000\
             {:08X}\
             00000000\
             00000000\
             00000000\
             00000000\
             {:08X}\
             00000000",
            filesize, namesize,
        );
        assert_eq!(header.len(), 110);

        let mut buf = Vec::new();
        buf.extend_from_slice(header.as_bytes());
        buf.extend_from_slice(name.as_bytes());
        buf.push(0);
        let name_pad = (4 - ((110 + namesize) % 4)) % 4;
        buf.extend(std::iter::repeat_n(0u8, name_pad));
        buf.extend_from_slice(data);
        let data_pad = (4 - (filesize % 4)) % 4;
        buf.extend(std::iter::repeat_n(0u8, data_pad));
        buf
    }

    fn cpio_trailer() -> Vec<u8> {
        cpio_entry("TRAILER!!!", &[])
    }

    fn write_cpio(dir: &Path, name: &str, entries: &[(&str, &[u8])]) -> PathBuf {
        let path = dir.join(name);
        let mut f = File::create(&path).unwrap();
        for (entry_name, data) in entries {
            f.write_all(&cpio_entry(entry_name, data)).unwrap();
        }
        f.write_all(&cpio_trailer()).unwrap();
        path
    }

    fn test_dir(label: &str) -> PathBuf {
        let dir = std::env::temp_dir().join(format!("hl-test-{label}-{}", std::process::id()));
        std::fs::create_dir_all(&dir).unwrap();
        dir
    }

    #[test]
    fn find_cpio_entry_detects_drivers() {
        let dir = test_dir("cpio-drivers");
        // pydriver in usr/local/bin
        let cpio = write_cpio(&dir, "py.cpio", &[("usr/local/bin/hl_pydriver", b"ELF")]);
        assert_eq!(
            find_cpio_entry(&cpio),
            Some("/usr/local/bin/hl_pydriver".to_string())
        );

        // nodedriver in usr/bin
        let cpio = write_cpio(&dir, "node.cpio", &[("usr/bin/hl_nodedriver", b"ELF")]);
        assert_eq!(
            find_cpio_entry(&cpio),
            Some("/usr/bin/hl_nodedriver".to_string())
        );

        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn find_cpio_entry_skips_non_drivers() {
        let dir = test_dir("cpio-nodriver");
        let big_data = vec![0xABu8; 1024];
        let cpio = write_cpio(
            &dir,
            "test.cpio",
            &[("etc/big_config", &big_data), ("usr/bin/python3", b"ELF")],
        );
        assert_eq!(find_cpio_entry(&cpio), None);

        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn find_cpio_entry_skips_data_to_find_driver() {
        let dir = test_dir("cpio-skip-data");
        let big_data = vec![0xABu8; 4096];
        let cpio = write_cpio(
            &dir,
            "test.cpio",
            &[
                ("etc/config", &big_data),
                ("usr/local/bin/hl_pydriver", b"ELF"),
            ],
        );
        assert_eq!(
            find_cpio_entry(&cpio),
            Some("/usr/local/bin/hl_pydriver".to_string())
        );

        let _ = std::fs::remove_dir_all(&dir);
    }

    // -- Mount / fstab tests --

    #[test]
    fn mount_rw_host_first() {
        let m = Mount::rw("/host/dir", "/guest/path");
        assert_eq!(m.host_path, PathBuf::from("/host/dir"));
        assert_eq!(m.guest_path, "/guest/path");
        assert!(!m.readonly);
    }

    #[test]
    fn mount_ro_host_first() {
        let m = Mount::ro("/host/dir", "/guest/path");
        assert_eq!(m.host_path, PathBuf::from("/host/dir"));
        assert_eq!(m.guest_path, "/guest/path");
        assert!(m.readonly);
    }

    /// An OCI layout directory whose index names one manifest per tag.
    fn layout_with_tags(tags: &[&str]) -> tempfile::TempDir {
        let dir = tempfile::tempdir().unwrap();
        std::fs::write(
            dir.path().join("oci-layout"),
            r#"{"imageLayoutVersion":"1.0.0"}"#,
        )
        .unwrap();
        let manifests: Vec<String> = tags
            .iter()
            .map(|t| {
                format!(
                    r#"{{"mediaType":"application/vnd.oci.image.manifest.v1+json","digest":"sha256:0000000000000000000000000000000000000000000000000000000000000000","size":1,"annotations":{{"org.opencontainers.image.ref.name":"{t}"}}}}"#
                )
            })
            .collect();
        std::fs::write(
            dir.path().join("index.json"),
            format!(
                r#"{{"schemaVersion":2,"manifests":[{}]}}"#,
                manifests.join(",")
            ),
        )
        .unwrap();
        dir
    }

    fn load_error(dir: &Path) -> Error {
        match load_snapshot(dir) {
            Err(e) => e,
            Ok(_) => panic!("a snapshot with no blobs loaded"),
        }
    }

    #[test]
    fn a_snapshot_with_another_key_names_the_release_that_saved_it() {
        let dir = layout_with_tags(&["0.14.0", "0.0.1-k0000000000000000-c0"]);
        let err = load_error(dir.path());
        match &err {
            Error::SnapshotRelease { saved_by, this, .. } => {
                assert_eq!(saved_by, "0.14.0, 0.0.1 (k0000000000000000-c0)");
                assert_eq!(
                    *this,
                    format!("{} ({SNAPSHOT_KEY})", env!("CARGO_PKG_VERSION"))
                );
            }
            other => panic!("expected SnapshotRelease, got {other}"),
        }
        assert!(err.to_string().contains("save it again"));
    }

    #[test]
    fn a_snapshot_with_this_key_loads_whatever_release_saved_it() {
        // The tag matches on the key, so the load goes on to the layout
        // code, which fails on the missing blob rather than on the tag.
        let dir = layout_with_tags(&[&format!("0.0.1-{SNAPSHOT_KEY}")]);
        let err = load_error(dir.path());
        assert!(
            !matches!(err, Error::SnapshotRelease { .. }),
            "refused by key: {err}"
        );
        assert!(
            !err.to_string().contains("no manifest tagged"),
            "tag not matched: {err}"
        );
    }

    #[test]
    fn fstab_entries_are_the_arg_without_the_brackets() {
        let mounts = [Mount::rw("/a", "/mnt/a"), Mount::ro("/b", "/mnt/b")];
        let entries = fstab_entries(&mounts).unwrap();
        assert_eq!(
            entries,
            "0:/mnt/a:hostfs:0x0:immediate:mkmp 1:/mnt/b:hostfs:0x1:immediate:mkmp"
        );
        assert_eq!(
            fstab_arg(&mounts).unwrap(),
            format!(" vfs.fstab=[{entries}]")
        );
        assert_eq!(fstab_entries(&[]).unwrap(), "");
    }

    #[test]
    fn fstab_entries_stop_at_what_the_kernel_takes() {
        let many: Vec<Mount> = (0..=MOUNTS_MAX)
            .map(|i| Mount::rw("/tmp", format!("/mnt/{i}")))
            .collect();
        assert!(fstab_entries(&many[..MOUNTS_MAX]).is_ok());
        assert!(matches!(
            fstab_entries(&many),
            Err(Error::MountTable { mounts, .. }) if mounts == MOUNTS_MAX + 1
        ));
        let long = [Mount::rw(
            "/tmp",
            format!("/mnt/{}", "x".repeat(FSTAB_ENTRIES_MAX)),
        )];
        assert!(matches!(
            fstab_entries(&long),
            Err(Error::MountTable { .. })
        ));
    }

    #[test]
    fn fstab_single_rw_mount() {
        let arg = fstab_arg(&[Mount::rw("/tmp/share", "/mnt/host")]).unwrap();
        assert_eq!(arg, " vfs.fstab=[0:/mnt/host:hostfs:0x0:immediate:mkmp]");
    }

    #[test]
    fn fstab_mount_points_have_no_trailing_slash() {
        let arg = fstab_arg(&[Mount::rw("/tmp/share", "/mnt/host//")]).unwrap();
        assert_eq!(arg, " vfs.fstab=[0:/mnt/host:hostfs:0x0:immediate:mkmp]");
    }

    #[test]
    fn fstab_only_a_host_directory_is_immediate() {
        struct Never;
        impl FsBackend for Never {
            fn stat<'a>(&'a self, _: &'a str) -> FsFuture<'a, FileStat> {
                unimplemented!()
            }
            fn read<'a>(&'a self, _: &'a str, _: u64, _: &'a mut [u8]) -> FsFuture<'a, usize> {
                unimplemented!()
            }
            fn write<'a>(&'a self, _: &'a str, _: Option<u64>, _: &'a [u8]) -> FsFuture<'a, ()> {
                unimplemented!()
            }
            fn create_dir<'a>(&'a self, _: &'a str) -> FsFuture<'a, ()> {
                unimplemented!()
            }
            fn remove<'a>(&'a self, _: &'a str) -> FsFuture<'a, ()> {
                unimplemented!()
            }
            fn truncate<'a>(&'a self, _: &'a str, _: u64) -> FsFuture<'a, ()> {
                unimplemented!()
            }
            fn list<'a>(&'a self, _: &'a str) -> FsFuture<'a, Vec<DirEntry>> {
                unimplemented!()
            }
            fn rename<'a>(&'a self, _: &'a str, _: &'a str) -> FsFuture<'a, ()> {
                unimplemented!()
            }
        }
        let mounts = [
            Mount::ro("/a", "/mnt/a"),
            Mount::backend(Arc::new(Never), "/mnt/b", false),
        ];
        assert_eq!(
            fstab_entries(&mounts).unwrap(),
            "0:/mnt/a:hostfs:0x1:immediate:mkmp 1:/mnt/b:hostfs:0x0::mkmp"
        );
    }

    #[test]
    fn fstab_no_mounts_is_empty() {
        assert_eq!(fstab_arg(&[]).unwrap(), "");
    }

    #[test]
    fn fstab_rejects_a_path_the_kernel_would_misparse() {
        for bad in ["relative", "/mnt/a b", "/mnt/a:b", "/mnt/[a]"] {
            assert!(
                fstab_arg(&[Mount::rw("/tmp", bad)]).is_err(),
                "{bad:?} was accepted"
            );
        }
    }

    #[test]
    fn fstab_multiple_mixed_mounts() {
        let arg = fstab_arg(&[Mount::rw("/a", "/mnt/a"), Mount::ro("/b", "/mnt/b")]).unwrap();
        assert_eq!(
            arg,
            " vfs.fstab=[0:/mnt/a:hostfs:0x0:immediate:mkmp 1:/mnt/b:hostfs:0x1:immediate:mkmp]"
        );
    }

    #[test]
    fn single_request_is_added_as_a_token_on_the_options_line() {
        assert_eq!(with_single_request(""), "");
        assert_eq!(
            with_single_request("nameserver 10.0.0.1"),
            "nameserver 10.0.0.1\noptions single-request\n"
        );
        assert_eq!(
            with_single_request("nameserver 10.0.0.1\noptions ndots:5\n"),
            "nameserver 10.0.0.1\noptions ndots:5 single-request\n"
        );
        // Already there: left alone.
        assert_eq!(
            with_single_request("options ndots:5 single-request\n"),
            "options ndots:5 single-request\n"
        );
        // A different option, and a comment, are not the option.
        assert_eq!(
            with_single_request("options single-request-reopen\n"),
            "options single-request-reopen single-request\n"
        );
        assert_eq!(
            with_single_request("# single-request\nnameserver 10.0.0.1\n"),
            "# single-request\nnameserver 10.0.0.1\noptions single-request\n"
        );
    }

    #[test]
    fn default_scratch_follows_the_driver_in_the_initrd() {
        let dir = std::env::temp_dir().join(format!("hluk-scratch-{}", std::process::id()));
        std::fs::create_dir_all(&dir).unwrap();
        let node = write_cpio(
            &dir,
            "node.cpio",
            &[("usr/local/bin/hl_nodedriver", b"ELF")],
        );
        assert_eq!(default_scratch_mb(&node), 512);
        let plain = write_cpio(&dir, "plain.cpio", &[("bin/app", b"ELF")]);
        assert_eq!(default_scratch_mb(&plain), DEFAULT_SCRATCH_MB);
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn runtime_marker_overrides_driver_detection() {
        let dir = test_dir("cpio-marker");
        // The agent image shares hl_pywarmdriver with python-shell but
        // carries etc/hluk-runtime naming the actual runtime.
        let agent = write_cpio(
            &dir,
            "agent.cpio",
            &[
                ("usr/local/bin/hl_pywarmdriver", b"ELF"),
                ("etc/hluk-runtime", b"agent\n"),
            ],
        );
        assert_eq!(default_scratch_mb(&agent), 1536, "marker wins over driver");
        let scan = scan_cpio(&agent);
        assert_eq!(scan.runtime.as_deref(), Some("agent"));
        assert_eq!(
            scan.entry.as_deref(),
            Some("/usr/local/bin/hl_pywarmdriver")
        );

        // Without the marker the same driver maps to python-shell.
        let shell = write_cpio(
            &dir,
            "shell.cpio",
            &[("usr/local/bin/hl_pywarmdriver", b"ELF")],
        );
        assert_eq!(default_scratch_mb(&shell), 256);
        assert!(scan_cpio(&shell).runtime.is_none());

        let _ = std::fs::remove_dir_all(&dir);
    }
}
