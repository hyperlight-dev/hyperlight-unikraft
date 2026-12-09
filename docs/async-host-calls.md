# Async host calls, version 1

Sync and async user host functions share the same submission and completion
path without changing the driver ioctl or the registration APIs.
The host owns the futures. The guest holds bounded copies of submissions
until flushing them, then retains only waiters and request IDs, not Rust
future state.
The public async driving APIs require Tokio time and I/O drivers (`enable_all()`
on a manually built runtime). VM entries are still
synchronous: an executor timeout cannot interrupt a CPU-bound guest entry.

## Initialization and submission

At boot and on resume a devfs-enabled kernel calls
`AsyncHostCallInit(u64 version) -> u64` with version 1. The host validates the
version before recording initialization and answers 1. A missing function or
wrong version fails boot/resume; there is no older-host fallback.
Initialization requires the complete current ABI: batching for user calls,
filesystem, sockets and console, plus interruption of pending calls on restore.
The former per-feature version probes are removed. A builder registering user
functions rejects a kernel without this handshake before handing it to its caller.

Restore interruption happens entirely in the guest, without a restore-dispatch
host call. The completion batch version remains 1.

`HostCall(name, args)` retains its existing reply:

| Tag | Payload | Meaning |
| --- | --- | --- |
| 0 | UTF-8 bytes | Immediate success |
| 1 | UTF-8 bytes | Immediate error |
| 2 | nonzero little-endian u64 | Pending request ID (exactly 9 bytes total) |

Both synchronous and asynchronous handlers enqueue an owned, lazy future and
return a pending ID. The handler is invoked only when the executor polls it,
outside the VM entry and any registration lock. Synchronous handlers execute
on the driving executor: they must remain short and nonblocking. Use an async
handler with explicit blocking-pool offloading for blocking work. Cancellation
cannot interrupt a synchronous callback that has already started.
Standalone submissions use increasing host-assigned IDs below `2^63`.
Halt-return submissions use guest-assigned IDs with the high bit set; the guest
counter is snapshotted. Restore drops old host operations and interrupts old
guest waiters before accepting new work, so counter rollback cannot deliver
an old timeline's reply. Overflow and more than 1024 outstanding operations fail
explicitly before invoking the handler. Argument and result limits are unchanged.

### Batched submissions

All user host calls are batchable, including name discovery and unknown names
(which complete with the usual error). There is no per-name capability list.
The current kernel requires the version-2 submission envelope and halt-return
reports; older hosts are not supported.

The guest copies the encoded request into owned queue
storage and parks the caller **before any submission exit**. The queue flushes
when the scheduler becomes idle, when 64 requests are queued and another
arrives, or when the next request exceeds the byte budget. Requests too large
for the batch envelope use the original immediate submission path. The queue
uses at most `hl_hcall_max_payload()` bytes, including framing.

`AsyncHostCallBatch(Vec<u8>) -> Vec<u8>` carries:

```
u32 version = 2
u32 count (0..64)
u32 cancel_count (0..64; at least one count must be nonzero)
repeat count times:
    u32 payload_length
    u32 control_length
    u8 payload[payload_length] // Postcard host call, then external bytes
repeat cancel_count times:
    u64 request_id // nonzero, unique within the batch
```

The host validates the whole batch, the supported functions and their argument
types, cancellation IDs, and pending capacity before executing any request.
Cancellations run before new submissions, immediately releasing cleanup
ownership and capacity, including for a replaced network readiness wait.
It returns one
12-byte record per request, in submission order: u64 host-assigned request ID
and i32 immediate result. A nonzero ID uses the ordinary completion protocol;
zero means an immediate integer network result. On standalone flushes, immediate
results wake guest threads and scheduling continues before reporting idle. Host factories remain
lazy and are polled outside VM execution.

### Halt-return reports

At normal dispatch idle, the guest returns a `Vec<u8>` report instead of void,
publishes the response without notifying the host, and halts once. The existing
Hyperlight `sandbox.call::<Vec<u8>>()` returns those bytes after the halt.
No `hyperlight-host` change, shared ring, or acknowledgement re-entry is needed.
`AsyncHostCallBatchYield` is removed; even an idle boundary with no submissions
returns a report rather than calling `Yield`.

