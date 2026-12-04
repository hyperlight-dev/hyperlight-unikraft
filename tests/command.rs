// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

use std::sync::{Arc, Mutex};
use std::time::Duration;

use futures::{
    FutureExt,
    io::{AsyncReadExt, AsyncWriteExt},
};
use hyperlight_unikraft::{Mount, SandboxBuilder, command::Stdio};

mod common;

fn builder() -> SandboxBuilder {
    common::require_bin("c", "command");
    SandboxBuilder::from_initrd(common::require_rootfs("c"))
        .mounts(vec![Mount::ro(common::require_bins("c"), "/mnt/bin")])
        .scratch_mb(128)
        .echo_output(false)
}

fn on_next_entry<T>(hook: impl FnOnce() + Send + 'static, action: impl FnOnce() -> T) -> T {
    use tracing_subscriber::{Layer, layer::Context, prelude::*};

    struct EntryHook(Mutex<Option<Box<dyn FnOnce() + Send>>>);
    impl<S: tracing::Subscriber> Layer<S> for EntryHook {
        fn on_event(&self, event: &tracing::Event<'_>, _: Context<'_, S>) {
            if event.metadata().target() == "hyperlight_unikraft"
                && event.metadata().fields().field("yielded").is_some()
            {
                let hook = self.0.lock().unwrap().take();
                if let Some(hook) = hook {
                    hook();
                }
            }
        }
    }
    tracing::subscriber::with_default(
        tracing_subscriber::registry().with(EntryHook(Mutex::new(Some(Box::new(hook))))),
        action,
    )
}

async fn read_while_running(
    child: &mut hyperlight_unikraft::command::Child,
    stdout: &mut (impl futures::io::AsyncRead + Unpin),
    bytes: &mut [u8],
) {
    let result = tokio::time::timeout(
        Duration::from_secs(5),
        futures::future::select(Box::pin(stdout.read_exact(bytes)), Box::pin(child.wait())),
    )
    .await
    .unwrap();
    match result {
        futures::future::Either::Left((read, _)) => read.unwrap(),
        futures::future::Either::Right((status, _)) => {
            panic!("command exited before producing expected output: {status:?}")
        }
    }
}

#[tokio::test]
async fn output_modes_complete_without_readers_and_preserve_drop_counts() {
    // Non-backpressuring modes must finish without readers and account for every lost byte.
    let sandbox = builder().boot_commands().unwrap();
    for mode in [
        Stdio::head(0),
        Stdio::tail(0),
        Stdio::head(5000),
        Stdio::tail(5000),
        Stdio::unbounded(),
    ] {
        let mut child = sandbox
            .command("/mnt/bin/command")
            .arg("large")
            .stdout(mode)
            .stderr(mode)
            .spawn()
            .await
            .unwrap();
        // Waiting before reading exposes any accidental output backpressure.
        assert!(
            tokio::time::timeout(Duration::from_secs(5), child.wait())
                .await
                .unwrap()
                .unwrap()
                .success()
        );
        let retained = match mode {
            Stdio::Head(n) | Stdio::Tail(n) => n,
            _ => 320 * 1024,
        };
        let dropped = (320 * 1024 - retained) as u64;
        assert_eq!(child.stdout.as_ref().unwrap().dropped_bytes(), dropped);
        assert_eq!(child.stderr.as_ref().unwrap().dropped_bytes(), dropped);
        let output = child.wait_with_output().await.unwrap();
        assert_eq!(output.stdout, vec![b'x'; retained]);
        assert_eq!(output.stderr, output.stdout);
        assert_eq!(output.stdout_dropped, dropped);
        assert_eq!(output.stderr_dropped, dropped);
    }
}

#[tokio::test]
async fn output_capture_defaults_do_not_change_later_launches() {
    // Both completed and cancelled captures must leave reusable builders unchanged.
    let sandbox = builder().boot_commands().unwrap();
    for cancel in [false, true] {
        let mut command = sandbox.command("/mnt/bin/command");
        command.arg("large");
        if cancel {
            assert!(command.output().now_or_never().is_none());
        } else {
            assert!(command.output().await.unwrap().status.success());
        }
        assert!(
            tokio::time::timeout(Duration::from_secs(5), command.status())
                .await
                .unwrap()
                .unwrap()
                .success()
        );
    }
}

#[tokio::test]
async fn output_preserves_configured_modes_and_rejects_output_only_stdin() {
    // The output helper must respect explicit policies, without allowing them on stdin.
    let sandbox = builder().boot_commands().unwrap();
    let output = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "0", "abcdef"])
        .stdout(Stdio::head(3))
        .stderr(Stdio::tail(0))
        .output()
        .await
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"abc");
    assert_eq!(output.stdout_dropped, 4);
    assert_eq!(output.stderr_dropped, 0);
    // Rejected stdin policies must not leave partially registered children.
    for mode in [Stdio::head(3), Stdio::tail(3), Stdio::unbounded()] {
        assert!(matches!(
            sandbox.command("/mnt/bin/command").stdin(mode).spawn().await,
            Err(hyperlight_unikraft::Error::Wait(error))
                if error.kind() == std::io::ErrorKind::InvalidInput
        ));
    }
    assert!(sandbox.children().is_empty());
}

#[tokio::test]
async fn tokio_pipes_echo_with_backpressure_and_stdin_shutdown() {
    // Tokio adapters must carry more than a pipe's capacity and propagate stdin shutdown.
    use tokio::io::AsyncWriteExt as TokioAsyncWriteExt;

    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("echo")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    let mut stdout = child.stdout.take().unwrap();
    let input: Vec<u8> = (0..=255).cycle().take(256 * 1024).collect();
    let mut output = Vec::new();
    // Input, guest progress, and output must advance together through bounded buffers.
    let (status, (), copied) = tokio::time::timeout(Duration::from_secs(5), async {
        tokio::join!(
            child.wait(),
            async {
                TokioAsyncWriteExt::write_all(&mut stdin, &input)
                    .await
                    .unwrap();
                TokioAsyncWriteExt::flush(&mut stdin).await.unwrap();
                stdin.shutdown().await.unwrap();
            },
            tokio::io::copy(&mut stdout, &mut output),
        )
    })
    .await
    .unwrap();
    assert!(status.unwrap().success());
    assert_eq!(copied.unwrap(), input.len() as u64);
    assert_eq!(output, input);
    assert_eq!(
        TokioAsyncWriteExt::write_all(&mut stdin, b"x")
            .await
            .unwrap_err()
            .kind(),
        std::io::ErrorKind::BrokenPipe
    );
}

#[tokio::test]
async fn tokio_output_preserves_read_buf_contents_and_drains_both_streams() {
    // Reads append to an existing ReadBuf without clobbering its prefix, including at EOF.
    use std::{mem::MaybeUninit, pin::Pin};
    use tokio::io::{AsyncRead, ReadBuf};

    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("large")
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdout = child.stdout.take().unwrap();
    let mut stderr = child.stderr.take().unwrap();
    let mut storage = [MaybeUninit::uninit(); 16];
    let mut buffer = ReadBuf::uninit(&mut storage);
    buffer.put_slice(b"prefix");
    futures::future::poll_fn(|cx| Pin::new(&mut stdout).poll_read(cx, &mut buffer))
        .await
        .unwrap();
    assert_eq!(buffer.filled(), b"prefixxxxxxxxxxx");
    let mut output = buffer.filled()[6..].to_vec();
    let mut errors = Vec::new();
    // Drain both streams so one full pipe cannot prevent the other from reaching EOF.
    let (status, copied, copied_errors) = tokio::time::timeout(Duration::from_secs(5), async {
        tokio::join!(
            child.wait(),
            tokio::io::copy(&mut stdout, &mut output),
            tokio::io::copy(&mut stderr, &mut errors),
        )
    })
    .await
    .unwrap();
    assert!(status.unwrap().success());
    assert_eq!(copied.unwrap(), 320 * 1024 - 10);
    assert_eq!(copied_errors.unwrap(), 320 * 1024);
    assert_eq!(output, vec![b'x'; 320 * 1024]);
    assert_eq!(errors, output);
    // At EOF the adapter must not alter bytes already marked as filled.
    buffer.clear();
    buffer.put_slice(b"prefix");
    futures::future::poll_fn(|cx| Pin::new(&mut stdout).poll_read(cx, &mut buffer))
        .await
        .unwrap();
    assert_eq!(buffer.filled(), b"prefix");
}

#[tokio::test]
async fn root_exit_from_another_thread_cleans_up_without_a_supervisor() {
    // A non-main thread can end its root without terminating an unrelated command.
    let sandbox = builder().boot_commands().unwrap();
    let mut other = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "60000", "other"])
        .spawn()
        .await
        .unwrap();
    let output = tokio::time::timeout(
        Duration::from_secs(5),
        sandbox
            .command("/mnt/bin/command")
            .arg("thread-exit")
            .output(),
    )
    .await
    .unwrap()
    .unwrap();
    assert_eq!(output.status.code(), Some(23));
    assert!(output.stdout.is_empty());
    assert!(output.stderr.is_empty());
    assert_eq!(sandbox.children().len(), 1);
    assert!(other.try_wait().unwrap().is_none());
    other.kill().await.unwrap();
    assert_eq!(other.wait().await.unwrap().signal(), Some(9));
    assert!(
        sandbox
            .command("/mnt/bin/command")
            .args(["sleep", "0", "done"])
            .status()
            .await
            .unwrap()
            .success()
    );
}

