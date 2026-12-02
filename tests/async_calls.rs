// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

use std::sync::{Arc, Mutex};
use std::time::Duration;

use hyperlight_unikraft::{Error, NetworkPolicy, SandboxBuilder};

mod common;
use common::RAW_HOST_CALL;

fn python() -> SandboxBuilder {
    SandboxBuilder::from_initrd(common::require_rootfs("python"))
        .scratch_mb(256)
        .echo_output(false)
}

#[tokio::test]
async fn fatal_signal_cancels_an_unfinished_host_call() {
    use std::sync::atomic::{AtomicBool, Ordering};

    let started = Arc::new(AtomicBool::new(false));
    let (send, receive) = futures::channel::oneshot::channel::<String>();
    let receive = Mutex::new(Some(receive));
    let pending_started = started.clone();
    let mut sandbox = python()
        .host_function("started", move |_| {
            Ok(started.load(Ordering::SeqCst).to_string())
        })
        .async_host_function("wait", move |_| {
            let receive = receive.lock().unwrap().take().unwrap();
            let started = pending_started.clone();
            async move {
                started.store(true, Ordering::SeqCst);
                receive.await.map_err(|error| error.to_string())
            }
        })
        .boot()
        .unwrap();
    let child_code = serde_json::to_string(&format!("{RAW_HOST_CALL}\nraw_call('wait')")).unwrap();
    let script = format!(
        r#"{RAW_HOST_CALL}
import signal, subprocess, sys, time
child = subprocess.Popen([sys.executable, "-c", {child_code}])
while raw_call("started") != b"true":
    time.sleep(0.001)
child.kill()
assert child.wait() == -signal.SIGKILL
time.sleep(0.001)
"#
    );
    tokio::time::timeout(Duration::from_secs(5), sandbox.run(script))
        .await
        .unwrap()
        .unwrap_or_else(|error| panic!("{error}: {}", sandbox.drain_output()));
    assert!(send.is_canceled());
}

#[tokio::test]
async fn process_exit_batches_cancellation_across_queue_capacity() {
    let senders = Arc::new(Mutex::new(Vec::new()));
    let pending = senders.clone();
    let started = senders.clone();
    let mut sandbox = python()
        .profile(true)
        .host_function("started", move |_| {
            Ok(started.lock().unwrap().len().to_string())
        })
        .async_host_function("wait", move |_| {
            let (send, receive) = futures::channel::oneshot::channel::<()>();
            pending.lock().unwrap().push(send);
            async move {
                receive.await.map_err(|error| error.to_string())?;
                Ok("null".into())
            }
        })
        .boot()
        .unwrap();
    let child = serde_json::to_string(&format!(
        "{RAW_HOST_CALL}\n\
         threads = [threading.Thread(target=lambda: raw_call('wait')) for _ in range(70)]\n\
         for t in threads: t.start()\n\
         for t in threads: t.join()\n"
    ))
    .unwrap();
    sandbox.profile().reset();
    tokio::time::timeout(
        Duration::from_secs(10),
        sandbox.run(format!(
            r#"{RAW_HOST_CALL}
import signal, subprocess, sys, time
child = subprocess.Popen([sys.executable, "-c", {child}])
while raw_call("started") != b"70":
    time.sleep(0.001)
child.kill()
assert child.wait() == -signal.SIGKILL
time.sleep(0.001)
"#
        )),
    )
    .await
    .unwrap()
    .unwrap();
    let senders = senders.lock().unwrap();
    assert_eq!(senders.len(), 70);
    assert!(senders.iter().all(|send| send.is_canceled()));
    let report = sandbox.profile().report();
    assert!(!report.contains("host CancelAsyncHostCall "), "{report}");
    assert!(report.contains("host AsyncHostCallBatch "), "{report}");
    assert!(report.contains("halt submissions "), "{report}");
}

#[tokio::test]
async fn terminal_queries_preserve_guest_results() {
    let mut sandbox = python().profile(true).boot().unwrap();
    sandbox.profile().reset();
    tokio::time::timeout(
        Duration::from_secs(5),
        sandbox.run(
            r#"
import errno, os, termios, threading
errors = []
def terminal(fd):
    try:
        assert not os.isatty(fd)
        try:
            termios.tcgetattr(fd)
            raise AssertionError("expected ENOTTY")
        except termios.error as e:
            assert e.args[0] == errno.ENOTTY, e
    except BaseException as e:
        errors.append(str(e))
threads = [threading.Thread(target=terminal, args=(fd,)) for fd in (0, 1, 2)]
for thread in threads: thread.start()
for thread in threads: thread.join()
assert not errors, errors
"#,
        ),
    )
    .await
    .unwrap()
    .unwrap_or_else(|error| panic!("{error}: {}", sandbox.drain_output()));
    let report = sandbox.profile().report();
    assert!(report.contains("batch ConsoleIsTerminal "), "{report}");
    assert!(!report.contains("host ConsoleIsTerminal "), "{report}");
}

