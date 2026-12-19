//! PROTOTYPE: run a guest command with `fork()`: every forked process gets
//! its own sandbox, started from a snapshot of its parent's.
//!
//! ```sh
//! cargo run --release --example fork_run -- ROOTFS.cpio [--scratch-mb N] [--net] \
//!     [--mount HOST:GUEST]... [--env K=V]... [--stats] -- /bin/bash -c '...'
//! ```

use std::sync::atomic::{AtomicBool, AtomicI32, AtomicUsize, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

use futures::StreamExt;
use futures::channel::{mpsc, oneshot};
use futures::future::BoxFuture;
use hyperlight_unikraft::{
    AppSandbox, Exec, ForkHost, Mount, NetworkPolicy, SandboxBuilder, Yield, set_fork_host,
};

#[derive(Clone, Default)]
struct Config {
    scratch_mb: Option<usize>,
    net: bool,
    mounts: Vec<(String, String)>,
    env: Vec<(String, String)>,
}

impl Config {
    fn apply(&self, mut builder: SandboxBuilder, fresh: bool) -> SandboxBuilder {
        if let (Some(mb), true) = (self.scratch_mb, fresh) {
            builder = builder.scratch_mb(mb);
        }
        if self.net {
            builder = builder.network(NetworkPolicy::AllowAll);
        }
        for (host, guest) in &self.mounts {
            builder = builder.mount(Mount::rw(host, guest));
        }
        if fresh {
            for (key, value) in &self.env {
                builder = builder.env(key, value);
            }
        }
        builder
    }
}

/// What all sandboxes of one run share.
#[derive(Default)]
struct Run {
    config: Config,
    next_id: AtomicI32,
    forks: AtomicUsize,
    snapshot_us: AtomicUsize,
    boot_us: AtomicUsize,
}

/// One sandbox's side of fork and wait.
struct Node {
    fork_request: Mutex<Option<oneshot::Sender<i32>>>,
    is_child: AtomicBool,
    ended_tx: mpsc::UnboundedSender<(i32, i32)>,
    ended_rx: futures::lock::Mutex<mpsc::UnboundedReceiver<(i32, i32)>>,
    /// Children that ended and were not waited for yet: (id, wait status).
    ended: Mutex<Vec<(i32, i32)>>,
    running: AtomicUsize,
}

impl Node {
    fn new(is_child: bool) -> Arc<Self> {
        let (ended_tx, ended_rx) = mpsc::unbounded();
        Arc::new(Self {
            fork_request: Mutex::default(),
            is_child: AtomicBool::new(is_child),
            ended_tx,
            ended_rx: futures::lock::Mutex::new(ended_rx),
            ended: Mutex::default(),
            running: AtomicUsize::new(0),
        })
    }

    async fn wait(self: Arc<Self>, pid: i32, options: i32) -> i32 {
        const WNOHANG: i32 = 1;
        const ECHILD: i32 = 10;
        loop {
            {
                let mut ended = self.ended.lock().unwrap();
                if let Some(at) = ended.iter().position(|(id, _)| pid == -1 || *id == pid) {
                    let (id, status) = ended.remove(at);
                    return id << 16 | status;
                }
            }
            if self.running.load(Ordering::SeqCst) == 0 {
                return -ECHILD;
            }
            let mut receiver = self.ended_rx.lock().await;
            let next = if options & WNOHANG != 0 {
                match receiver.try_next() {
                    Ok(next) => next,
                    Err(_) => return 0,
                }
            } else {
                receiver.next().await
            };
            let Some(child) = next else { return -ECHILD };
            self.running.fetch_sub(1, Ordering::SeqCst);
            self.ended.lock().unwrap().push(child);
        }
    }
}

struct Handle(Arc<Node>);

impl ForkHost for Handle {
    fn fork(&self) -> BoxFuture<'static, i32> {
        let (done, child) = oneshot::channel();
        *self.0.fork_request.lock().unwrap() = Some(done);
        Box::pin(async move { child.await.unwrap_or(-11) })
    }
    fn wait(&self, pid: i32, options: i32) -> BoxFuture<'static, i32> {
        Box::pin(self.0.clone().wait(pid, options))
    }
    fn take_is_child(&self) -> bool {
        self.0.is_child.swap(false, Ordering::SeqCst)
    }
}