#[tokio::test]
async fn guest_stdio_epoll_and_short_vectored_reads_preserve_input() {
    // Guest readiness and short readv calls must consume each input byte exactly once.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("stdio-poll")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    stdin.write_all(b"abcdefghijk").await.unwrap();
    drop(stdin);
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"ready\nabcdefghijk");
}

#[tokio::test]
async fn guest_stdio_nonblocking_backpressure_wakes_poll_without_committing_failed_writes() {
    // Failed nonblocking writes must not leak bytes when draining makes stdout writable.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("stdio-backpressure")
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stderr = child.stderr.take().unwrap();
    let mut marker = [0; 8];
    read_while_running(&mut child, &mut stderr, &mut marker).await;
    assert_eq!(&marker, b"blocked\n");
    assert!(child.try_wait().unwrap().is_none());
    // Only now drain stdout; the failed write must be absent and the retry appear once.
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout.len(), 64 * 1024 + 1);
    assert!(output.stdout[..64 * 1024].iter().all(|&byte| byte == b'x'));
    assert_eq!(output.stdout.last(), Some(&b'!'));
}

#[tokio::test]
async fn guest_stdio_eof_waits_for_last_duplicate_but_not_process_exit() {
    // EOF follows the last guest descriptor, even while the root still waits on stdin.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("stdio-dup")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    let mut stdout = child.stdout.take().unwrap();
    stdin.write_all(b"g").await.unwrap();
    let mut bytes = Vec::new();
    match tokio::time::timeout(
        Duration::from_secs(5),
        futures::future::select(
            Box::pin(stdout.read_to_end(&mut bytes)),
            Box::pin(child.wait()),
        ),
    )
    .await
    .unwrap()
    {
        futures::future::Either::Left((result, _)) => {
            result.unwrap();
        }
        futures::future::Either::Right((result, _)) => {
            panic!("exited before stdin EOF: {result:?}")
        }
    }
    assert_eq!(bytes, b"kept");
    assert!(child.try_wait().unwrap().is_none());
    // Stdout has reached EOF independently; closing stdin now lets the root finish.
    drop(stdin);
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stderr, b"redirected");
}

#[tokio::test]
async fn closing_guest_stdio_cancels_its_pending_readiness_watch() {
    // Closing a watched guest descriptor must not leave a worker keeping the tree alive.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("stdio-close-poll")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    assert_eq!(
        stdin.write_all(b"x").await.unwrap_err().kind(),
        std::io::ErrorKind::BrokenPipe
    );
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"closed\n");
    assert!(sandbox.children().is_empty());
}

#[tokio::test]
async fn closing_host_output_returns_epipe_to_the_guest_writer() {
    // Losing the host reader must reach the guest as a write error, not a stalled pipe.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("stdio-broken-output")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    drop(child.stdout.take().unwrap());
    stdin.write_all(b"x").await.unwrap();
    drop(stdin);
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stderr, b"broken\n");
}

#[tokio::test]
async fn passive_pipes_do_not_poll_host_calls_without_a_wait() {
    // Pipe operations may move buffered bytes, but only a child wait drives host handlers.
    use std::sync::atomic::{AtomicUsize, Ordering};

    for stream in ["stdin", "stdout", "stderr"] {
        let polled = Arc::new(AtomicUsize::new(0));
        let observed = polled.clone();
        let sandbox = builder()
            .async_host_function("gate", move |_| {
                observed.fetch_add(1, Ordering::SeqCst);
                std::future::ready(Ok("reply".into()))
            })
            .boot_commands()
            .unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .args(["host", "[]"])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        let mut byte = [0];
        match stream {
            "stdin" => {
                let stdin = child.stdin.as_mut().unwrap();
                let input = vec![b'x'; 64 * 1024];
                stdin.write_all(&input).now_or_never().unwrap().unwrap();
                assert!(stdin.write_all(b"x").now_or_never().is_none());
                stdin.flush().await.unwrap();
                stdin.close().await.unwrap();
            }
            "stdout" => {
                assert!(
                    child
                        .stdout
                        .as_mut()
                        .unwrap()
                        .read(&mut byte)
                        .now_or_never()
                        .is_none()
                );
            }
            "stderr" => {
                assert!(
                    child
                        .stderr
                        .as_mut()
                        .unwrap()
                        .read(&mut byte)
                        .now_or_never()
                        .is_none()
                );
            }
            _ => unreachable!(),
        }
        assert_eq!(
            polled.load(Ordering::SeqCst),
            0,
            "{stream} drove a host call"
        );
        assert!(child.try_wait().unwrap().is_none());
        // Switching to a driving wait should invoke the untouched handler exactly once.
        let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
            .await
            .unwrap()
            .unwrap();
        assert!(output.status.success());
        assert_eq!(output.stdout, b"reply");
        assert!(output.stderr.is_empty());
        assert_eq!(polled.load(Ordering::SeqCst), 1);
    }
}

#[tokio::test]
async fn passive_output_does_not_resume_an_expired_guest_timer() {
    // An expired timer alone must not let passive reads schedule guest work.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "1", "done"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    tokio::time::sleep(Duration::from_millis(20)).await;
    for _ in 0..8 {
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
    // The same expired timer becomes actionable once a driving wait is polled.
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"done\n");
}

#[tokio::test]
async fn dropping_last_sandbox_wakes_children_and_pipes_and_cancels_host_work() {
    // All blocked consumers must observe shutdown without retaining the sandbox owner.
    use std::sync::atomic::{AtomicUsize, Ordering};
    use std::task::Context;

    #[derive(Default)]
    struct WakeCount(AtomicUsize);
    impl futures::task::ArcWake for WakeCount {
        fn wake_by_ref(this: &Arc<Self>) {
            this.0.fetch_add(1, Ordering::SeqCst);
        }
    }

    let (sender, receiver) = futures::channel::oneshot::channel::<String>();
    let receiver = Mutex::new(Some(receiver));
    let sandbox = builder()
        .async_host_function("gate", move |_| {
            let receiver = receiver.lock().unwrap().take().unwrap();
            async move { receiver.await.map_err(|error| error.to_string()) }
        })
        .boot_commands()
        .unwrap();
    let mut command = sandbox.command("/mnt/bin/command");
    let mut child = command
        .args(["host", "[]"])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let info = sandbox.children().into_iter().last().unwrap();
    let mut stdin = child.stdin.take().unwrap();
    let mut stdout = child.stdout.take().unwrap();
    let mut stderr = child.stderr.take().unwrap();
    let mut wait = Box::pin(child.wait());
    let mut out = [0];
    let mut err = [0];
    let mut read = Box::pin(stdout.read(&mut out));
    let mut read_err = Box::pin(stderr.read(&mut err));
    let input = vec![b'x'; 1024 * 1024];
    let mut write = Box::pin(stdin.write_all(&input));
    let counts: Vec<_> = (0..4).map(|_| Arc::new(WakeCount::default())).collect();
    let wakers: Vec<_> = counts.iter().cloned().map(futures::task::waker).collect();
    // Settle input forwarding so none of the tasks is already scheduled to run.
    for _ in 0..128 {
        for count in &counts {
            count.0.store(0, Ordering::SeqCst);
        }
        assert!(
            wait.as_mut()
                .poll(&mut Context::from_waker(&wakers[0]))
                .is_pending()
        );
        assert!(
            read.as_mut()
                .poll(&mut Context::from_waker(&wakers[1]))
                .is_pending()
        );
        assert!(
            read_err
                .as_mut()
                .poll(&mut Context::from_waker(&wakers[2]))
                .is_pending()
        );
        assert!(
            write
                .as_mut()
                .poll(&mut Context::from_waker(&wakers[3]))
                .is_pending()
        );
        if counts
            .iter()
            .all(|count| count.0.load(Ordering::SeqCst) == 0)
        {
            break;
        }
    }
    assert!(
        counts
            .iter()
            .all(|count| count.0.load(Ordering::SeqCst) == 0)
    );
    assert!(!sender.is_canceled());
    assert!(!info.completed());
    // Shutdown itself must wake every settled task, even when triggered on another thread.
    std::thread::spawn(move || drop(sandbox)).join().unwrap();
    assert!(
        matches!(command.spawn().await, Err(hyperlight_unikraft::Error::Wait(error))
        if error.kind() == std::io::ErrorKind::NotFound)
    );
    assert!(sender.is_canceled());
    assert!(
        counts
            .iter()
            .all(|count| count.0.load(Ordering::SeqCst) > 0),
        "shutdown wake counts: {:?}",
        counts
            .iter()
            .map(|count| count.0.load(Ordering::SeqCst))
            .collect::<Vec<_>>()
    );
    assert!(info.completed() && info.parked());
    // Previously pending operations now terminate without any further guest driving.
    assert_eq!(wait.now_or_never().unwrap().unwrap().signal(), Some(9));
    assert_eq!(read.now_or_never().unwrap().unwrap(), 0);
    assert_eq!(read_err.now_or_never().unwrap().unwrap(), 0);
    assert_eq!(
        write.now_or_never().unwrap().unwrap_err().kind(),
        std::io::ErrorKind::BrokenPipe
    );
    assert_eq!(
        stdin.flush().await.unwrap_err().kind(),
        std::io::ErrorKind::BrokenPipe
    );
    stdin.close().await.unwrap();
    assert_eq!(child.try_wait().unwrap().unwrap().signal(), Some(9));
    child.kill().await.unwrap();
    assert!(info.restore().await.is_err());
}