// Override the kernel to exercise the host entropy driver on x86 as well.
#[cfg_attr(
    not(target_arch = "aarch64"),
    ignore = "requires HLUK_TEST_HOST_ENTROPY_KERNEL with CONFIG_HYPERLIGHT_RANDOM=y"
)]
#[tokio::test]
async fn runtime_host_entropy_uses_batched_completions() {
    let builder = python().profile(true);
    let builder = match std::env::var_os("HLUK_TEST_HOST_ENTROPY_KERNEL") {
        Some(kernel) => builder.kernel(kernel),
        None => builder,
    };
    let mut sandbox = builder.boot().unwrap();
    sandbox.profile().reset();
    sandbox
        .run(
            r#"
with open("/dev/hwrng", "rb", buffering=0) as entropy:
    first = entropy.read(768)
    second = entropy.read(768)
assert len(first) == len(second) == 768
assert first != second
"#,
        )
        .await
        .unwrap_or_else(|error| panic!("{error}: {}", sandbox.drain_output()));
    let report = sandbox.profile().report();
    assert!(report.contains("batch GetRandomBytes "), "{report}");
    assert!(!report.contains("host GetRandomBytes "), "{report}");
}

#[tokio::test]
async fn concurrent_waitpid_waiters_receive_their_own_notifications() {
    let mut sandbox = python().boot().unwrap();
    let script = r#"
import subprocess, sys, threading
children = [
    subprocess.Popen([sys.executable, "-c", "import sys; sys.stdin.buffer.read(1)"],
                     stdin=subprocess.PIPE)
    for _ in range(2)
]
started = [threading.Event(), threading.Event()]
done = [threading.Event(), threading.Event()]
results = [None, None]
def wait_child(index):
    started[index].set()
    results[index] = children[index].wait()
    done[index].set()
threads = [threading.Thread(target=wait_child, args=(i,)) for i in range(2)]
for thread in threads:
    thread.start()
for event in started:
    assert event.wait(1)
for index in [1, 0]:
    children[index].stdin.write(b"x")
    children[index].stdin.close()
    assert done[index].wait(2), index
    assert results[index] == 0, results
for thread in threads:
    thread.join()
"#;
    tokio::time::timeout(Duration::from_secs(8), sandbox.run(script))
        .await
        .unwrap()
        .unwrap_or_else(|error| panic!("{error}: {}", sandbox.drain_output()));
}