/// Boot a sandbox on this thread and run it to its end: its exit status.
fn run_sandbox(
    run: Arc<Run>,
    node: Arc<Node>,
    builder: SandboxBuilder,
    workload: Option<Exec>,
    booted: Option<std::sync::mpsc::Sender<()>>,
) -> Result<i32, String> {
    let runtime = tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .map_err(|e| e.to_string())?;
    runtime.block_on(async {
        set_fork_host(Some(Arc::new(Handle(node.clone()))));
        let mut sandbox: AppSandbox = builder.boot().map_err(|e| e.to_string())?;
        if let Some(booted) = booted {
            let _ = booted.send(());
        }
        if let Some(workload) = workload {
            sandbox.submit(workload).map_err(|e| e.to_string())?;
        }
        loop {
            // `step` would wait for the fork call to complete, which only this
            // loop can do, so wait in short slices. A real version would be
            // woken by the request.
            let yielded = sandbox
                .step_until(Instant::now() + Duration::from_micros(200))
                .await
                .map_err(|e| e.to_string())?;
            let request = node.fork_request.lock().unwrap().take();
            if let Some(done) = request {
                let id = 20000 + run.next_id.fetch_add(1, Ordering::SeqCst) % 12000;
                let started = Instant::now();
                let snapshot = sandbox.snapshot().map_err(|e| e.to_string())?;
                run.snapshot_us
                    .fetch_add(started.elapsed().as_micros() as usize, Ordering::SeqCst);
                let started = Instant::now();
                let (booted, child_booted) = std::sync::mpsc::channel();
                let (child_run, parent) = (run.clone(), node.clone());
                node.running.fetch_add(1, Ordering::SeqCst);
                std::thread::spawn(move || {
                    let builder = child_run
                        .config
                        .apply(SandboxBuilder::from_snapshot(snapshot), false);
                    let status =
                        run_sandbox(child_run, Node::new(true), builder, None, Some(booted))
                            .unwrap_or_else(|e| {
                                eprintln!("fork_run: child {id}: {e}");
                                255
                            });
                    let _ = parent.ended_tx.unbounded_send((id, (status & 0xff) << 8));
                });
                // As after fork(): the parent goes on once the child exists.
                let answer = if child_booted.recv().is_ok() { id } else { -11 };
                run.boot_us
                    .fetch_add(started.elapsed().as_micros() as usize, Ordering::SeqCst);
                run.forks.fetch_add(1, Ordering::SeqCst);
                let _ = done.send(answer);
            }
            match yielded {
                Yield::Blocked { .. } => {}
                Yield::Exited { status } | Yield::CallFailed { status } => return Ok(status),
                Yield::CallDone => return Ok(0),
            }
        }
    })
}

fn main() {
    let mut args = std::env::args().skip(1);
    let usage = "usage: fork_run ROOTFS.cpio [--scratch-mb N] [--net] [--mount HOST:GUEST] [--env K=V] [--stats] -- COMMAND";
    let rootfs = args.next().expect(usage);
    let (mut config, mut stats, mut command) = (Config::default(), false, Vec::new());
    while let Some(arg) = args.next() {
        match arg.as_str() {
            "--scratch-mb" => config.scratch_mb = args.next().and_then(|n| n.parse().ok()),
            "--net" => config.net = true,
            "--stats" => stats = true,
            "--mount" => {
                let mount = args.next().expect(usage);
                let (host, guest) = mount.split_once(':').expect(usage);
                config.mounts.push((host.into(), guest.into()));
            }
            "--env" => {
                let pair = args.next().expect(usage);
                let (key, value) = pair.split_once('=').expect(usage);
                config.env.push((key.into(), value.into()));
            }
            "--" => {
                command = args.by_ref().collect();
            }
            _ => panic!("{usage}"),
        }
    }
    let builder = config.apply(SandboxBuilder::from_initrd(&rootfs), true);
    let run = Arc::new(Run {
        config,
        ..Run::default()
    });
    let started = Instant::now();
    let status = run_sandbox(
        run.clone(),
        Node::new(false),
        builder,
        Some(Exec::Guest(command.join(" "))),
        None,
    );
    if stats {
        let forks = run.forks.load(Ordering::SeqCst);
        eprintln!(
            "fork_run: {:.2} s, {forks} forks, mean snapshot {:.1} ms, mean child start {:.1} ms",
            started.elapsed().as_secs_f64(),
            run.snapshot_us.load(Ordering::SeqCst) as f64 / 1e3 / forks.max(1) as f64,
            run.boot_us.load(Ordering::SeqCst) as f64 / 1e3 / forks.max(1) as f64,
        );
    }
    match status {
        Ok(status) => std::process::exit(status),
        Err(e) => {
            eprintln!("fork_run: {e}");
            std::process::exit(125);
        }
    }
}