#[tokio::test]
async fn sandbox_drop_preserves_completed_status_and_buffered_output() {
    // Teardown must not replace a completed result with SIGKILL or discard unread output.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "0", "retained"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    assert!(child.wait().await.unwrap().success());
    let pid = child.id();
    drop(sandbox);
    assert_eq!(child.id(), pid);
    let output = child.wait_with_output().await.unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"retained\n");
}

#[tokio::test]
async fn pipe_wakeup_can_drop_the_sandbox_without_delaying_shutdown() {
    // A user waker can synchronously destroy the sandbox from inside a pipe operation.
    use hyperlight_unikraft::command::{ChildInfo, CommandSandbox};
    use std::task::Context;

    struct DropOnWake {
        owner: Mutex<Option<CommandSandbox>>,
        info: ChildInfo,
    }
    impl futures::task::ArcWake for DropOnWake {
        fn wake_by_ref(this: &Arc<Self>) {
            let owner = this.owner.lock().unwrap().take();
            if let Some(owner) = owner {
                drop(owner);
                assert!(this.info.completed(), "pipe operation retained the sandbox");
            }
        }
    }

    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("echo")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let info = sandbox
        .children()
        .by_id(child.execution_id())
        .unwrap()
        .clone();
    let mut stdin = child.stdin.take().unwrap();
    let wake = Arc::new(DropOnWake {
        owner: Mutex::new(None),
        info,
    });
    let waker = futures::task::waker(wake.clone());
    let mut wait = Box::pin(child.wait());
    for _ in 0..4 {
        assert!(
            wait.as_mut()
                .poll(&mut Context::from_waker(&waker))
                .is_pending()
        );
    }
    // Arm teardown only after registration, then trigger it from the pipe's notification.
    *wake.owner.lock().unwrap() = Some(sandbox);
    stdin.write_all(b"input").await.unwrap();
    assert!(wake.owner.lock().unwrap().is_none());
    assert!(wake.info.completed());
    assert_eq!(wait.await.unwrap().signal(), Some(9));
    assert_eq!(
        stdin.flush().await.unwrap_err().kind(),
        std::io::ErrorKind::BrokenPipe
    );
    stdin.close().await.unwrap();
    assert_eq!(
        child.stdout.as_mut().unwrap().read(&mut [0]).await.unwrap(),
        0
    );
}

#[tokio::test]
async fn sandbox_drop_closes_sockets_even_with_taken_pipes_alive() {
    // Detached pipe handles must not keep execution-owned network resources alive.
    use tokio::io::AsyncRead as _;
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let port = listener.local_addr().unwrap().port().to_string();
    let sandbox = builder()
        .network(hyperlight_unikraft::NetworkPolicy::AllowAll)
        .boot_commands()
        .unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["park-socket", &port])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdout = child.stdout.take().unwrap();
    let mut ready = [0; 6];
    read_while_running(&mut child, &mut stdout, &mut ready).await;
    assert_eq!(&ready, b"ready\n");
    let (mut socket, _) = listener.accept().await.unwrap();
    // Keep both child and reader alive while observing connection closure at the peer.
    drop(sandbox);
    let mut byte = [0];
    let mut buffer = tokio::io::ReadBuf::new(&mut byte);
    tokio::time::timeout(
        Duration::from_secs(5),
        futures::future::poll_fn(|cx| std::pin::Pin::new(&mut socket).poll_read(cx, &mut buffer)),
    )
    .await
    .unwrap()
    .unwrap();
    assert!(buffer.filled().is_empty());
    assert_eq!(child.wait().await.unwrap().signal(), Some(9));
    drop(child);
    assert_eq!(stdout.read(&mut byte).await.unwrap(), 0);
}

#[tokio::test]
async fn host_future_can_drop_the_last_sandbox_owner() {
    // Dropping the owner while its handler is polled must cancel that same pending work.
    let owner = Arc::new(Mutex::new(None));
    let release = owner.clone();
    let (sender, receiver) = futures::channel::oneshot::channel::<String>();
    let receiver = Mutex::new(Some(receiver));
    let sandbox = builder()
        .async_host_function("gate", move |_| {
            drop(release.lock().unwrap().take());
            let receiver = receiver.lock().unwrap().take().unwrap();
            async move { receiver.await.map_err(|error| error.to_string()) }
        })
        .boot_commands()
        .unwrap();
    let child = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[]"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    *owner.lock().unwrap() = Some(sandbox);
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert_eq!(output.status.signal(), Some(9));
    assert!(sender.is_canceled());
    assert!(owner.lock().unwrap().is_none());
}

#[tokio::test]
async fn dropping_a_child_kills_only_its_tree_and_cancels_pending_calls() {
    // Child drop invalidates its taken pipes and host call, but leaves other trees runnable.
    let (sender, receiver) = futures::channel::oneshot::channel::<String>();
    let receiver = Mutex::new(Some(receiver));
    let sandbox = builder()
        .async_host_function("gate", move |_| {
            let receiver = receiver.lock().unwrap().take().unwrap();
            async move { receiver.await.map_err(|error| error.to_string()) }
        })
        .boot_commands()
        .unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[]"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let id = child.execution_id();
    let mut stdout = child.stdout.take().unwrap();
    assert!(child.wait().now_or_never().is_none());
    let mut other = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "20", "other"])
        .spawn()
        .await
        .unwrap();
    // The victim has a polled host call; the sibling has not yet been driven to completion.
    drop(child);
    assert!(sender.is_canceled());
    assert!(stdout.read(&mut [0]).await.is_err());
    assert!(sandbox.children().by_id(id).is_none());
    assert!(other.try_wait().unwrap().is_none());
    assert!(other.wait().await.unwrap().success());
}

#[test]
fn dropping_a_tree_needs_no_runtime_and_does_not_drive_host_handlers() {
    // Drop cleanup must work synchronously for both pending calls and sleeping descendants.
    async {
        let sandbox = builder()
            .async_host_function("gate", |_| -> std::future::Ready<Result<String, String>> {
                panic!("drop must not poll host handlers");
            })
            .boot_commands()
            .unwrap();
        for args in [vec!["host", "[]"], vec!["sleep-tree", "60000"]] {
            let child = sandbox
                .command("/mnt/bin/command")
                .args(args)
                .spawn()
                .await
                .unwrap();
            let id = child.execution_id();
            let children = sandbox.children();
            let info = children.by_id(id).unwrap();
            drop(child);
            assert!(info.completed());
            assert!(sandbox.children().by_id(id).is_none());
            assert!(info.restore().await.is_err());
        }
    }
    .now_or_never()
    .expect("uncontended lifecycle operations need no runtime");
}

#[tokio::test]
async fn cancelling_owned_output_kills_but_cancelling_borrowed_wait_does_not() {
    // Cancellation follows ownership: a borrowed wait leaves its child, an owned collector does not.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "60000", "done"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let info = sandbox.children().into_iter().last().unwrap();
    assert!(child.wait().now_or_never().is_none());
    assert!(!info.completed() && !info.parked());
    // Unlike the borrowed future above, this pending future owns and drops the child.
    assert!(child.wait_with_output().now_or_never().is_none());
    assert!(info.completed() && info.parked());
    assert!(sandbox.children().is_empty());
    assert!(info.restore().await.is_err());
}

#[tokio::test]
async fn host_future_can_drop_another_child_and_terminate_without_deadlocking() {
    // An async handler may destroy another child while the caller continues normally.
    let slot = Arc::new(Mutex::new(None));
    let owned = slot.clone();
    let sandbox = builder()
        .async_host_function("gate", move |_| {
            drop(owned.lock().unwrap().take());
            std::future::ready(Ok("not delivered".into()))
        })
        .boot_commands()
        .unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "60000", "victim"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let id = child.execution_id();
    let mut stdout = child.stdout.take().unwrap();
    *slot.lock().unwrap() = Some(child);
    let mut caller = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[]"])
        .spawn()
        .await
        .unwrap();
    assert!(caller.wait().await.unwrap().success());
    assert!(stdout.read(&mut [0]).await.is_err());
    assert!(sandbox.children().by_id(id).is_none());
}

#[tokio::test]
async fn host_callback_can_drop_another_tree_without_the_vm_lock() {
    // Synchronous host handlers must also be able to trigger whole-tree drop cleanup.
    let victim = Arc::new(Mutex::new(None));
    let owned = victim.clone();
    let sandbox = builder()
        .host_function("gate", move |_| {
            drop(owned.lock().unwrap().take());
            Ok("done".into())
        })
        .boot_commands()
        .unwrap();
    let child = sandbox
        .command("/mnt/bin/command")
        .args(["sleep-tree", "60000"])
        .spawn()
        .await
        .unwrap();
    let info = sandbox.children().into_iter().last().unwrap();
    *victim.lock().unwrap() = Some(child);
    let mut caller = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[]"])
        .spawn()
        .await
        .unwrap();
    assert!(caller.wait().await.unwrap().success());
    assert!(victim.lock().unwrap().is_none());
    assert!(info.completed());
    assert!(sandbox.children().is_empty());
    assert!(info.restore().await.is_err());
}