#[tokio::test]
async fn async_and_sync_values_and_errors_share_completions() {
    let mut sandbox = python()
        .host_function("sync", |_| Ok("42".into()))
        .async_host_function("later", |args| async move {
            tokio::time::sleep(Duration::from_millis(10)).await;
            Ok(args)
        })
        .async_host_function("fail", |_| async { Err("async failure".into()) })
        .boot()
        .unwrap();
    sandbox
        .run("import hyperlight; assert hyperlight.call('sync') == 42")
        .await
        .unwrap();
    tokio::time::timeout(
        Duration::from_secs(5),
        sandbox.run(
            r#"
import hyperlight
assert hyperlight.call("later", 7, "value") == [7, "value"]
try:
    hyperlight.call("fail")
    raise AssertionError("expected a host error")
except hyperlight.HostError as e:
    assert "async failure" in str(e)
def echo(value):
    return hyperlight.call("later", value)[0]
"#,
        ),
    )
    .await
    .unwrap()
    .unwrap();
    assert_eq!(
        sandbox.call("echo", r#""hello""#).await.unwrap(),
        r#""hello""#
    );
}

#[tokio::test]
async fn blocklist_connect_and_sendto_share_completions_with_embedder_calls() {
    let mut sandbox = python()
        .network(NetworkPolicy::BlockList(
            hyperlight_unikraft::BlockList::from_hosts(&["localhost"]).unwrap(),
        ))
        .profile(true)
        .async_host_function("pause", |_| async {
            tokio::time::sleep(Duration::from_millis(20)).await;
            Ok("7".into())
        })
        .boot()
        .unwrap();
    let script = r#"
import socket, threading, hyperlight, errno
errors = []
def datagram():
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            try:
                assert s.sendto(b"probe", ("192.0.2.1", 9)) == 5
            except OSError as e:
                assert e.errno in (errno.ENETUNREACH, errno.EHOSTUNREACH, errno.ECONNREFUSED), e
    except BaseException as e:
        errors.append(e)
t = threading.Thread(target=datagram)
t.start()
assert hyperlight.call("pause") == 7
with socket.socket() as s:
    s.settimeout(0.05)
    try:
        s.connect(("192.0.2.1", 9))
    except OSError as e:
        assert e.errno not in (errno.EACCES, errno.EIO, errno.EOPNOTSUPP), e
t.join()
assert not errors, errors
"#;
    tokio::time::timeout(Duration::from_secs(5), sandbox.run(script))
        .await
        .unwrap()
        .unwrap();
    let report = sandbox.profile().report();
    for label in [
        "batch net_connect_async ",
        "batch net_sendto_async ",
        "batch net_wait_async ",
        "entry step_async ",
    ] {
        assert!(report.contains(label), "{report}");
    }
    sandbox.snapshot().unwrap();
    tokio::time::timeout(Duration::from_secs(1), sandbox.step())
        .await
        .unwrap()
        .unwrap();
    sandbox.snapshot().unwrap();
    // A subsequent call can perform another deferred policy check.
    sandbox.run("import socket\ns = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\ns.connect(('192.0.2.1', 9))\ns.close()").await.unwrap();
}

#[test]
fn synchronous_setup_and_restore_queue_network_waits_for_async_driving() {
    use hyperlight_unikraft::Yield;
    use std::io::{Read, Write};

    let reservation = std::net::TcpListener::bind(("127.0.0.1", 0)).unwrap();
    let port = reservation.local_addr().unwrap().port();
    drop(reservation);
    let mut sandbox = python()
        .network(NetworkPolicy::AllowAll)
        .listen_ports(hyperlight_unikraft::ListenPorts::from_ports([port]))
        .boot()
        .unwrap();
    let setup_runtime = tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .unwrap();
    setup_runtime
        .block_on(sandbox.run(format!(
            "import socket\ns = socket.socket(); s.bind(('127.0.0.1', {port})); s.listen(1)\n\
         print(s.getsockname()[1], flush=True)"
        )))
        .unwrap();
    drop(setup_runtime);
    sandbox
        .submit(
            "c, _ = s.accept()\nassert c.recv(4) == b'ping'\nc.sendall(b'pong')\n\
         c.close(); s.close()",
        )
        .unwrap();
    assert_eq!(sandbox.drain_output().trim().parse::<u16>().unwrap(), port);
    sandbox.snapshot().unwrap();
    let snapshot = sandbox.snapshot().unwrap();
    drop(sandbox);
    let mut sandbox = SandboxBuilder::from_snapshot(snapshot)
        .network(NetworkPolicy::AllowAll)
        .listen_ports(hyperlight_unikraft::ListenPorts::from_ports([port]))
        .echo_output(false)
        .boot()
        .unwrap();
    sandbox.snapshot().unwrap();
    let mut peer = std::net::TcpStream::connect(("127.0.0.1", port)).unwrap();
    peer.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
    peer.write_all(b"ping").unwrap();
    let runtime = tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .unwrap();
    runtime.block_on(async {
        tokio::time::timeout(Duration::from_secs(5), async {
            loop {
                match sandbox.step().await.unwrap() {
                    Yield::CallDone => break,
                    Yield::Blocked { .. } => {}
                    other => panic!("unexpected yield: {other:?}"),
                }
            }
        })
        .await
        .unwrap();
    });
    let mut reply = [0; 4];
    peer.read_exact(&mut reply).unwrap();
    assert_eq!(&reply, b"pong");
}

#[tokio::test]
async fn dropping_drive_future_poisons_and_drops_work() {
    let (send, recv) = futures::channel::oneshot::channel::<String>();
    let recv = Arc::new(Mutex::new(Some(recv)));
    let mut sandbox = python()
        .async_host_function("wait", move |_| {
            let recv = recv.lock().unwrap().take().expect("invoked only once");
            async move { recv.await.map_err(|e| e.to_string()) }
        })
        .boot()
        .unwrap();
    let snapshot = sandbox.snapshot().unwrap();
    // An unpolled future has not started driving and must not poison.
    drop(sandbox.run("print('never submitted')"));
    sandbox.snapshot().unwrap();
    sandbox
        .submit("import hyperlight; assert hyperlight.call('wait') == 7")
        .unwrap();
    sandbox.snapshot().unwrap();
    assert!(
        tokio::time::timeout(Duration::from_millis(30), sandbox.step(),)
            .await
            .is_err()
    );
    assert!(send.is_canceled());
    fn poisoned<T>(result: Result<T, Error>) {
        match result {
            Err(error) => assert!(
                matches!(
                    error,
                    Error::Hyperlight(
                        hyperlight_unikraft::hyperlight_host::HyperlightError::PoisonedSandbox
                    )
                ),
                "{error:?}"
            ),
            Ok(_) => panic!("poisoned sandbox accepted an operation"),
        }
    }
    poisoned(sandbox.snapshot());
    poisoned(sandbox.snapshot_with_scratch_mb(512));
    poisoned(sandbox.step().await);
    poisoned(sandbox.submit("print('no')"));
    poisoned(sandbox.join().await);
    sandbox.restore(snapshot).unwrap();
    sandbox.run("print('recovered')").await.unwrap();
    sandbox.snapshot().unwrap();
}

#[tokio::test]
async fn backpressured_send_leaves_executor_and_host_calls_runnable() {
    use std::io::Read;
    let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
    listener.set_nonblocking(true).unwrap();
    let port = listener.local_addr().unwrap().port();
    let (release, wait) = std::sync::mpsc::channel();
    let mut sandbox = python()
        .network(NetworkPolicy::AllowAll)
        .async_host_function("release_reader", move |_| {
            let release = release.clone();
            async move {
                tokio::time::sleep(Duration::from_millis(40)).await;
                release.send(()).map_err(|e| e.to_string())?;
                Ok("null".into())
            }
        })
        .boot()
        .unwrap();
    sandbox
        .run(format!(
            r#"
import socket, threading, hyperlight
s = socket.create_connection(("127.0.0.1", {port}))
s.setsockopt(socket.SOL_SOCKET, socket.SO_SNDBUF, 4096)
"#
        ))
        .await
        .unwrap();
    sandbox
        .submit(
            r#"
errors = []
def send():
    try:
        s.sendall(b"x" * (4 * 1024 * 1024))
    except BaseException as e:
        errors.append(e)
    finally:
        s.close()
t = threading.Thread(target=send)
t.start()
hyperlight.call("release_reader")
t.join()
assert not errors, errors
"#,
        )
        .unwrap();
    let (mut peer, _) = listener.accept().unwrap();
    // Windows accepts inherit the listener's nonblocking mode.
    peer.set_nonblocking(false).unwrap();
    let reader = std::thread::spawn(move || {
        // If a send blocks the vCPU/executor, release_reader cannot complete.
        // The deadline drops the peer so even that regression fails boundedly.
        wait.recv_timeout(Duration::from_secs(2)).unwrap();
        peer.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
        let mut data = Vec::new();
        peer.read_to_end(&mut data).unwrap();
        data.len()
    });
    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            match sandbox.step().await.unwrap() {
                hyperlight_unikraft::Yield::CallDone => break,
                hyperlight_unikraft::Yield::Blocked { .. } => {}
                other => panic!("unexpected yield: {other:?}"),
            }
        }
    })
    .await
    .unwrap();
    assert_eq!(reader.join().unwrap(), 4 * 1024 * 1024);
}