All fields are little-endian:

```
u32 version = 1
u64 ns_until_deadline // 0: no timer
u32 flags            // 0, 1: call started, 2: call done
i32 status
u32 result_length
u32 batch_length
u32 request_count    // 0..64
u8 result[result_length]
u8 batch[batch_length] // version-2 submission envelope, or empty
u64 request_ids[request_count]
```

The report including IDs fits in `hl_hcall_max_payload()` bytes. Before halting,
the guest assigns IDs to its queued waiters. The host validates the report and
IDs, validates/submits its batch, and binds newly queued operations to those
IDs without polling them. Cancellation and delivery cleanup retain their
ownership. Malformed reports or failed submissions poison the sandbox until
restore. The deadline is anchored before host operations are prepared.

All returned submissions produce completions, including immediately ready
network results; no guest thread is left runnable behind an idle report.
Capacity-triggered flushes still use `AsyncHostCallBatch`, preserving immediate
network replies. If the application result and requests do not fit together,
the guest flushes requests separately and returns the yield/result report.
An application result that leaves no room even for the 32-byte report header
uses `CallDone` before returning an empty-result yield report, preserving the
existing maximum result size.

Boot has no guest-function return channel, so it retains standalone submission
and `Yield` calls. Shutdown retains its lifecycle host calls and returns an
empty byte vector when a dispatch is active. Snapshot checkpoints keep their
existing transport-only path and do not submit or replay a report.

Typed `net_connect_async`, `net_send_async`, and `net_sendto_async` submissions
share this queue. This can interleave guest threads where a static-policy
network operation previously completed without a scheduler switch.
`net_wait_async` also uses the shared batch path.
The worker checks its mutation generation before parking on a zero/no-interests
reply, preventing a lost wakeup when other guest threads run during submission.

An unsubmitted wait has no host ID. Cancelling it removes its owned record
without a host call. Submitted waits append their ID to a bounded cancellation
queue, flushed with submissions or on its own at idle/capacity. Cancellation
records need no waiter, completion, or separate per-ID host call. Restore
discards queued cancellations and submissions from the old host namespace,
as well as interrupting pending waits.
The cooperative scheduler still cannot stop a busy-looping thread: no
time-based flushing or preemption is introduced.

The kernel releases all transport buffers/locks before parking the calling
thread. Each waiter owns its output destination and length; shared host-call
buffers must not be retained across a scheduler switch. The hlcall device opts
out of the vnode ioctl lock, since holding it across the wait would serialize
unrelated guest threads. Other devices keep their existing locking.

### Parking audit and scope

This extension does not make the low-level `hl_hcall_*` transport parkable:

* Its request/reply pair is shared and protected with an IRQ-saving spinlock.
  Batch submissions copy arguments before parking and acquire that lock only
  while flushing, never across a scheduler switch.
* `HostCall` uses shared argument/reply buffers. Batched calls own their encoded
  arguments and deliver into the individual caller's buffer. The ioctl already
  bypasses the vnode lock to allow independently parked callers.
* Socket send gathering uses a shared buffer; it is copied before parking.
  Receive waiters own their reply storage and copy into the shared receive
  buffer only when their calling thread resumes. Cancellation frees that
  storage through the same waiter cleanup used for other asynchronous calls.
  Connect/send wrappers hold sleeping file rwlocks, not the transport spinlock.
  The host operation and guest completion delivery do not acquire those file
  locks; the caller resumes and releases them. Immediate network results either
  resume threads during a standalone flush or become completions in a combined
  yield. The readiness worker owns probing and publication, as described below.
* Hostfs read, write, readdir and readlink own per-operation transfer buffers,
  released on return or thread termination. Vnode locks are sleeping locks;
  completing a host filesystem operation does not acquire them. File-backed
  mappings are populated up front rather than read from an interrupt handler.
  Interrupt-disabled, boot, restore and pump-control paths stay immediate.