#[tokio::test]
async fn cancelling_a_contended_kill_keeps_the_child_registered() {
    // Cancelling before VM access must leave both the victim and its name untouched.
    use hyperlight_unikraft::command::Child;

    let victim: Arc<Mutex<Option<Child>>> = Arc::new(Mutex::new(None));
    let owned = victim.clone();
    let sandbox = builder()
        .host_function("gate", |_| Ok("done".into()))
        .boot_commands()
        .unwrap();
    let child = sandbox
        .command("/mnt/bin/command")
        .name("victim")
        .args(["sleep", "60000", "victim"])
        .spawn()
        .await
        .unwrap();
    let id = child.execution_id();
    *victim.lock().unwrap() = Some(child);
    // Poll and discard kill while another entry holds the locks it needs.
    let mut caller = on_next_entry(
        move || {
            let mut victim = owned.lock().unwrap();
            assert!(victim.as_mut().unwrap().kill().now_or_never().is_none());
        },
        || {
            sandbox
                .command("/mnt/bin/command")
                .args(["host", "[]"])
                .spawn()
                .now_or_never()
                .unwrap()
                .unwrap()
        },
    );
    assert!(caller.wait().await.unwrap().success());
    assert!(!sandbox.children().by_id(id).unwrap().completed());
    assert_eq!(
        sandbox.children().by_name("victim").unwrap().execution_id,
        id
    );
    // A later uncontended kill must still be able to remove the original registration.
    let mut child = victim.lock().unwrap().take().unwrap();
    child.kill().await.unwrap();
    assert!(sandbox.children().by_id(id).is_none());
    assert!(sandbox.children().by_name("victim").is_none());
}

#[tokio::test]
async fn pending_lifecycle_futures_do_not_keep_the_sandbox_alive() {
    // Suspended operations must release strong ownership and tolerate sandbox teardown.
    use std::sync::{Barrier, mpsc};
    let (entered, receive) = mpsc::channel();
    let barrier = Arc::new(Barrier::new(2));
    let release = barrier.clone();
    let sandbox = builder()
        .host_function("gate", |_| Ok("done".into()))
        .boot_commands()
        .unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .name("victim")
        .args(["sleep", "60000", "victim"])
        .spawn()
        .await
        .unwrap();
    let children = sandbox.children();
    let mut caller = sandbox.command("/mnt/bin/command");
    caller.args(["host", "[]"]);
    let entry = std::thread::spawn(move || {
        on_next_entry(
            move || {
                entered.send(()).unwrap();
                barrier.wait();
            },
            || caller.spawn().now_or_never().unwrap().unwrap(),
        )
    });
    receive.recv_timeout(Duration::from_secs(5)).unwrap();
    let mut command = sandbox.command("/mnt/bin/command");
    let mut spawn = Box::pin(command.spawn());
    let mut restore = Box::pin(children["victim"].restore());
    let mut info_kill = Box::pin(children["victim"].kill());
    let mut kill = Box::pin(child.kill());
    assert!(spawn.as_mut().now_or_never().is_none());
    assert!(restore.as_mut().now_or_never().is_none());
    assert!(info_kill.as_mut().now_or_never().is_none());
    assert!(kill.as_mut().now_or_never().is_none());
    release.wait();
    drop(entry.join().unwrap());
    // Leave all four futures pending while removing the only sandbox owner.
    drop(sandbox);
    assert!(children["victim"].completed());
    assert!(
        matches!(spawn.await, Err(hyperlight_unikraft::Error::Wait(error))
        if error.kind() == std::io::ErrorKind::NotFound)
    );
    assert!(
        matches!(restore.await, Err(hyperlight_unikraft::Error::Wait(error))
        if error.kind() == std::io::ErrorKind::NotFound)
    );
    info_kill.await.unwrap();
    kill.await.unwrap();
    assert_eq!(child.try_wait().unwrap().unwrap().signal(), Some(9));
}

#[tokio::test]
async fn invalid_names_do_not_register_children_and_unnamed_children_remain_supported() {
    // Name validation must neither leak registrations nor require every command to have a name.
    use hyperlight_unikraft::Error;
    use std::io::ErrorKind;
    let sandbox = builder().boot_commands().unwrap();
    for name in ["", "bad\0name"] {
        assert!(matches!(sandbox.command("/mnt/bin/command").name(name)
            .args(["sleep", "0", "done"]).spawn().await, Err(Error::Wait(error))
            if error.kind() == ErrorKind::InvalidInput));
        assert!(sandbox.children().is_empty());
    }
    for _ in 0..2 {
        let child = sandbox
            .command("/mnt/bin/command")
            .args(["sleep", "60000", "done"])
            .spawn()
            .await
            .unwrap();
        assert_eq!(child.name(), None);
        child.park();
    }
    assert_eq!(sandbox.children().len(), 2);
    assert!(sandbox.children().iter().all(|info| info.name.is_none()));
    // Immediate completion must also release a name before the next spawn.
    for _ in 0..2 {
        let child = sandbox
            .command("/mnt/bin/command")
            .name("immediate")
            .args(["sleep", "0", "done"])
            .spawn()
            .await
            .unwrap();
        assert!(child.try_wait().unwrap().unwrap().success());
        assert!(sandbox.children().by_id(child.execution_id()).is_none());
        assert!(sandbox.children().by_name("immediate").is_none());
    }
}

#[tokio::test]
async fn children_capture_stable_membership_with_live_flags_and_read_only_lookups() {
    // A listing freezes membership and lookup results while lifecycle flags remain live.
    let sandbox = builder().boot_commands().unwrap();
    let mut first = sandbox
        .command("/mnt/bin/command")
        .name("worker")
        .args(["sleep", "60000", "first"])
        .spawn()
        .await
        .unwrap();
    let second = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "60000", "second"])
        .spawn()
        .await
        .unwrap();
    let first_id = first.execution_id();
    let second_id = second.execution_id();
    let children = sandbox.children();
    assert_eq!(children.len(), 2);
    assert!(!children.is_empty());
    assert!(std::ptr::eq(&children[0], children.get(0).unwrap()));
    assert!(std::ptr::eq(&children[0], &children[first_id]));
    assert!(std::ptr::eq(&children[0], &children["worker"]));
    assert_eq!(children[second_id].name, None);
    assert!(children.get(2).is_none());
    assert!(children.by_name("Worker").is_none());
    assert_eq!(
        (&children)
            .into_iter()
            .map(|info| info.execution_id)
            .collect::<Vec<_>>(),
        [first_id, second_id]
    );

    // Change live state and reuse a name without changing the captured listing's membership.
    second.park();
    assert!(children[second_id].parked());
    first.kill().await.unwrap();
    assert!(children[first_id].completed());
    assert!(children["worker"].restore().await.is_err());
    let replacement = sandbox
        .command("/mnt/bin/command")
        .name("worker")
        .args(["sleep", "60000", "replacement"])
        .spawn()
        .await
        .unwrap();
    let replacement_id = replacement.execution_id();
    assert_eq!(children.len(), 2);
    assert!(children.by_id(replacement_id).is_none());
    assert_eq!(children.by_name("worker").unwrap().execution_id, first_id);
    let fresh = sandbox.children();
    assert!(fresh.by_id(first_id).is_none());
    assert_eq!(fresh["worker"].execution_id, replacement_id);
    assert_eq!(fresh[0].execution_id, second_id);

    // Metadata remains readable after teardown, and shared flags still observe completion.
    drop(sandbox);
    assert!(children[second_id].completed());
    let entries: Vec<_> = children.into_iter().collect();
    assert_eq!(entries.len(), 2);
    assert_eq!(entries[0].args, ["sleep", "60000", "first"]);
    assert_eq!(entries[1].execution_id, second_id);
}