#[tokio::test]
async fn restore_discards_pending_operations_without_replaying() {
    let (send, recv) = futures::channel::oneshot::channel::<String>();
    let recv = Arc::new(Mutex::new(Some(recv)));
    let mut sandbox = python()
        .async_host_function("wait", move |_| {
            let recv = recv.lock().unwrap().take().expect("must not replay");
            async move { recv.await.map_err(|e| e.to_string()) }
        })
        .boot()
        .unwrap();
    let snapshot = sandbox.snapshot().unwrap();
    assert!(
        tokio::time::timeout(
            Duration::from_millis(30),
            sandbox.run("import hyperlight; hyperlight.call('wait')"),
        )
        .await
        .is_err()
    );
    sandbox.restore(snapshot.clone()).unwrap();
    assert!(send.is_canceled());
    sandbox.run("print('restored')").await.unwrap();
    assert!(sandbox.drain_output().contains("restored"));
    let mut fresh = SandboxBuilder::from_snapshot(snapshot)
        .async_host_function("wait", |_| async { Ok("42".into()) })
        .echo_output(false)
        .boot()
        .unwrap();
    fresh
        .run("import hyperlight; assert hyperlight.call('wait') == 42")
        .await
        .unwrap();
}

#[tokio::test]
async fn two_guest_threads_park_independently_and_complete_out_of_order() {
    let (send, recv) = futures::channel::oneshot::channel::<()>();
    let send = Arc::new(Mutex::new(Some(send)));
    let recv = Arc::new(Mutex::new(Some(recv)));
    let mut sandbox = python()
        .async_host_function("first", move |_| {
            let recv = recv.lock().unwrap().take().unwrap();
            async move {
                recv.await.map_err(|e| e.to_string())?;
                tokio::time::sleep(Duration::from_millis(20)).await;
                Ok("1".into())
            }
        })
        .async_host_function("second", move |_| {
            let send = send.lock().unwrap().take().unwrap();
            async move {
                send.send(()).map_err(|_| "first was cancelled")?;
                Ok("2".into())
            }
        })
        .boot()
        .unwrap();
    let code = format!(
        r#"{RAW_HOST_CALL}
results = []
def worker(name):
    results.append(raw_call(name))
first = threading.Thread(target=worker, args=("first",))
second = threading.Thread(target=worker, args=("second",))
first.start()
second.start()
first.join()
second.join()
assert results == [b"2", b"1"], results
os.close(fd)
"#
    );
    tokio::time::timeout(Duration::from_secs(5), sandbox.run(code))
        .await
        .unwrap()
        .unwrap();
}

#[tokio::test]
async fn maximum_results_share_batches_across_guest_threads() {
    let mut sandbox = python()
        .profile(true)
        .async_host_function("large", |_| async { Ok("7".repeat(69_615)) })
        .boot()
        .unwrap();
    sandbox.profile().reset();
    let code = format!(
        r#"{RAW_HOST_CALL}
results, errors = [], []
def work():
    try:
        result = raw_call("large", capacity=69616)
        assert result == b"7" * 69615, len(result)
        results.append(len(result))
    except BaseException as e:
        errors.append(str(e))
threads = [threading.Thread(target=work) for _ in range(32)]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()
assert not errors, errors
assert len(results) == 32, len(results)
os.close(fd)
"#
    );
    tokio::time::timeout(Duration::from_secs(5), sandbox.run(code))
        .await
        .unwrap()
        .unwrap();
    let report = sandbox.profile().report();
    let entries: usize = report
        .lines()
        .find_map(|line| line.strip_prefix("entry step_async "))
        .unwrap()
        .split_whitespace()
        .next()
        .unwrap()
        .parse()
        .unwrap();
    assert_eq!(entries, 3, "{report}");
}

