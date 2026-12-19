# Kernel

The embedded kernel is a Unikraft app-elfloader built against `jprendes/unikraft`'s `feat/sandbox-command` branch, based on `unikraft/unikraft`'s `plat-hyperlight-v2` branch. Its `plat/hyperlight` carries the cooperative step model (`step.c`, `/dev/hlcall`) and async host-call protocol that let the host drive long-running guests and snapshot them mid-run. Command execution identity, scheduler policy, and service lifecycle stay in the platform, using generic library hooks. There is one binary per architecture:

| Binary | Hosts |
|--------|-------|
| `elfloader_hyperlight-x86_64` | Linux (KVM, MSHV), Windows (WHP) |
| `elfloader_hyperlight-arm64` | macOS on Apple silicon (HVF), Linux arm64 (KVM) |

Users don't need to build these — `hluk` embeds the one for its host via `include_bytes!`. Only the rootfs (built with `just build-rootfs`) needs to be produced by users.

Fatal signals interrupt pending async host calls and cancel their host requests,
so process termination does not wait for an embedder future to complete.
Concurrent `waitpid` callers have separate wake semaphores so a waiter for one
child cannot consume another waiter's notification.

## Command policy and generic hooks

`feat/command-kernel-hooks` isolates three generic commits above `feat/async-host-calls`.
`feat/sandbox-command` adds only platform and hostsock changes above those hooks.

| Generic review unit | Contract | Platform responsibility |
|---------------------|----------|-------------------------|
| `ukschedcoop`: eligibility event | Consult the same eligibility predicate for runnable threads, sleeping deadlines, and idle progress. Without a handler, all threads remain eligible. Handlers must not block, allocate, fail, or undo a rejection. | Select the active execution while allowing shared infrastructure to run. |
| `ukboot`: init service events | Notify services after POSIX init is ready and before it returns. A service may request standalone operation; otherwise application startup and shutdown are unchanged. | Start/stop the launcher and request standalone operation only for command-only boot. |
| `posix-process`: lifecycle hooks | Report committed exec and exit status, expose uncommitted exec-image state, permit opt-in reaping, and terminate processes selected by a caller-supplied predicate. Preserve init protection and creation-rollback ownership. | Attribute processes to executions, report launch/exit, request root reaping, select descendants to terminate, and choose immediate I/O during executable loading. |

Command policy belongs in `plat/hyperlight`; `hostsock` uses its execution identity
for readiness ownership. Generic libraries must not depend on Hyperlight headers
or interpret command IDs. `hostfs` has no command-only changes.

Review the two layers independently from the repository root:

```bash
git -C kernel/unikraft log --reverse --oneline \
    feat/async-host-calls..feat/command-kernel-hooks
git -C kernel/unikraft diff \
    feat/async-host-calls...feat/command-kernel-hooks
git -C kernel/unikraft diff \
    feat/command-kernel-hooks...feat/sandbox-command
```

The hooks depend on the async base, including per-thread wait notifications and
unlocked device ioctls; they are not a standalone upstream patch set.

## Configuration

See `../defconfig-elfloader` for the full kconfig used to build this kernel. The arm64 build adds `../defconfig-elfloader.arm64` on top.

## Rebuilding from source

The kernel is built from three git submodules pinned under `kernel/`:

| Submodule | Source | Branch |
|-----------|--------|--------|
| `unikraft` | [jprendes/unikraft](https://github.com/jprendes/unikraft) | `feat/sandbox-command` |
| `app-elfloader` | [jprendes/app-elfloader](https://github.com/jprendes/app-elfloader): the existing loader fixes plus kernel-time libelf initialization for command-only boot | `feat/sandbox-command` |
| `libs/libelf` | [unikraft/lib-libelf](https://github.com/unikraft/lib-libelf) | `staging` |

```bash
# Initialise submodules (first time only)
git submodule update --init --recursive

# Build both kernels (or one: just build-kernel arm64)
just build-kernel

# Verify the committed binaries match source (CI uses this)
just verify-kernel
```

Both are built in an amd64 Docker builder (emulated on an arm64 host), so they come out the same on any host; the arm64 one is cross-compiled (`gcc-aarch64-linux-gnu` in `Dockerfile.build`).

The build is reproducible — `CONFIG_LIBUKLIBID_INFO_COMPILEDATE=n` in the defconfig ensures the same source always produces the same binary.

<!-- TODO: upstream kernel changes to kraft so this can be built with
     `kraft build --plat hyperlight --arch x86_64` without manual patching. -->