#[tokio::test]
async fn independent_host_futures_and_cancelled_wait() {
    // Cancelling one wait pauses its host future while another execution completes independently.
    let polled = Arc::new(Mutex::new(Vec::new()));
    let observed = polled.clone();
    let completed = Arc::new(Mutex::new(Vec::new()));
    let finished = completed.clone();
    let sandbox = builder()
        .async_host_function("gate", move |args| {
            let observed = observed.clone();
            let finished = finished.clone();
            async move {
                observed.lock().unwrap().push(args.clone());
                tokio::time::sleep(Duration::from_millis(40)).await;
                finished.lock().unwrap().push(args.clone());
                Ok(args)
            }
        })
        .boot_commands()
        .unwrap();
    let mut a = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[1]"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let b = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[2]"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    assert!(a.wait().now_or_never().is_none());
    assert_eq!(*polled.lock().unwrap(), vec!["[1]"]);
    // Let b complete while a's borrowed wait is cancelled; a must not advance alongside it.
    let out = tokio::time::timeout(Duration::from_secs(5), b.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert_eq!(out.stdout, b"[2]");
    assert!(out.status.success());
    assert!(a.try_wait().unwrap().is_none());
    assert_eq!(*completed.lock().unwrap(), vec!["[2]"]);
    // Re-polling a resumes its existing host future rather than invoking the handler again.
    let out = tokio::time::timeout(Duration::from_secs(5), a.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert_eq!(out.stdout, b"[1]");
    assert!(out.status.success());
    assert_eq!(*polled.lock().unwrap(), vec!["[1]", "[2]"]);
    assert_eq!(*completed.lock().unwrap(), vec!["[2]", "[1]"]);
}

#[tokio::test]
async fn driving_one_tree_does_not_schedule_another_trees_expired_timers() {
    // Timer readiness must remain scoped to the tree being explicitly driven.
    let sandbox = builder().boot_commands().unwrap();
    for mode in ["sleep", "sleep-tree"] {
        let mut a = sandbox
            .command("/mnt/bin/command")
            .args([mode, "20", "a"])
            .spawn()
            .await
            .unwrap();
        // Drive b for longer than a's deadline, including when a has sleeping descendants.
        let status = tokio::time::timeout(
            Duration::from_secs(5),
            sandbox
                .command("/mnt/bin/command")
                .args(["sleep", "80", "b"])
                .status(),
        )
        .await
        .unwrap()
        .unwrap();
        assert!(status.success());
        assert!(
            a.try_wait().unwrap().is_none(),
            "{mode} ran while driving b"
        );
        assert!(
            tokio::time::timeout(Duration::from_secs(5), a.wait())
                .await
                .unwrap()
                .unwrap()
                .success()
        );
    }
}

#[tokio::test]
async fn root_exit_kills_the_descendant_and_closes_taken_output() {
    // A surviving descendant must not keep a root's taken output reader from reaching EOF.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("tree")
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdout = child.stdout.take().unwrap();
    let status = tokio::time::timeout(Duration::from_secs(5), child.wait())
        .await
        .unwrap()
        .unwrap();
    assert_eq!(status.code(), Some(7));
    let mut output = Vec::new();
    tokio::time::timeout(Duration::from_secs(5), stdout.read_to_end(&mut output))
        .await
        .unwrap()
        .unwrap();
    assert!(output.is_empty());
}

#[tokio::test]
async fn parking_a_child_cancels_calls_and_restoring_retries_with_eintr() {
    // Parking cancels host work; the guest retries after EINTR only when driven again.
    use std::sync::atomic::{AtomicUsize, Ordering};
    let (sender, receiver) = futures::channel::oneshot::channel::<String>();
    let receiver = Arc::new(Mutex::new(Some(receiver)));
    let count = Arc::new(AtomicUsize::new(0));
    let called = count.clone();
    let sandbox = builder()
        .async_host_function("gate", move |_| {
            called.fetch_add(1, Ordering::SeqCst);
            let receiver = receiver.lock().unwrap().take();
            async move {
                match receiver {
                    Some(receiver) => receiver.await.map_err(|error| error.to_string()),
                    None => Ok("retried".into()),
                }
            }
        })
        .boot_commands()
        .unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[]"])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let id = child.execution_id();
    assert!(
        sandbox
            .children()
            .by_id(id)
            .unwrap()
            .restore()
            .await
            .is_err()
    );
    assert!(child.wait().now_or_never().is_none());
    assert_eq!(count.load(Ordering::SeqCst), 1);
    child.park();
    assert!(sender.is_canceled());
    assert_eq!(
        sandbox
            .children()
            .into_iter()
            .filter(|info| info.parked())
            .map(|info| info.execution_id)
            .collect::<Vec<_>>(),
        [id]
    );
    assert!(
        sandbox
            .command("/mnt/bin/command")
            .args(["sleep", "0", "other"])
            .status()
            .await
            .unwrap()
            .success()
    );
    assert_eq!(count.load(Ordering::SeqCst), 1);
    // Repeated reacquisition/parking must not deliver the interruption or start a retry.
    let child = sandbox
        .children()
        .by_id(id)
        .unwrap()
        .restore()
        .await
        .unwrap();
    child.park();
    let child = sandbox
        .children()
        .by_id(id)
        .unwrap()
        .restore()
        .await
        .unwrap();
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"interrupted\nretried");
    assert_eq!(count.load(Ordering::SeqCst), 2);
    assert!(sandbox.children().by_id(id).is_none());
}

#[tokio::test]
async fn parking_preserves_backpressured_output_and_invalidates_taken_pipes() {
    // Reacquired readers continue the byte stream, while old-generation readers stay invalid.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("large")
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let id = child.execution_id();
    let mut old_stdout = child.stdout.take().unwrap();
    for _ in 0..40 {
        assert!(child.wait().now_or_never().is_none());
    }
    let mut first = [0];
    // Free only one byte before parking to exercise a partially relieved output stall.
    old_stdout.read_exact(&mut first).await.unwrap();
    assert!(child.wait().now_or_never().is_none());
    child.park();
    assert!(old_stdout.read(&mut first).await.is_err());
    let child = sandbox
        .children()
        .by_id(id)
        .unwrap()
        .restore()
        .await
        .unwrap();
    assert!(old_stdout.read(&mut first).await.is_err());
    drop(old_stdout);
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(first, [b'x']);
    assert_eq!(output.stdout, vec![b'x'; 80 * 4096 - 1]);
    assert_eq!(output.stderr, vec![b'x'; 80 * 4096]);
}

#[tokio::test]
async fn parking_releases_a_listener_and_restores_it_on_first_drive() {
    // Reacquiring a handle must not bind its listener until the command is actually driven.
    let reservation = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
    let address = reservation.local_addr().unwrap();
    drop(reservation);
    let (sender, receiver) = futures::channel::oneshot::channel::<String>();
    let receiver = Arc::new(Mutex::new(Some(receiver)));
    let sandbox = builder()
        .network(hyperlight_unikraft::NetworkPolicy::AllowAll)
        .listen_ports(hyperlight_unikraft::ListenPorts::from_ports([
            address.port()
        ]))
        .async_host_function("gate", move |_| {
            let receiver = receiver.lock().unwrap().take();
            async move {
                match receiver {
                    Some(receiver) => receiver.await.map_err(|error| error.to_string()),
                    None => Ok(String::new()),
                }
            }
        })
        .boot_commands()
        .unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["park-listener", &address.port().to_string()])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let id = child.execution_id();
    let mut stdout = child.stdout.take().unwrap();
    read_while_running(&mut child, &mut stdout, &mut [0; 6]).await;
    assert!(child.wait().now_or_never().is_none());
    child.park();
    assert!(sender.is_canceled());
    // Hold the port ourselves: handle restoration must not try to bind it yet.
    let reservation = std::net::TcpListener::bind(address).unwrap();
    let mut child = sandbox
        .children()
        .by_id(id)
        .unwrap()
        .restore()
        .await
        .unwrap();
    drop(reservation);
    // The first driving poll can now rebuild the listener and accept a new connection.
    assert!(child.wait().now_or_never().is_none());
    let (connection, output) = tokio::time::timeout(Duration::from_secs(5), async {
        futures::join!(
            tokio::net::TcpStream::connect(address),
            child.wait_with_output()
        )
    })
    .await
    .unwrap();
    connection.unwrap();
    let output = output.unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"interrupted\nclosed\n");
}

#[test]
fn child_info_kills_parked_and_active_trees_without_a_runtime() {
    // Metadata can terminate either lifecycle state without reacquiring a driver or polling calls.
    async {
        let sandbox = builder()
            .async_host_function("gate", |_| -> std::future::Ready<Result<String, String>> {
                panic!("metadata kill must not poll host handlers");
            })
            .boot_commands()
            .unwrap();
        for parked in [false, true] {
            let mut child = sandbox
                .command("/mnt/bin/command")
                .name("worker")
                .args(["host", "[]"])
                .spawn()
                .await
                .unwrap();
            let children = sandbox.children();
            let info = &children["worker"];
            if parked {
                child.park();
            } else {
                let wait = child.wait();
                info.kill().await.unwrap();
                assert_eq!(wait.now_or_never().unwrap().unwrap().signal(), Some(9));
                assert!(!info.parked());
            }
            info.kill().await.unwrap();
            assert!(info.completed());
            assert!(sandbox.children().is_empty());
            assert!(info.restore().await.is_err());
        }
    }
    .now_or_never()
    .expect("uncontended lifecycle operations need no runtime");
}

#[tokio::test]
async fn child_info_kill_preserves_taken_pipes_and_wakes_a_pending_wait() {
    // Metadata kill must wake a separate waiter while preserving already-buffered output.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("large")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let children = sandbox.children();
    let info = &children[child.execution_id()];
    let mut stdin = child.stdin.take().unwrap();
    let mut stdout = child.stdout.take().unwrap();
    let mut stderr = child.stderr.take().unwrap();
    assert!(
        tokio::time::timeout(Duration::from_millis(50), child.wait())
            .await
            .is_err()
    );
    let mut other = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "60000", "other"])
        .spawn()
        .await
        .unwrap();
    // Give the child to a separate waiter; termination uses only the captured metadata.
    let wait = tokio::spawn(async move {
        let status = child.wait().await.unwrap();
        (status, child)
    });
    tokio::task::yield_now().await;
    info.kill().await.unwrap();
    let (status, child) = tokio::time::timeout(Duration::from_secs(5), wait)
        .await
        .unwrap()
        .unwrap();
    assert_eq!(status.signal(), Some(9));
    assert_eq!(child.try_wait().unwrap(), Some(status));
    assert!(other.try_wait().unwrap().is_none());
    assert!(stdin.write_all(b"closed").await.is_err());
    // Kill preserves bytes already buffered on the host, followed by immediate EOF.
    let mut out = Vec::new();
    let mut err = Vec::new();
    stdout.read_to_end(&mut out).await.unwrap();
    stderr.read_to_end(&mut err).await.unwrap();
    assert_eq!(out, vec![b'x'; 64 * 1024]);
    assert_eq!(err, out);
    assert!(sandbox.children().by_id(info.execution_id).is_none());
    info.kill().await.unwrap();
    other.kill().await.unwrap();
}