#[tokio::test]
async fn maximum_results_and_small_guest_buffers() {
    let mut sandbox = python()
        .async_host_function("large", |_| async { Ok("7".repeat(69_615)) })
        .async_host_function("too_large", |_| async { Ok("7".repeat(69_616)) })
        .boot()
        .unwrap();
    let code = format!(
        r#"{RAW_HOST_CALL}
assert len(raw_call("large", capacity=69616)) == 69615
import errno
try:
    raw_call("large", capacity=1)
    raise AssertionError("expected ENOBUFS")
except OSError as e:
    assert e.errno == errno.ENOBUFS, e
import hyperlight
try:
    hyperlight.call("too_large")
    raise AssertionError("expected a host error")
except hyperlight.HostError as e:
    assert "exceeds" in str(e)
os.close(fd)
"#
    );
    tokio::time::timeout(Duration::from_secs(5), sandbox.run(code))
        .await
        .unwrap()
        .unwrap();
}

#[tokio::test]
async fn multiple_sandboxes_share_one_executor() {
    let make = || {
        python()
            .async_host_function("wait", |_| async {
                tokio::time::sleep(Duration::from_millis(25)).await;
                Ok("null".into())
            })
            .boot()
            .unwrap()
    };
    let mut first = make();
    let mut second = make();
    let code = "import hyperlight; hyperlight.call('wait')";
    let (a, b) = futures::join!(first.run(code), second.run(code));
    a.unwrap();
    b.unwrap();
}

#[tokio::test]
async fn many_guest_waiters_complete_once_across_multiple_batches() {
    let mut sandbox = python()
        .profile(true)
        .async_host_function("echo", |args| async move { Ok(args) })
        .boot()
        .unwrap();
    let code = format!(
        r#"{RAW_HOST_CALL}
import json
results = []
def worker(i):
    results.append(json.loads(raw_call("echo", f"[{{i}}]".encode()))[0])
threads = [threading.Thread(target=worker, args=(i,)) for i in range(130)]
for t in threads: t.start()
for t in threads: t.join()
assert sorted(results) == list(range(130)), results
os.close(fd)
"#
    );
    for _ in 0..3 {
        sandbox.profile().reset();
        tokio::time::timeout(Duration::from_secs(5), sandbox.run(code.as_str()))
            .await
            .unwrap()
            .unwrap();
        let report = sandbox.profile().report();
        let batches = report
            .lines()
            .find_map(|line| line.strip_prefix("entry step_async "))
            .unwrap()
            .split_whitespace()
            .next()
            .unwrap()
            .parse::<usize>()
            .unwrap();
        assert_eq!(batches, 3, "{report}");
        let submissions = report
            .lines()
            .find_map(|line| line.strip_prefix("host AsyncHostCallBatch "))
            .unwrap()
            .split_whitespace()
            .next()
            .unwrap();
        assert_eq!(submissions, "2", "{report}");
        let yields = report
            .lines()
            .find_map(|line| line.strip_prefix("halt submissions "))
            .unwrap()
            .split_whitespace()
            .next()
            .unwrap();
        assert_eq!(yields, "1", "{report}");
        sandbox.snapshot().unwrap();
    }
}

#[tokio::test]
async fn submission_byte_limit_preserves_owned_arguments_and_large_call_fallback() {
    let mut sandbox = python()
        .profile(true)
        .async_host_function("echo", |args| async move { Ok(args) })
        .boot()
        .unwrap();
    let code = format!(
        r#"{RAW_HOST_CALL}
errors = []
def worker(i, length):
    try:
        data = bytes([65 + i]) * length
        assert raw_call("echo", data, capacity=69616) == data
    except BaseException as e:
        errors.append(str(e))
threads = [threading.Thread(target=worker, args=(i, 40000)) for i in range(4)]
for t in threads: t.start()
for t in threads: t.join()
worker(5, 69580)
assert not errors, errors
os.close(fd)
"#
    );
    sandbox.run(code).await.unwrap();
    let report = sandbox.profile().report();
    for (label, expected) in [
        ("host AsyncHostCallBatch ", "3"),
        ("halt submissions ", "1"),
        ("host HostCall ", "1"),
    ] {
        let count = report
            .lines()
            .find_map(|line| line.strip_prefix(label))
            .unwrap()
            .split_whitespace()
            .next()
            .unwrap();
        assert_eq!(count, expected, "{report}");
    }
}

#[tokio::test]
async fn yielding_batches_preserve_call_results_and_split_oversized_envelopes() {
    let mut sandbox = python()
        .profile(true)
        .async_host_function("echo", |args| async move { Ok(args) })
        .boot()
        .unwrap();
    sandbox
        .run(format!(
            r#"{RAW_HOST_CALL}
results = []
def worker():
    results.append(raw_call("echo", b"x" * 40000, capacity=69616))
def launch(size):
    global thread
    thread = threading.Thread(target=worker)
    thread.start()
    return "r" * size
"#
        ))
        .await
        .unwrap();
    for (size, combined) in [(10, true), (60000, false), (69614, false)] {
        sandbox.profile().reset();
        let result = sandbox.call("launch", &size.to_string()).await.unwrap();
        assert_eq!(
            serde_json::from_str::<String>(&result).unwrap(),
            "r".repeat(size)
        );
        let report = sandbox.profile().report();
        assert_eq!(report.contains("halt submissions "), combined, "{report}");
        assert_eq!(
            report.contains("host AsyncHostCallBatch "),
            !combined,
            "{report}"
        );
        sandbox
            .run("thread.join()\nassert results.pop() == b'x' * 40000")
            .await
            .unwrap();
    }
}