* Normal console reads own their batched arguments and replies; a parked read
  does not block output. Normal console writes are immediate host calls, as
  the kernel's own are (see Console I/O below). The standard streams take no
  guest I/O lock.
  Early boot, crash reporting, unlogged kernel diagnostics and reentrant/
  transport-failure paths remain immediate, including DebugPrint.
* Terminal detection uses the same parkable platform-query path, including
  serial metadata/termios queries. The generic console traversal takes no
  spinlock; callers hold only sleeping file locks. It is queried afresh, not
  cached across host terminal-setting changes or restore.
* Runtime host entropy (`/dev/hwrng` on the Hyperlight entropy driver) batches
  owned replies. Host OS entropy acquisition uses the blocking pool. Seed
  callbacks stay immediate, including runtime reseeding: the software generator
  can invoke them while holding its spinlock.
* Boot memory/command-line/initrd queries, entropy seeding, clock reads, and
  restore configuration must complete before dependent initialization or guest
  threads proceed. Yield/exit/transport control operations are themselves the
  machinery that returns control to the host. None are routed through batching.

### Filesystem operations

During normal execution, `fs_*` operations for a backend mount use the same bounded submission queue, pending IDs and
completion batches as asynchronous application calls. The batch record expects
`VecBytes`: its completion is a success tag followed by the existing filesystem
body (a little-endian i32 for integer replies). The guest strips the tag before
passing the reply to hostfs. Non-parkable contexts retain the
original typed, immediate calls; mount discovery/configuration remains immediate.

Both paths share typed handlers, mount capabilities, read-only checks, backend
panic handling and errno conversion. Argument validation completes for the whole
batch before operations are queued. `FsBackend` methods return object-safe
`FsFuture<'a, T>` boxed `Send` futures. A backend mount's call is made at once (`fs_*_try`): the host polls the backend's future once and answers in the same VM exit when it is ready, so the guest thread parks only for a backend that actually waits; the driver then awaits the future outside VM entry. Only the local-directory adapter offloads blocking
OS work to Tokio's blocking pool.
Independent files can progress concurrently; guest vnode locks retain same-vnode
serialization. No global filesystem ordering or transactional snapshot is added.
Large operations still transfer in chunks, with caller-owned buffers surviving
scheduler switches.

Boot and non-parkable calls still use the immediate dispatcher, and so does every call for a host directory's mount: the guest is told which mounts answer at once (`immediate` in the mount's fstab options) and never parks on those. A file call answered at once, on either kind of mount, makes its thread yield once as the system call returns, with no lock held. Local directory mounts execute inline. On the plain typed calls a custom backend future is polled once and must be ready: a pending one is dropped, logged and reported as `EAGAIN`, never waited for with a hidden `block_on`. `boot()` remains synchronous.