#[tokio::test]
async fn child_info_can_kill_while_its_host_future_is_being_polled() {
    // A host future may terminate its own tree without trying to lock its own call engine.
    use hyperlight_unikraft::command::ChildInfo;

    let target: Arc<Mutex<Option<ChildInfo>>> = Arc::new(Mutex::new(None));
    let owned = target.clone();
    let sandbox = builder()
        .async_host_function("gate", move |_| {
            let info = owned.lock().unwrap().as_ref().unwrap().clone();
            async move {
                info.kill().await.map_err(|error| error.to_string())?;
                Ok("not delivered".into())
            }
        })
        .boot_commands()
        .unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[]"])
        .spawn()
        .await
        .unwrap();
    *target.lock().unwrap() = Some(sandbox.children()[child.execution_id()].clone());
    assert!(child.wait().now_or_never().is_none());
    assert_eq!(
        child.wait().now_or_never().unwrap().unwrap().signal(),
        Some(9)
    );
    assert!(sandbox.children().is_empty());
}

#[test]
fn parked_child_can_be_restored_and_killed_without_a_runtime() {
    // Reacquisition and kill are control operations, not implicit drivers of pending host work.
    async {
        let sandbox = builder()
            .async_host_function("gate", |_| -> std::future::Ready<Result<String, String>> {
                panic!("an undriven call must never be polled");
            })
            .boot_commands()
            .unwrap();
        let child = sandbox
            .command("/mnt/bin/command")
            .args(["host", "[]"])
            .spawn()
            .await
            .unwrap();
        let id = child.park();
        let mut child = sandbox
            .children()
            .by_id(id)
            .unwrap()
            .restore()
            .await
            .unwrap();
        child.kill().await.unwrap();
        assert_eq!(
            child.wait().now_or_never().unwrap().unwrap().signal(),
            Some(9)
        );
    }
    .now_or_never()
    .expect("uncontended lifecycle operations need no runtime");
}

#[tokio::test]
async fn root_exit_cancels_descendant_host_calls_without_polling_them() {
    // Root exit cancels queued descendant work even if a waiter tries to drive the tree again.
    for collect_output in [false, true] {
        let sandbox = builder()
            .async_host_function("gate", |_| -> std::future::Ready<Result<String, String>> {
                panic!("a descendant must not be driven after root exit");
            })
            .boot_commands()
            .unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .arg("tree-host")
            .spawn()
            .await
            .unwrap();
        if collect_output {
            let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
                .await
                .unwrap()
                .unwrap();
            assert_eq!(output.status.code(), Some(7));
            assert!(output.stdout.is_empty() && output.stderr.is_empty());
        } else {
            let status = tokio::time::timeout(Duration::from_secs(5), child.wait())
                .await
                .unwrap()
                .unwrap();
            assert_eq!(status.code(), Some(7));
            assert_eq!(child.try_wait().unwrap(), Some(status));
            assert_eq!(child.wait().now_or_never().unwrap().unwrap(), status);
            child.kill().await.unwrap();
        }
    }
}

#[tokio::test]
async fn bidirectional_pipes_and_bounded_output() {
    // Concurrent draining must let transfers larger than the pipe buffers finish losslessly.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("echo")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    let input = vec![b'a'; 128 * 1024];
    let write = async {
        stdin.write_all(&input).await.unwrap();
        drop(stdin);
    };
    let (_, output) = tokio::time::timeout(Duration::from_secs(5), async {
        futures::join!(write, child.wait_with_output())
    })
    .await
    .unwrap();
    assert_eq!(output.unwrap().stdout, input);
    // The collector must also drain simultaneous large stdout and stderr streams.
    let out = tokio::time::timeout(
        Duration::from_secs(5),
        sandbox.command("/mnt/bin/command").arg("large").output(),
    )
    .await
    .unwrap()
    .unwrap();
    assert_eq!(out.stdout, vec![b'x'; 80 * 4096]);
    assert_eq!(out.stderr, out.stdout);
}

#[tokio::test]
async fn missing_executable_is_an_error_not_an_exit_code() {
    // Invalid launches report errors without leaving the sandbox unable to launch valid commands.
    let sandbox = builder().boot_commands().unwrap();
    assert!(sandbox.command("/missing").spawn().await.is_err());
    assert!(sandbox.command("/dev/null").spawn().await.is_err());
    assert!(sandbox.command("relative").spawn().await.is_err());
    assert!(
        sandbox
            .command("/mnt/bin/command")
            .current_dir("/missing")
            .spawn()
            .await
            .is_err()
    );
    assert!(
        sandbox
            .command("/mnt/bin/command")
            .current_dir("")
            .spawn()
            .await
            .is_err()
    );
    assert!(
        sandbox
            .command("/mnt/bin/command")
            .arg("bad\0argument")
            .spawn()
            .await
            .is_err()
    );
    assert!(
        sandbox
            .command("/mnt/bin/command")
            .env("BAD=KEY", "value")
            .spawn()
            .await
            .is_err()
    );
    // Failed launches must not poison later control requests.
    let output = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "0", "after failed launches"])
        .output()
        .await
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"after failed launches\n");
}

#[tokio::test]
async fn command_io_short_reads_preserve_unrequested_input() {
    // The ioctl must honor zero-length and short reads without discarding buffered bytes.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("command-io-short-read")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    child
        .stdin
        .as_mut()
        .unwrap()
        .write_all(b"abcdef")
        .await
        .unwrap();
    let output = tokio::time::timeout(Duration::from_secs(5), child.wait_with_output())
        .await
        .unwrap()
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"abcdef");
}

#[tokio::test]
async fn launcher_stdio_cannot_be_opened_again_through_the_ioctl() {
    // A second independent file must not be able to close a still-live stream.
    let sandbox = builder().boot_commands().unwrap();
    let output = sandbox
        .command("/mnt/bin/command")
        .arg("stdio-duplicate-open")
        .stdin(Stdio::piped())
        .output()
        .await
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"kept");
    assert_eq!(output.stderr, b"kept");
}

#[tokio::test]
async fn redirected_command_listeners_have_execution_scoped_addresses() {
    // The same guest port must resolve to independently connectable command listeners.
    const PORT: u16 = 12345;
    let sandbox = builder()
        .listen_ports(hyperlight_unikraft::ListenPorts::from_ports([PORT]))
        .redirect_listeners(std::net::Ipv4Addr::LOCALHOST)
        .host_function("gate", |_| Ok(String::new()))
        .boot_commands()
        .unwrap();
    let mut listeners = Vec::new();
    for _ in 0..2 {
        let mut child = sandbox
            .command("/mnt/bin/command")
            .args(["park-listener", &PORT.to_string()])
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        let mut stdout = child.stdout.take().unwrap();
        read_while_running(&mut child, &mut stdout, &mut [0; 6]).await;
        let address = child.listen_addr(PORT).unwrap();
        assert!(address.ip().is_loopback());
        assert_eq!(child.listen_addr(PORT + 1), None);
        child.stdout = Some(stdout);
        listeners.push((child, address));
    }
    assert_ne!(listeners[0].1, listeners[1].1);
    for (mut child, address) in listeners {
        let (connection, status) = tokio::time::timeout(Duration::from_secs(5), async {
            futures::join!(tokio::net::TcpStream::connect(address), child.wait())
        })
        .await
        .unwrap();
        connection.unwrap();
        assert!(status.unwrap().success());
        assert_eq!(child.listen_addr(PORT), None);
    }
}

#[tokio::test]
async fn failed_spawn_does_not_leave_an_unowned_driving_handle() {
    // Cancel inside CommandSpawn, after registration but before a child can be returned.
    use tracing_subscriber::{Layer, layer::Context, prelude::*};

    struct CancelEntry(Box<dyn Fn() + Send + Sync>);
    impl<S: tracing::Subscriber> Layer<S> for CancelEntry {
        fn on_new_span(
            &self,
            attrs: &tracing::span::Attributes<'_>,
            _: &tracing::Id,
            _: Context<'_, S>,
        ) {
            if attrs.metadata().name() == "write_guest_function_call" {
                (self.0)();
            }
        }
    }
    let handle = Arc::new(Mutex::new(None));
    let interrupt = handle.clone();
    let sandbox = builder()
        .on_interrupt_handle(move |value| *interrupt.lock().unwrap() = Some(value))
        .boot_commands()
        .unwrap();
    let result = tracing::subscriber::with_default(
        tracing_subscriber::registry().with(CancelEntry(Box::new(move || {
            handle.lock().unwrap().as_ref().unwrap().kill();
        }))),
        || {
            sandbox
                .command("/mnt/bin/command")
                .args(["sleep", "60000", "cancelled"])
                .spawn()
                .now_or_never()
                .unwrap()
        },
    );
    assert!(matches!(
        result,
        Err(hyperlight_unikraft::Error::Hyperlight(
            hyperlight_host::HyperlightError::ExecutionCanceledByHost()
        ))
    ));
    assert!(sandbox.children().iter().all(|entry| entry.parked()));
}