#[tokio::test]
async fn restore_keeps_batching_when_a_handler_becomes_synchronous() {
    let mut sandbox = python()
        .async_host_function("value", |_| async { Ok("1".into()) })
        .boot()
        .unwrap();
    sandbox
        .run("import hyperlight; assert hyperlight.call('value') == 1")
        .await
        .unwrap();
    let snapshot = sandbox.snapshot().unwrap();
    let mut restored = SandboxBuilder::from_snapshot(snapshot)
        .host_function("value", |_| Ok("2".into()))
        .echo_output(false)
        .profile(true)
        .boot()
        .unwrap();
    restored.profile().reset();
    restored
        .run("assert hyperlight.call('value') == 2")
        .await
        .unwrap();
    let report = restored.profile().report();
    assert!(!report.contains("host HostCall "), "{report}");
    assert!(report.contains("halt submissions "), "{report}");
    assert!(report.contains("entry step_async "), "{report}");
}

#[tokio::test]
async fn process_exit_removes_unsubmitted_calls_without_host_cancellation() {
    let mut sandbox = python()
        .profile(true)
        .async_host_function("wait", |_| async {
            panic!("an unsubmitted call must not be polled")
        })
        .boot()
        .unwrap();
    sandbox.profile().reset();
    let code = format!(
        r#"{RAW_HOST_CALL}
threading.Thread(target=lambda: raw_call("wait")).start()
os._exit(3)
"#
    );
    assert!(matches!(
        sandbox.run(code).await,
        Err(Error::GuestExited { status: 3 })
    ));
    let report = sandbox.profile().report();
    assert!(!report.contains("host AsyncHostCallBatch "), "{report}");
    assert!(!report.contains("host CancelAsyncHostCall "), "{report}");
}

#[tokio::test]
async fn repeated_fanout_cancellation_and_restore_drops_every_future() {
    let senders = Arc::new(Mutex::new(Vec::new()));
    let pending = senders.clone();
    let mut sandbox = python()
        .async_host_function("wait", move |_| {
            let (send, recv) = futures::channel::oneshot::channel::<()>();
            pending.lock().unwrap().push(send);
            async move {
                recv.await.map_err(|e| e.to_string())?;
                Ok("7".into())
            }
        })
        .boot()
        .unwrap();
    let snapshot = sandbox.snapshot().unwrap();
    let code = format!(
        r#"{RAW_HOST_CALL}
threads = [threading.Thread(target=lambda: raw_call("wait")) for _ in range(16)]
for t in threads: t.start()
for t in threads: t.join()
"#
    );
    for _ in 0..8 {
        assert!(
            tokio::time::timeout(Duration::from_millis(20), sandbox.run(code.as_str()))
                .await
                .is_err()
        );
        let cancelled = std::mem::take(&mut *senders.lock().unwrap());
        assert_eq!(cancelled.len(), 16);
        assert!(cancelled.iter().all(|send| send.is_canceled()));
        assert!(matches!(
            sandbox.snapshot(),
            Err(Error::Hyperlight(
                hyperlight_unikraft::hyperlight_host::HyperlightError::PoisonedSandbox
            ))
        ));
        sandbox.restore(snapshot.clone()).unwrap();
        sandbox.run("pass").await.unwrap();
        sandbox.snapshot().unwrap();
    }
}

#[tokio::test]
async fn dropping_run_with_only_a_guest_timer_also_poisons() {
    let mut sandbox = python().boot().unwrap();
    let snapshot = sandbox.snapshot().unwrap();
    assert!(
        tokio::time::timeout(
            Duration::from_millis(25),
            sandbox.run("import time; time.sleep(60)")
        )
        .await
        .is_err()
    );
    assert!(matches!(
        sandbox.snapshot(),
        Err(Error::Hyperlight(
            hyperlight_unikraft::hyperlight_host::HyperlightError::PoisonedSandbox
        ))
    ));
    sandbox.restore(snapshot).unwrap();
    sandbox.run("print('sync recovery')").await.unwrap();
}