A parked thread holds whatever lock generic code took around the call (a vnode lock, a socket's file lock). A process that exits or execs therefore first completes its other threads' interruptible waits with `EINTR`, refuses them new waits, and blocks until none is left; each of those threads stops as its system call returns.

Dropping a wait drops the backend future. Custom implementations must make
cancellation release their resources; effects already performed cannot be undone.
For local directories, dropping aborts a queued blocking job when possible, but
cannot stop an already running OS operation. Such jobs retain their
original backend, never resolving a mount index against replacement mounts.
Snapshot capture leaves source work unchanged. Restore interrupts pending waits
with `EINTR` without replaying the captured operation; guest libraries can retry
that error (Python's ordinary file reads do). Embedders must account for running
operations completing after cancellation or restore, including when changing
mount permissions. An oversized directory reply reports `EOVERFLOW` if the
completion tag would exceed the host-call limit.

## Completion

`step_async(Vec<u8>)` runs the normal step pump after delivering a batch:

```
u32 version = 1
u32 count (1..64)
repeat count times:
    u64 request_id
    u32 reply_length
    u8 reply[reply_length]  // existing 0/1-tagged HostCall result
```

All integers are little-endian; no padding. The batch fits the host-to-guest
transport after reserving one receive buffer for control traffic and 4 KiB
for framing. With the current geometry, up to 14 maximum-size replies or 64
small replies fit in an entry. Before polling another completion, the host
reserves room for a maximum-size reply. This leaves unconsumed work in
`FuturesUnordered`, with no separate overflow slot, allocation or queue.
Results are batched without waiting for other operations to finish.
The kernel validates the entire batch before waking any
waiter: lengths, tags, version, duplicate IDs and IDs without a waiter are errors.
An output buffer too small receives ENOBUFS and the required length, as before.

Test vector: request 1 returning JSON `7`:

```
01 00 00 00 01 00 00 00
01 00 00 00 00 00 00 00 02 00 00 00 00 37
```

The host retains a prepared batch until the entry accepts it. Failed async
steps poison the sandbox rather than silently losing completions.
The inbox stages abortable futures directly; only the heterogeneous future
itself is boxed, not another async wrapper around cancellation.

## Lifetime and cancellation

Dropping a polled, unfinished `step` or a higher-level driving future
poisons the sandbox and drops its pending host futures and results. Execution
and snapshots then fail with `PoisonedSandbox`; an explicit successful restore
is the recovery path. Dropping an unpolled future does nothing. Cancellation
is cooperative between VM entries. No automatic replay is permitted: user
operations may have external side effects already.

Internal scheduler timers and socket registrations are rebound when driving
moves to a different Tokio runtime, even if the scheduler deadline is unchanged.
This does not migrate runtime-bound resources captured by user futures or
reconstruct pending DNS lookups. Complete pending host calls, or discard them
through cancellation/restore, before destroying their runtime.

Snapshots permit outstanding host calls, including queued or undelivered
results. Restore interrupts them as described below, discarding pending host
work in the current timeline. The kernel queues a cancellation ID if it cannot
allocate a waiter or the waiting thread terminates. Cancellation is idempotent
and drops the future
when the host next drives the engine; a result no longer awaited is discarded.
There is no public per-call cancellation API.

## Restoring pending host calls

`snapshot()`, `snapshot_to(dir)`, and `snapshot_with_scratch_mb(mb)` allow
pending requests at a completed step boundary without a policy argument.
Capturing does not poll, cancel or otherwise alter the original timeline's work.

On restore, old host futures and undelivered results are discarded. The kernel
keeps already-delivered guest results and completes every unfinished host-call
waiter with `EINTR`, after resource restoration and before running guest threads.
Old request IDs are discarded; no calls are requeued, and no completion batches
or async runtime are needed to deliver interruption.

Existing closure registration stays unchanged. There are no restore hooks or
saved request descriptors. Restoring in another process, without a handler, or
with a different handler has the same interruption behavior; the host never
invokes the original function automatically. Neither Rust futures nor captured
host resources are serialized.

Interruption becomes ioctl `EINTR`, not a JSON error or a completion tag.
Driver wrappers surface a transport exception (Python's helper raises
`RuntimeError`); they do not retry the host-call ioctl. Ordinary closure errors
retain the guest host-error path.

The guest/application decides whether to retry. External effects are **not
rolled back**, and interruption does not imply retrying is safe. Application
libraries may independently retry interrupted operations. The kernel's readiness
waiter retries its idempotent wait after interruption, using the restored sockets;
it never replays a send or connect. Timers and resource restoration remain separate.

Updated kernels and snapshot contract 15 require fresh snapshots. User handler
registration rejects kernels without the complete async ABI handshake. This
change needs no additional rootfs rebuild beyond the existing Python GIL fix.

## Migration

Driving is async-only, including when all registered handlers are
synchronous:

| Removed API | Async API |
| --- | --- |
| `run(exec)` / `run_async(exec).await` | `run(exec).await` |
| `call(name, input)` / `call_async(name, input).await` | `call(name, input).await` |
| `join()` / `join_async().await` | `join().await` |
| `step(timeout)` / `step_async().await` | `step().await` |

The `_async` public names have been removed. Boot, `submit`, snapshots and restore
remain synchronous. Use Tokio with time and I/O enabled; the CLI now provides
that runtime itself. Synchronous applications can use `runtime.block_on(...)`
at their outer boundary, not inside a running async executor. The library has
no blocking driver or internally created runtime. Boot, submit and resume can
enqueue lazy host calls without an executor; subsequent async driving polls them.

**A timeout is not a probe.** There is no bounded synchronous step or zero-timeout
probe. `step` has no timeout argument: dropping a polled unfinished future, including through
`tokio::time::timeout`, poisons the sandbox. To do other work while waiting,
keep the driving future alive and poll it again rather than cancelling it.
Completed steps are safe boundaries for accessing the sandbox.

Only Rust API names change in this migration; the guest entry named
`step_async` and snapshot compatibility are unchanged by the rename.

## Shared pending-operation engine

The scheduler's earliest deadline, reported with each yield, is waited for by
the same driving future as host calls. The wait first collects completed host
calls; only when there are none does it arm the timer, so an entry whose
replies are already there costs no timer system call. One timer is kept and
re-armed when the deadline it is asked to wait for differs: the deadline is
reported as time remaining, so its host instant moves by microseconds on every
halt, and a timer per halt would cost several system calls per entry.
Deadlines are absolute, so time spent outside the driver counts toward expiry.
Timer expiry is an internal wake, with no request ID or completion record sent
to the guest. If host-call results are ready too, their completion entry also
services the timer: no extra VM entry or timer-registration host call is needed.

On Linux, scheduler waits use a monotonic `timerfd` through Tokio readiness,
falling back to Tokio timers if the native timer is unavailable. Other platforms
use Tokio timers.

Scheduler timers do not prevent snapshots. Restore discards the old host timer;
the resumed guest reports its next deadline as before. Poison-on-drop and
teardown clear timers together with pending calls. Socket readiness now uses
Tokio TCP/UDP registrations, created lazily and cached until close, restore,
bind, connect/disconnect or socket replacement. Address queries use the
original setup handle, not the reactor duplicate, whose Winsock address
context can differ. Readiness rechecks use that same handle so they agree
with guest probes, including failed connects. A listener wait
retains at most one accepted connection (or accept error) for the guest's next
`accept`; both batched readiness probes and the async wait see it. Dropping a readiness
wait does not lose that connection. Policy checks, nonblocking socket operations
and Linux errno translation remain in the existing host networking layer.

Network readiness uses an ordinary typed `net_wait_async()` host call. One
kernel waiter per sandbox submits it and parks through the same guest waiter
mechanism as other async calls. The kernel-only waiter has no Unikraft TLS, so it
does not inherit a subprocess's descriptor table. Its host future polls the current socket
interests; interest changes wake it, and cached Tokio registrations survive
unchanged waits. The pending-operation engine needs no per-socket wait map, network completion
variant or pruning path. The future does not retain socket
handles between polls, so close/rebind still works within one VM entry.

The reply is a normal tag-0 `i32`: 1 means recheck readiness and 0 means no interests.
A pending response
has the usual request ID, counts against the shared outstanding-call limit, and
is delivered in normal completion batches alongside embedder and policy replies.
Only timers remain internal wakes. Infrastructure I/O errors use the generic
fallible-completion path, return `Error::Wait` and poison the sandbox.

**Readiness waits follow ordinary pending-call rules.** Snapshots
capture them without cancelling the original work; on
restore the kernel waiter receives `EINTR` and rechecks the recreated sockets.
No restore hook or serialized request metadata is needed. Socket operations
never wait for peers inside a host call. Their POSIX layer handles readiness
waits, while the kernel driver can also park to obtain a batched operation's
result.

After closing sockets, a final readiness completion may still be outstanding
when `run` returns. Snapshots can capture it without another `step`.
The CLI uses the same interruption behavior for
warm-cache and manual snapshots, preserving network-enabled warm-up.

## Typed networking calls

The remaining socket operations use the same mandatory ABI:
`net_socket`, `net_bind`, `net_listen`, `net_accept`,
`net_recvfrom`, `net_shutdown`, `net_disconnect`, `net_getpeername`,
`net_getsockname`, `net_getsockopt` and `net_setsockopt`. Normal guest callers
queue and park through the shared infrastructure, including halt-return
submission/yield reports. These requests always receive pending IDs; their futures run
the existing nonblocking socket methods outside VM entry. Results keep the
existing integer/vector bodies inside a tag-0 completion envelope. Receive
lengths reserve one byte for that tag.

Creation and accept retain cancellation cleanup until completion delivery has
run the guest. Cancelling an unconsumed reply, clearing the engine, or dropping
the sandbox closes its newly allocated descriptor. Killing a guest thread also
cancels a completed-but-unconsumed socket waiter. Successful delivery relinquishes
host cleanup ownership to the guest's socket object. Snapshot capture leaves
source work alone; restore interrupts pending socket operations without replay.
Already performed sends, receives and socket mutations are not rolled back.

Close, probes and readiness waits also batch. Close removes guest bookkeeping before parking.
If its caller is interrupted or terminated before submission, the kernel flushes
the close first; host cancellation cleanup releases the descriptor even if the
close future was never polled. Restore cannot resurrect that guest socket.

A single kernel worker snapshots socket IDs, batches zero-timeout `net_poll`
probes, and publishes results only if no guest mutation invalidated the scan.
It never retains socket pointers across a wait. Operations invalidate cached
readiness and wake the worker; mutations interrupt an outstanding readiness
wait so new interests are scanned. A generation check closes the zero-result/
park race. Host cancellation releases wait ownership immediately; dropping the
old aborted future later cannot release its replacement's ownership.

Datagram sends attempt the nonblocking host operation without requiring cached
writability first. An unpublished worker scan must not synthesize `EAGAIN`
for a writable socket (notably a resolver's first UDP query). Actual
backpressure still returns `EAGAIN` and uses the readiness worker for retries.
Streams retain their readiness-gated poll/retry path.

Boot, restore, interrupt-disabled and pump-control paths retain the immediate
typed operations.

Socket setup itself can now yield. After `submit()` a listener need not exist
yet: drive until the guest reports that it is listening before connecting a
host peer or measuring idle behavior.

### Console I/O

The Hyperlight platform installs standard-stream file adapters after TTY setup,
using the existing file/descriptor APIs. They retain the serial files' metadata
and termios handlers, but own read/write operations. The standard descriptors
take no guest I/O lock.
The generic console and TTY libraries are unchanged. Kernel console read/write
and logging callbacks (including legacy console device I/O) remain immediate;
normal POSIX stream reads and runtime terminal queries opt into batching.

Normal stream writes do not: `HostWrite` and `HostWriteErr` are immediate host
calls, a chunk per call, each returning its byte count before the guest goes on,
so output keeps the order the guest wrote it in across both streams and the
guest as a whole waits for the host's write (a slow reader of the host's stdout
slows the guest, not one thread). A write must not park: a guest thread
waiting for the host can be ended where it stands when its process exits, and
whatever lock it held around the write (the I/O lock of a stream opened by
name) would stay held, so no process could write to that stream again. The
write is a scheduling point all the same: once done, it yields to the guest's
other threads, unless such a lock is held (by-name streams exist only in a
kernel built with `CONFIG_LIBPOSIX_TTY_DEVFS`, which the shipped one is not). Transport errors are propagated
rather than replaying uncertain output through DebugPrint. The host still
serves the batched `HostWrite`/`HostWriteErr` records; this kernel does not
send them.

Batched `ReadStdin(i32 length)` accepts 1..4096 bytes; its completion contains
tag 0, an i32 count and that many bytes. Zero alone means EOF. The ordinary
immediate `ReadStdin()` signature is unchanged. Waiters own their reply until
resumption; input buffers are never shared across a scheduling point.

Portable host stdin uses one process-wide, demand-driven reader thread, not a
Tokio blocking task that could prevent runtime shutdown. One chunk is leased
until delivery: cancellation returns undelivered bytes before another read.
An already running OS stdin read cannot be stopped, but its result remains
owned and cancelling the sandbox does not wait for it. Input errors fail the
driver explicitly, rather than becoming EOF. This does not add a new public
stdin backend or change the console's existing EOF/poll semantics.

Output is written by the time the guest's write returns, but work after
`submit()` or a timer step may still be pending. A
`Yield::Blocked { until: None }` means no guest timer, not that all I/O has
completed; drive to an application marker or `CallDone`, not a fixed step count.
Boot and emergency diagnostics keep immediate console paths. `HostWriteErr` is
required; stderr is never redirected to stdout for an older host. Normal
stream failures propagate. Emergency console callbacks retain DebugPrint
when the transport is unavailable or cannot send their diagnostics.

The kernel initializes async support before starting the workload, including
driverless entry binaries that can wait on networking before the first idle.
It initializes again with the restoring host on resume. Non-devfs kernels
retain their immediate I/O implementation; this is a build configuration,
not older-host compatibility.

The kernel uses `net_connect_async`, `net_send_async`, and `net_sendto_async` for operations that
may need a fresh block-list DNS check. These carry the same arguments as their
integer-returning predecessors, but return a byte-vector envelope:

- tag 0 followed by a little-endian `i32` result (including negative Linux errno);
- tag 2 followed by the request ID, exactly as for a pending `HostCall`.

The existing completion batches deliver these typed results to the same guest
waiter mechanism. Unlike an embedder `HostCall` result, the four bytes after tag
0 are an integer, not UTF-8. Static policy decisions retain a single host call
with an immediate reply, without allocating a future or parking a guest thread.

During `run`, `call`, `join` and `step`, fresh block-list
lookups are driven outside VM entries in the shared futures set. Resolver
failure or the 250 ms deadline denies access with `EACCES`; no TCP connect or
datagram transmission is attempted before authorization. UDP connect sends
nothing and is allowed without a policy check; each subsequent send checks its
destination. A stream sendto uses its connected peer, not the supplied address.
The existing process-wide limit of 32
resolver threads remains in force. System resolver calls cannot be interrupted:
cancellation discards their answers, and their slots remain occupied until the
workers finish. Snapshot restore interruption and poison-on-drop apply to these
pending typed calls just as to embedder calls. Restored typed calls fail with
`EINTR`, just like unfinished embedder calls.
Socket libraries, including Python's blocking socket operations, may retry
`EINTR` themselves; that is distinct from the host engine replaying a future.

Fresh DNS checks always use lazy async calls, including during boot, submit and
resume. Older kernels using the legacy integer-returning network calls receive
`EOPNOTSUPP` if authorization would
require a live DNS lookup; they must be rebuilt to use the deferred path.
Kernel binaries and the snapshot contract have changed, so existing snapshots
must be recreated.

## Validation

Build the kernels and Python runtime with `just build-kernel` and
`just build-rootfs python`. Run
`cargo test --test async_calls --test restore_host_calls` for the end-to-end
tests, including fresh-process pending-call interruption, and `cargo test --lib --
--ignored` for guest parser and restore tests (which need a hypervisor and rootfs, unlike
the ordinary library unit tests).

### Driving performance baseline

Run `cargo test --release --test driving_bench -- --ignored --nocapture` on a
host with a hypervisor and the local Python rootfs. The ignored benchmark uses
the existing test runner, with no extra benchmark dependencies. It measures
the async driver twice to expose ordering and host-load effects. Boot and five
warm-up calls are excluded; profiling is enabled throughout. A single
current-thread Tokio runtime is reused.

Each `BENCH drive` row reports median and p95 call latency, throughput, VM entries
per call and total driving-thread CPU time for the measured samples. CPU time
is available only on Linux, in 10 ms procfs ticks; `0.0` is below that resolution,
not proof of zero work. Peer-thread CPU is not included.

Workloads cover immediate guest calls, synchronous host functions, 5 ms guest
timers, sixteen concurrent 5 ms host calls, a 500 ms idle wait and persistent
TCP/UDP echo connections. The `tcp-wait` and `udp-wait` cases delay each peer reply
by 2 ms to exercise readiness rather than only the already-ready fast path.
Async host handlers overlap during fan-out.

The benchmark asserts one VM entry for immediate guest calls, two for
synchronous-host and timer/idle calls, and less than 100 ms of driving-thread CPU for the measured
500 ms idle wait. Delayed-peer cases must include readiness wakes, not just
single-entry calls with already-ready replies. Latencies are reported,
not asserted: shared-host load and Tokio's millisecond timer granularity make
universal timing thresholds flaky.
Use repeated runs on the same host to assess regressions.

#### Historical blocking/async comparison (2026-11-06)

Linux x86_64/KVM, Intel Core i9-13900, release build, local Python rootfs.
Recorded before removal of the blocking API. These are ranges of the two medians
per mode in one ABBA run after lifecycle
hardening, not confidence intervals or cross-machine performance guarantees:

| Workload | Blocking median | Async median | VM entries/call, blocking / async |
| --- | --- | --- | --- |
| Immediate | 18.5-18.6 us | 18.5-19.5 us | 1 / 1 |
| Synchronous host function | 31.6-31.9 us | 31.8-32.0 us | 1 / 1 |
| 5 ms guest timer | 5.18-5.50 ms | 6.40-6.54 ms | 2 / 2 |
| Sixteen 5 ms host calls | 89.36-89.49 ms | 11.18-11.21 ms | 1 / 2.00-2.05 |
| TCP echo | 62.3-84.6 us | 59.4-62.8 us | 1.01-1.03 / 1.00-1.03 |
| TCP echo, 2 ms peer delay | 2.77-2.94 ms | 2.42-2.79 ms | 2 / 2 |
| UDP echo | 63.4-68.8 us | 63.8-65.9 us | 1.01 / 1.01-1.05 |
| UDP echo, 2 ms peer delay | 2.75-2.76 ms | 2.44-2.82 ms | 2 / 2 |
| 500 ms idle wait | 500.38-500.55 ms | 501.13-502.12 ms | 2 / 2 |

Both idle paths measured below one 10 ms CPU tick. Immediate calls retained
their single-entry fast path. Async fan-out was about eight times faster than
serialized blocking handlers. Tokio's timer granularity adds roughly 1 ms to
short sleeps here; it does not cause extra VM entries. Network latency tails
varied between repetitions, so these samples do not establish a universal
network speedup. The pre-hardening run had the same entry counts and comparable
fan-out medians (89.50-89.56 ms blocking, 11.17-11.19 ms async).

### Lifecycle and portability coverage

The ordinary unit tests now repeatedly fill all 1024 host-call slots, cancel and
refill a quarter, and verify exact 64-result batches without duplicate or
cancelled IDs. Separate clear tests cover queued, running and prepared-batch
phases and verify that all receiver futures are dropped. Socket tests churn 32
registrations across eight runtime lifetimes, closing/rebinding half each time.
A retained-timer regression reproduces the panic from polling a timer after its
original runtime shuts down and verifies rebinding on the next drive.

Guest tests complete 130 concurrent waiters in exactly three completion entries
over three rounds, and cancel/restore sixteen pending calls over eight rounds.
Existing tests retain coverage for backpressure, unread-data spinning, idle CPU,
out-of-order replies, close/restore and batched timer/network wakes.

There is one production `FuturesUnordered` driving the sandbox. Readiness tests
use the shared engine. A DNS future's local answer/deadline `select!` is part of
that one operation, not a second sandbox driver. There is no separate blocking
socket waiter or step loop.

| Platform | Validation available for this change |
| --- | --- |
| Linux x86_64 / KVM | Unit, guest, CLI/project, wire-parser and release benchmark execution |
| Linux x86_64 / MSHV | Feature-enabled library compiles; MSHV execution not performed |
| Windows x86_64 / WHP | All test targets cross-compile; no Windows execution host available |
| macOS arm64 / HVF; Linux arm64 | Native execution and cross-compilation not performed here |

Run `cargo test --lib`, `cargo test --test async_calls`, `cargo test --test step`,
`cargo test --doc` and `cargo clippy --all-targets -- -D warnings`.
The step suite's Go checkpoint test additionally requires its compiled fixture.
Windows compile coverage uses
`cargo check --tests --target x86_64-pc-windows-gnu`; this is not a replacement
for running the tests under WHP. MSHV compile coverage uses
`cargo check --features mshv --lib`. Native macOS/arm64 validation remains a release
gate on hosts with those hypervisors and matching guest fixtures.