#[tokio::test]
async fn completed_contexts_do_not_exhaust_the_live_execution_limit() {
    // Retaining completed handles must not consume live-execution slots.
    let sandbox = builder().boot_commands().unwrap();
    tokio::time::timeout(Duration::from_secs(30), async {
        let mut completed = Vec::new();
        for _ in 0..1030 {
            let mut child = sandbox
                .command("/mnt/bin/command")
                .args(["sleep", "0", ""])
                .spawn()
                .await
                .unwrap();
            assert!(child.wait().await.unwrap().success());
            completed.push(child);
        }
        assert!(
            completed
                .iter()
                .all(|child| child.try_wait().unwrap().unwrap().success())
        );
    })
    .await
    .unwrap();
}

#[tokio::test]
async fn command_only_boot_ignores_entry_and_survives_empty_intervals() {
    // The command service boots without an app entry and remains usable with no live commands.
    let sandbox = builder().entry("/missing/entry").boot_commands().unwrap();
    assert!(sandbox.children().is_empty());
    assert!(sandbox.command("/missing").spawn().await.is_err());
    for _ in 0..3 {
        let output = sandbox
            .command("/mnt/bin/command")
            .args(["sleep", "0", "command-only"])
            .output()
            .await
            .unwrap();
        assert!(output.status.success());
        assert_eq!(output.stdout, b"command-only\n");
        assert!(sandbox.children().is_empty());

        let mut child = sandbox
            .command("/mnt/bin/command")
            .args(["sleep", "60000", ""])
            .spawn()
            .await
            .unwrap();
        child.kill().await.unwrap();
        assert_eq!(child.wait().await.unwrap().signal(), Some(9));
        assert!(sandbox.children().is_empty());
    }
}

#[tokio::test]
async fn python_rootfs_supports_separate_legacy_and_command_boots() {
    // The same runtime image must support both the interpreter API and direct executable launch.
    let mut sandbox = SandboxBuilder::from_initrd(common::require_rootfs("python"))
        .scratch_mb(256)
        .echo_output(false)
        .boot()
        .unwrap();
    sandbox.run("print('legacy still works')").await.unwrap();
    assert!(sandbox.take_output().text.contains("legacy still works"));
    drop(sandbox);
    let sandbox = SandboxBuilder::from_initrd(common::require_rootfs("python"))
        .scratch_mb(256)
        .echo_output(false)
        .boot_commands()
        .unwrap();
    let output = sandbox
        .command("/usr/local/bin/python3")
        .args(["-u", "-c", "print('kernel command')"])
        .output()
        .await
        .unwrap();
    assert!(output.status.success());
    assert_eq!(output.stdout, b"kernel command\n");
}

#[tokio::test]
async fn compiled_runtime_images_launch_independent_commands() {
    // Exercise concurrent command launch with real compiled runtimes, not only the C fixture.
    for (runtime, program, greeting) in [
        ("rust", "hello", "Hello from Rust"),
        ("go", "hello", "Hello from Go"),
        ("dotnet-aot", "Hello", "Hello from .NET AOT"),
    ] {
        common::require_bin(runtime, program);
        let sandbox = SandboxBuilder::from_initrd(common::require_rootfs(runtime))
            .mounts(vec![Mount::ro(common::require_bins(runtime), "/mnt/bin")])
            .scratch_mb(256)
            .echo_output(false)
            .boot_commands()
            .unwrap();
        let path = format!("/mnt/bin/{program}");
        let a = sandbox
            .command(&path)
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        let b = sandbox
            .command(&path)
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        let (a, b) = tokio::time::timeout(Duration::from_secs(10), async {
            futures::try_join!(a.wait_with_output(), b.wait_with_output())
        })
        .await
        .unwrap()
        .unwrap();
        for output in [a, b] {
            assert!(output.status.success(), "{runtime}: {:?}", output.status);
            assert!(
                String::from_utf8_lossy(&output.stdout).contains(greeting),
                "{runtime}: {:?}",
                output.stdout
            );
        }
    }
}

#[tokio::test]
async fn killing_one_root_preserves_other_commands_and_cancelled_waits() {
    // Cancelling a borrowed wait must leave a killable child and a reusable sandbox.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "60000", "late"])
        .spawn()
        .await
        .unwrap();
    assert!(child.wait().now_or_never().is_none());
    child.kill().await.unwrap();
    assert_eq!(child.try_wait().unwrap().unwrap().signal(), Some(9));
    let next = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "1", "alive"])
        .output()
        .await
        .unwrap();
    assert_eq!(next.stdout, b"alive\n");
    assert!(next.status.success());
}

#[tokio::test]
async fn killing_a_root_interrupts_and_drops_its_pending_host_call() {
    // Kill must drop an already-polled future, rather than merely stop polling it.
    use std::sync::atomic::{AtomicBool, Ordering};
    struct Dropped(Arc<AtomicBool>);
    impl Drop for Dropped {
        fn drop(&mut self) {
            self.0.store(true, Ordering::SeqCst);
        }
    }
    let dropped = Arc::new(AtomicBool::new(false));
    let observed = dropped.clone();
    let sandbox = builder()
        .async_host_function("gate", move |_| {
            let observed = observed.clone();
            async move {
                let _guard = Dropped(observed);
                std::future::pending::<()>().await;
                Ok("[]".into())
            }
        })
        .boot_commands()
        .unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .args(["host", "[]"])
        .spawn()
        .await
        .unwrap();
    assert!(child.wait().now_or_never().is_none());
    assert!(!dropped.load(Ordering::SeqCst));
    child.kill().await.unwrap();
    assert_eq!(child.try_wait().unwrap().unwrap().signal(), Some(9));
    assert!(dropped.load(Ordering::SeqCst));
}

#[tokio::test(flavor = "multi_thread", worker_threads = 2)]
async fn root_exit_and_kill_end_reparented_descendants_and_drop_their_host_calls() {
    // Reparenting must not let descendants or their host futures escape root-scoped cleanup.
    use std::sync::atomic::{AtomicBool, Ordering};
    struct Dropped(Arc<AtomicBool>);
    impl Drop for Dropped {
        fn drop(&mut self) {
            self.0.store(true, Ordering::SeqCst);
        }
    }

    for root_mode in ["live", "exit"] {
        let (release_root, root_ready) = futures::channel::oneshot::channel::<()>();
        let root_ready = Arc::new(Mutex::new(Some(root_ready)));
        let started = Arc::new(AtomicBool::new(false));
        let dropped = Arc::new(AtomicBool::new(false));
        let observed_start = started.clone();
        let observed_drop = dropped.clone();
        let sandbox = builder()
            .async_host_function("root-gate", move |_| {
                let ready = root_ready.lock().unwrap().take().unwrap();
                async move {
                    ready.await.map_err(|error| error.to_string())?;
                    Ok(String::new())
                }
            })
            .async_host_function("gate", move |_| {
                let started = observed_start.clone();
                let dropped = observed_drop.clone();
                async move {
                    let _guard = Dropped(dropped);
                    started.store(true, Ordering::SeqCst);
                    std::future::pending::<()>().await;
                    Ok("[]".into())
                }
            })
            .boot_commands()
            .unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .args(["kill-tree", root_mode])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        let mut stdin = child.stdin.take().unwrap();
        let mut stdout = child.stdout.take().unwrap();
        tokio::time::timeout(Duration::from_secs(5), async {
            // Ensure a descendant's host future is live before either root-termination path.
            while !started.load(Ordering::SeqCst) {
                assert!(child.wait().now_or_never().is_none());
                tokio::task::yield_now().await;
            }
            if root_mode == "exit" {
                release_root.send(()).unwrap();
                assert_eq!(child.wait().await.unwrap().code(), Some(7));
            } else {
                assert!(child.try_wait().unwrap().is_none());
                child.kill().await.unwrap();
            }
            let status = child.wait().now_or_never().unwrap().unwrap();
            let mut output = Vec::new();
            stdout
                .read_to_end(&mut output)
                .now_or_never()
                .unwrap()
                .unwrap();
            assert!(b"before kill\n".starts_with(&output));
            if root_mode == "exit" {
                assert_eq!(status.code(), Some(7));
                assert_eq!(output, b"before kill\n");
            } else {
                assert_eq!(status.signal(), Some(9));
            }
            assert!(dropped.load(Ordering::SeqCst));
            assert!(stdin.write_all(b"closed").await.is_err());
            // Cleanup is idempotent and must leave the shared command service usable.
            child.kill().await.unwrap();
            let next = sandbox
                .command("/mnt/bin/command")
                .args(["sleep", "0", "still alive"])
                .output()
                .await
                .unwrap();
            assert_eq!(next.stdout, b"still alive\n");
        })
        .await
        .unwrap();
    }
}