#[tokio::test]
async fn ready_sync_and_async_completions_share_the_batch_path() {
    let mut sandbox = python()
        .profile(true)
        .host_function("sync", |_| Ok("1".into()))
        .async_host_function("ready", |_| async { Ok("2".into()) })
        .boot()
        .unwrap();
    sandbox.profile().reset();
    sandbox
        .run("import hyperlight\nfor _ in range(10): hyperlight.call('sync')")
        .await
        .unwrap();
    let sync = sandbox.profile().report();
    assert!(sync.contains("entry step_async "), "{sync}");
    assert!(!sync.contains("host HostCall "), "{sync}");
    let calls = sync
        .lines()
        .find_map(|line| line.strip_prefix("halt submissions "))
        .unwrap()
        .split_whitespace()
        .next()
        .unwrap();
    assert_eq!(calls, "10", "{sync}");

    // Both entries halt with a return value, without any host-call exits.
    sandbox.profile().reset();
    sandbox.run("hyperlight.call('ready')").await.unwrap();
    let single = sandbox.profile().report();
    for prefix in ["entry Exec ", "entry step_async "] {
        let fields: Vec<_> = single
            .lines()
            .find_map(|line| line.strip_prefix(prefix))
            .unwrap()
            .split_whitespace()
            .collect();
        assert_eq!(fields[0], "1", "{single}");
        assert_eq!(fields.last(), Some(&"0.0"), "{single}");
    }
    assert!(!single.contains("host AsyncHostCallBatch "), "{single}");
    assert!(
        !single.contains("host AsyncHostCallBatchYield "),
        "{single}"
    );
    assert!(!single.contains("host Yield "), "{single}");

    sandbox.profile().reset();
    let code = format!(
        r#"{RAW_HOST_CALL}
results = []
threads = [threading.Thread(target=lambda name=name: results.append(raw_call(name)))
           for name in ("sync", "ready")]
for t in threads: t.start()
for t in threads: t.join()
assert sorted(results) == [b"1", b"2"], results
os.close(fd)
"#
    );
    sandbox.run(code).await.unwrap();
    let profile = sandbox.profile().report();
    let entries = profile
        .lines()
        .find_map(|line| line.strip_prefix("entry step_async "))
        .unwrap()
        .split_whitespace()
        .next()
        .unwrap();
    assert_eq!(entries, "1", "{profile}");
    assert!(!profile.contains("host HostCall "), "{profile}");
    let submissions = profile
        .lines()
        .find_map(|line| line.strip_prefix("halt submissions "))
        .unwrap()
        .split_whitespace()
        .next()
        .unwrap();
    assert_eq!(submissions, "1", "{profile}");
    assert!(!profile.contains("host AsyncHostCallBatch "), "{profile}");
}

#[tokio::test]
async fn host_calls_do_not_starve_guest_socket_or_timer_waits() {
    use std::io::Write;
    use std::sync::atomic::{AtomicBool, Ordering};

    let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
    let port = listener.local_addr().unwrap().port();
    let server = std::thread::spawn(move || {
        let (mut stream, _) = listener.accept().unwrap();
        std::thread::sleep(Duration::from_millis(60));
        stream.write_all(b"wake").unwrap();
    });
    let (send, recv) = futures::channel::oneshot::channel::<String>();
    let send = Arc::new(Mutex::new(Some(send)));
    let recv = Arc::new(Mutex::new(Some(recv)));
    let timer_fired = Arc::new(AtomicBool::new(false));
    let timer = timer_fired.clone();
    let mut sandbox = python()
        .network(NetworkPolicy::AllowAll)
        .host_function("socket_ready", move |_| {
            send.lock()
                .unwrap()
                .take()
                .unwrap()
                .send("7".into())
                .unwrap();
            Ok("null".into())
        })
        .host_function("timer_ready", move |_| {
            timer.store(true, Ordering::Relaxed);
            Ok("null".into())
        })
        .async_host_function("wait", move |_| {
            let recv = recv.lock().unwrap().take().unwrap();
            async move { recv.await.map_err(|e| e.to_string()) }
        })
        .boot()
        .unwrap();
    let code = format!(
        r#"{RAW_HOST_CALL}
import hyperlight, socket, time
sock = socket.create_connection(("127.0.0.1", {port}))
def receive():
    assert sock.recv(4) == b"wake"
    raw_call("socket_ready")
def timer():
    time.sleep(0.01)
    raw_call("timer_ready")
threads = [threading.Thread(target=receive), threading.Thread(target=timer)]
for t in threads: t.start()
assert hyperlight.call("wait") == 7
for t in threads: t.join()
sock.close()
os.close(fd)
"#
    );
    tokio::time::timeout(Duration::from_secs(5), sandbox.run(code))
        .await
        .unwrap()
        .unwrap();
    assert!(timer_fired.load(Ordering::Relaxed));
    server.join().unwrap();
}

#[tokio::test]
async fn async_tcp_server_accepts_repeatedly_and_restore_releases_cancelled_listener() {
    use std::io::{Read, Write};

    let (send, mut recv) = std::sync::mpsc::channel::<u16>();
    let mut sandbox = python()
        .network(NetworkPolicy::AllowAll)
        .host_function("listening", move |args| {
            let [port]: [u16; 1] = serde_json::from_str(args).map_err(|e| e.to_string())?;
            send.send(port).map_err(|e| e.to_string())?;
            Ok("null".into())
        })
        .boot()
        .unwrap();
    let snapshot = sandbox.snapshot().unwrap();
    let server = r#"
import hyperlight, socket
listener = socket.socket()
listener.bind(("127.0.0.1", 0))
listener.listen(1)
hyperlight.call("listening", listener.getsockname()[1])
conn, _ = listener.accept()
assert conn.recv(4) == b"ping"
conn.sendall(b"pong")
conn.close()
listener.close()
"#;
    for _ in 0..2 {
        let client = std::thread::spawn(move || {
            let port = recv.recv_timeout(Duration::from_secs(5)).unwrap();
            std::thread::sleep(Duration::from_millis(20));
            let mut socket = std::net::TcpStream::connect(("127.0.0.1", port)).unwrap();
            socket
                .set_read_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            std::thread::sleep(Duration::from_millis(20));
            socket.write_all(b"ping").unwrap();
            let mut response = [0; 4];
            socket.read_exact(&mut response).unwrap();
            assert_eq!(&response, b"pong");
            recv
        });
        tokio::time::timeout(Duration::from_secs(5), sandbox.run(server))
            .await
            .unwrap()
            .unwrap();
        recv = client.join().unwrap();
        sandbox.restore(snapshot.clone()).unwrap();
    }

    sandbox.submit(server).unwrap();
    let port = tokio::time::timeout(Duration::from_secs(5), async {
        loop {
            match recv.try_recv() {
                Ok(port) => break port,
                Err(std::sync::mpsc::TryRecvError::Empty) => {}
                Err(error) => panic!("listening notification failed: {error}"),
            }
            assert!(matches!(
                sandbox.step().await.unwrap(),
                hyperlight_unikraft::Yield::Blocked { .. }
            ));
        }
    })
    .await
    .unwrap();
    assert!(
        tokio::time::timeout(Duration::from_millis(100), sandbox.join())
            .await
            .is_err()
    );
    assert!(matches!(
        sandbox.step().await,
        Err(Error::Hyperlight(
            hyperlight_unikraft::hyperlight_host::HyperlightError::PoisonedSandbox
        ))
    ));
    sandbox.restore(snapshot).unwrap();
    let _rebound = std::net::TcpListener::bind(("127.0.0.1", port)).unwrap();
    sandbox.run("print('recovered')").await.unwrap();
}