#[tokio::test]
async fn synchronous_kill_preserves_only_host_buffered_output_in_one_entry() {
    // Kill uses one guest entry, discards unforwarded output, and is idempotent afterward.
    use std::sync::atomic::{AtomicUsize, Ordering};
    use tracing_subscriber::{Layer, layer::Context, prelude::*};

    struct Entries(Arc<AtomicUsize>);
    impl<S: tracing::Subscriber> Layer<S> for Entries {
        fn on_event(&self, event: &tracing::Event<'_>, _: Context<'_, S>) {
            let metadata = event.metadata();
            if metadata.target() == "hyperlight_unikraft"
                && metadata.fields().field("yielded").is_some()
                && metadata.fields().field("name").is_some()
            {
                self.0.fetch_add(1, Ordering::SeqCst);
            }
        }
    }

    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("large")
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    // Fill both bounded output pipes without readers before counting termination entries.
    assert!(
        tokio::time::timeout(Duration::from_millis(50), child.wait())
            .await
            .is_err()
    );
    assert!(child.try_wait().unwrap().is_none());
    let mut stdout = child.stdout.take().unwrap();
    let mut stderr = child.stderr.take().unwrap();
    let mut out = Vec::new();
    let mut err = Vec::new();
    let entries = Arc::new(AtomicUsize::new(0));
    let subscriber = tracing_subscriber::registry().with(Entries(entries.clone()));
    tracing::subscriber::with_default(subscriber, || {
        // Collection and repeated kill must need no guest entries beyond the first kill.
        child.kill().now_or_never().unwrap().unwrap();
        assert_eq!(entries.load(Ordering::SeqCst), 1);
        let status = child.wait().now_or_never().unwrap().unwrap();
        assert_eq!(status.signal(), Some(9));
        stdout
            .read_to_end(&mut out)
            .now_or_never()
            .unwrap()
            .unwrap();
        stderr
            .read_to_end(&mut err)
            .now_or_never()
            .unwrap()
            .unwrap();
        child.kill().now_or_never().unwrap().unwrap();
        assert_eq!(entries.load(Ordering::SeqCst), 1);
    });
    for output in [out, err] {
        assert_eq!(output.len(), 64 * 1024);
        assert!(output.iter().all(|byte| *byte == b'x'));
    }
}

#[test]
fn kill_without_a_runtime_does_not_poll_queued_host_functions() {
    // An uncontended kill must cancel queued work synchronously, with no executor or handler poll.
    async {
        let sandbox = builder()
            .async_host_function("gate", |_| -> std::future::Ready<Result<String, String>> {
                panic!("kill must cancel, not poll, the host function");
            })
            .boot_commands()
            .unwrap();
        let mut child = sandbox
            .command("/mnt/bin/command")
            .args(["host", "[]"])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        let mut stdin = child.stdin.take().unwrap();
        let mut stdout = child.stdout.take().unwrap();
        child.kill().await.unwrap();
        let status = child.wait().now_or_never().unwrap().unwrap();
        assert_eq!(status.signal(), Some(9));
        assert!(stdin.write_all(b"closed").now_or_never().unwrap().is_err());
        let mut output = Vec::new();
        stdout
            .read_to_end(&mut output)
            .now_or_never()
            .unwrap()
            .unwrap();
        assert!(output.is_empty());
    }
    .now_or_never()
    .expect("uncontended lifecycle operations need no runtime");
}

#[tokio::test]
async fn kill_closes_only_its_trees_inherited_socket() {
    // Killing one tree closes its inherited connection without disturbing another tree's socket.
    tokio::time::timeout(Duration::from_secs(10), async {
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let port = listener.local_addr().unwrap().port().to_string();
        let sandbox = builder()
            .network(hyperlight_unikraft::NetworkPolicy::AllowAll)
            .boot_commands()
            .unwrap();
        let mut a = sandbox
            .command("/mnt/bin/command")
            .args(["net-tree", &port])
            .spawn()
            .await
            .unwrap();
        let peer_a = match futures::future::select(Box::pin(a.wait()), Box::pin(listener.accept()))
            .await
        {
            futures::future::Either::Right((peer, _)) => peer.unwrap().0,
            futures::future::Either::Left((status, _)) => panic!("root exited early: {status:?}"),
        };
        let mut b = sandbox
            .command("/mnt/bin/command")
            .args(["net-tree", &port])
            .stdout(Stdio::piped())
            .spawn()
            .await
            .unwrap();
        let peer_b = match futures::future::select(Box::pin(b.wait()), Box::pin(listener.accept()))
            .await
        {
            futures::future::Either::Right((peer, _)) => peer.unwrap().0,
            futures::future::Either::Left((status, _)) => panic!("root exited early: {status:?}"),
        };

        // Observe EOF only on a's connection after killing its entire process tree.
        assert!(a.wait().now_or_never().is_none());
        a.kill().await.unwrap();
        assert_eq!(a.wait().now_or_never().unwrap().unwrap().signal(), Some(9));
        loop {
            peer_a.readable().await.unwrap();
            match peer_a.try_read(&mut [0]) {
                Ok(count) => {
                    assert_eq!(count, 0);
                    break;
                }
                Err(error) if error.kind() == std::io::ErrorKind::WouldBlock => {}
                Err(error) => panic!("{error}"),
            }
        }
        // The untouched tree must still exchange data through its inherited socket.
        peer_b.writable().await.unwrap();
        assert_eq!(peer_b.try_write(b"b").unwrap(), 1);
        let output = b.wait_with_output().await.unwrap();
        assert_eq!(output.stdout, b"socket-descendant\n");
        assert_eq!(output.status.code(), Some(9));
        peer_b.readable().await.unwrap();
        let mut reply = [0];
        assert_eq!(peer_b.try_read(&mut reply).unwrap(), 1);
        assert_eq!(&reply, b"b");
    })
    .await
    .unwrap();
}

#[tokio::test(flavor = "multi_thread", worker_threads = 2)]
async fn independent_wait_and_pipe_tasks_do_not_overwrite_wakers() {
    // Separate wait/stdout/stderr tasks must each retain a working wake registration.
    let sandbox = builder().boot_commands().unwrap();
    let mut child = sandbox
        .command("/mnt/bin/command")
        .arg("large")
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut stdout = child.stdout.take().unwrap();
    let mut stderr = child.stderr.take().unwrap();
    let out = tokio::spawn(async move {
        let mut bytes = Vec::new();
        stdout.read_to_end(&mut bytes).await.unwrap();
        bytes
    });
    let err = tokio::spawn(async move {
        let mut bytes = Vec::new();
        stderr.read_to_end(&mut bytes).await.unwrap();
        bytes
    });
    let status = tokio::spawn(async move {
        let status = child.wait().await.unwrap();
        // Keep the child alive until the independent readers have drained their handles.
        (status, child)
    });
    let (out, err, status) = tokio::time::timeout(Duration::from_secs(5), async {
        futures::join!(out, err, status)
    })
    .await
    .unwrap();
    assert_eq!(out.unwrap(), vec![b'x'; 80 * 4096]);
    assert_eq!(err.unwrap(), vec![b'x'; 80 * 4096]);
    assert!(status.unwrap().0.success());
}

#[tokio::test]
async fn reparented_grandchildren_keep_their_trees_sockets() {
    // Orphaned descendants must keep their original tree's socket routing while it remains alive.
    use std::io::{Read, Write};
    use std::net::TcpListener;

    let listener = TcpListener::bind("127.0.0.1:0").unwrap();
    let port = listener.local_addr().unwrap().port().to_string();
    listener.set_nonblocking(true).unwrap();
    let server = std::thread::spawn(move || {
        let deadline = std::time::Instant::now() + Duration::from_secs(5);
        let mut sockets = Vec::new();
        while sockets.len() < 2 {
            match listener.accept() {
                Ok((socket, _)) => sockets.push(socket),
                Err(error) if error.kind() == std::io::ErrorKind::WouldBlock => {
                    assert!(
                        std::time::Instant::now() < deadline,
                        "guest did not connect"
                    );
                    std::thread::sleep(Duration::from_millis(1));
                }
                Err(error) => panic!("{error}"),
            }
        }
        // Distinct payloads expose accidental cross-tree socket routing.
        for (i, socket) in sockets.iter_mut().enumerate() {
            // Windows accepts inherit the listener's nonblocking mode.
            socket.set_nonblocking(false).unwrap();
            socket
                .set_read_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            socket.write_all(&[b'a' + i as u8]).unwrap();
        }
        for (i, socket) in sockets.iter_mut().enumerate() {
            let mut reply = [0];
            socket.read_exact(&mut reply).unwrap();
            assert_eq!(reply, [b'a' + i as u8]);
        }
    });
    let sandbox = builder()
        .network(hyperlight_unikraft::NetworkPolicy::AllowAll)
        .boot_commands()
        .unwrap();
    let mut a = sandbox
        .command("/mnt/bin/command")
        .args(["net-tree", &port])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let mut b = sandbox
        .command("/mnt/bin/command")
        .args(["net-tree", &port])
        .stdout(Stdio::piped())
        .spawn()
        .await
        .unwrap();
    let result = tokio::time::timeout(Duration::from_secs(5), async {
        let mut out_a = a.stdout.take().unwrap();
        let mut out_b = b.stdout.take().unwrap();
        let mut bytes_a = Vec::new();
        let mut bytes_b = Vec::new();
        let (a, b, _, _) = futures::try_join!(
            a.wait(),
            b.wait(),
            async {
                out_a
                    .read_to_end(&mut bytes_a)
                    .await
                    .map_err(hyperlight_unikraft::Error::Wait)
            },
            async {
                out_b
                    .read_to_end(&mut bytes_b)
                    .await
                    .map_err(hyperlight_unikraft::Error::Wait)
            },
        )
        .unwrap();
        assert_eq!(a.code(), Some(9));
        assert_eq!(b.code(), Some(9));
        assert_eq!(bytes_a, b"socket-descendant\n");
        assert_eq!(bytes_b, bytes_a);
    })
    .await;
    server.join().unwrap();
    result.unwrap();
}