#[tokio::test]
async fn join_async_preserves_exit_and_idle_driver_semantics() {
    let mut sandbox = python().boot().unwrap();
    assert!(matches!(sandbox.join().await, Err(Error::NothingToJoin)));
    sandbox
        .submit("import time, os; time.sleep(0.01); os._exit(7)")
        .unwrap();
    assert_eq!(sandbox.join().await.unwrap(), 7);
    assert_eq!(sandbox.join().await.unwrap(), 7);
}

#[test]
#[cfg(target_arch = "x86_64")]
fn async_registration_rejects_kernel_without_negotiation() {
    let kernel = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests/fixtures/native-kernel/helloworld-native_hyperlight-x86_64");
    let result = SandboxBuilder::from_kernel(kernel)
        .scratch_mb(64)
        .echo_output(false)
        .async_host_function("unused", |_| async { Ok("null".into()) })
        .boot();
    assert!(matches!(result, Err(Error::AsyncHostCallsUnsupported)));
}

#[tokio::test]
async fn scheduler_timers_keep_stable_entry_and_exit_counts() {
    let mut sandbox = python().profile(true).boot().unwrap();
    let script = "import time\nfor _ in range(3): time.sleep(0.02)";
    // Populate the guest's environment cache before comparing VM exits.
    sandbox.run("import time").await.unwrap();
    sandbox.profile().reset();
    sandbox.run(script).await.unwrap();
    let first = sandbox.profile().report();
    sandbox.profile().reset();
    sandbox.run(script).await.unwrap();
    let asynchronous = sandbox.profile().report();
    let counts = |report: &str| {
        ["entry Exec ", "entry step "].map(|prefix| {
            let row = report
                .lines()
                .find_map(|line| line.strip_prefix(prefix))
                .unwrap_or_else(|| panic!("missing {prefix}: {report}"));
            let fields: Vec<_> = row.split_whitespace().collect();
            let count = fields[0].parse::<u64>().unwrap();
            let exits = if prefix.starts_with("entry ") {
                fields[4].parse::<f64>().unwrap()
            } else {
                0.0
            };
            (count, exits)
        })
    };
    assert_eq!(
        counts(&first),
        counts(&asynchronous),
        "{first}\n{asynchronous}"
    );
    assert_eq!(counts(&asynchronous)[1].0, 3);
    assert!(
        counts(&asynchronous).iter().all(|(_, exits)| *exits == 0.0),
        "{asynchronous}"
    );
    assert!(!asynchronous.contains("host Yield "), "{asynchronous}");
    assert!(!asynchronous.contains("entry step_async"), "{asynchronous}");
}

#[tokio::test]
async fn timer_snapshots_restore_between_async_steps() {
    use hyperlight_unikraft::Yield;

    let mut sandbox = python().boot().unwrap();
    let idle = sandbox.snapshot().unwrap();
    sandbox
        .submit("import time; time.sleep(0.03); stage = 'first'; time.sleep(0.1); stage = 'second'")
        .unwrap();
    assert!(matches!(
        sandbox.step().await.unwrap(),
        Yield::Blocked { .. }
    ));
    // A scheduler timer alone must not trigger the async host-call snapshot restriction.
    let sleeping = sandbox.snapshot().unwrap();
    assert_eq!(sandbox.step().await.unwrap(), Yield::CallDone);
    sandbox.run("print(stage)").await.unwrap();
    assert!(sandbox.drain_output().contains("second"));
    sandbox.restore(sleeping).unwrap();
    assert_eq!(sandbox.step().await.unwrap(), Yield::CallDone);
    sandbox.run("print(stage)").await.unwrap();
    assert!(sandbox.drain_output().contains("second"));
    sandbox.restore(idle).unwrap();
    assert_eq!(
        sandbox.step().await.unwrap(),
        Yield::Blocked { until: None }
    );
    sandbox.run("print('new timeline')").await.unwrap();
}
