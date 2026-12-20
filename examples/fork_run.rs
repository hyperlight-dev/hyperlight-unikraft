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
    AppSandbox, Exec, ForkHost, Mount, NetworkPolicy, SandboxBuilder, SharedPipes, Yield,
    set_fork_host,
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
    pipes: Arc<SharedPipes>,
    next_member: std::sync::atomic::AtomicU64,
    /// Every sandbox still running, by pipe member id, for the deadlock
    /// check.
    live: Mutex<std::collections::HashMap<u64, Arc<Node>>>,
    deadlocked: AtomicBool,
    /// The sandboxes of forked processes still running, by process id.
    nodes: Mutex<std::collections::HashMap<i32, Arc<Node>>>,
    /// Forked processes that ended and were not waited for yet: kill()
    /// still finds them, as it does a zombie.
    zombies: Mutex<std::collections::HashSet<i32>>,
}

/// How many sandboxes one run may have at a time: fork() fails with EAGAIN
/// beyond it, as at a process limit.
const MAX_LIVE: usize = 256;
/// How many signals and child ends may wait for one sandbox to take them.
const MAX_EVENTS: usize = 4096;

/// One sandbox's side of fork and wait.
struct Node {
    run: std::sync::Weak<Run>,
    /// The run's activity count when this sandbox was last found waiting
    /// only for the others; u64::MAX when it was not.
    idle_at: std::sync::atomic::AtomicU64,
    /// SIGKILL was sent: the sandbox is ended from outside.
    killed: AtomicBool,
    /// Stops the guest where it is, for a SIGKILL while it runs.
    interrupt: Mutex<Option<Arc<dyn hyperlight_host::hypervisor::InterruptHandle>>>,
    /// The wait status the guest reported as its process ended.
    wait_status: Mutex<Option<i32>>,
    pipes: Arc<SharedPipes>,
    /// This sandbox's id among the holders of the shared pipes.
    member: u64,
    fork_request: Mutex<Option<oneshot::Sender<i32>>>,
    /// The id this sandbox's process was forked as; 0 for the first.
    child_id: AtomicI32,
    /// The sandbox that forked this one.
    parent: Option<std::sync::Weak<Node>>,
    ended_tx: mpsc::UnboundedSender<(i32, i32)>,
    /// Ids of ended children, for SIGCHLD.
    event_tx: mpsc::UnboundedSender<i32>,
    event_rx: Arc<futures::lock::Mutex<mpsc::UnboundedReceiver<i32>>>,
    ended_rx: futures::lock::Mutex<mpsc::UnboundedReceiver<(i32, i32)>>,
    /// Children that ended and were not waited for yet: (id, wait status).
    ended: Mutex<Vec<(i32, i32)>>,
    running: AtomicUsize,
    /// Events sent and not yet handed to the guest: with one on its way the
    /// sandbox is about to do something, however idle it looks.
    events_pending: AtomicUsize,
    /// The sandbox is over.
    gone: AtomicBool,
    /// Started for a fork() nobody was making any more: a copy of its
    /// parent with no thread that asked, which must not run on.
    stray: AtomicBool,
    /// A thread is at ending it with SIGKILL.
    killing: AtomicBool,
    /// Its children that ended and that it may still wait for.
    zombie_ids: Mutex<Vec<i32>>,
}

impl Node {
    fn new(run: &Arc<Run>, child_id: i32, parent: Option<&Arc<Node>>) -> Arc<Self> {
        let (ended_tx, ended_rx) = mpsc::unbounded();
        let (event_tx, event_rx) = mpsc::unbounded();
        Arc::new(Self {
            run: Arc::downgrade(run),
            idle_at: std::sync::atomic::AtomicU64::new(u64::MAX),
            killed: AtomicBool::new(false),
            interrupt: Mutex::default(),
            wait_status: Mutex::default(),
            pipes: run.pipes.clone(),
            member: run.next_member.fetch_add(1, Ordering::SeqCst),
            fork_request: Mutex::default(),
            child_id: AtomicI32::new(child_id),
            parent: parent.map(Arc::downgrade),
            ended_tx,
            event_tx,
            event_rx: Arc::new(futures::lock::Mutex::new(event_rx)),
            ended_rx: futures::lock::Mutex::new(ended_rx),
            ended: Mutex::default(),
            running: AtomicUsize::new(0),
            events_pending: AtomicUsize::new(0),
            gone: AtomicBool::new(false),
            stray: AtomicBool::new(false),
            killing: AtomicBool::new(false),
            zombie_ids: Mutex::default(),
        })
    }

    /// Queue a child's end or a signal for the guest; false when too many
    /// already wait.
    fn send_event(&self, event: i32) -> bool {
        if self.events_pending.fetch_add(1, Ordering::SeqCst) >= MAX_EVENTS {
            self.events_pending.fetch_sub(1, Ordering::SeqCst);
            return false;
        }
        let sent = self.event_tx.unbounded_send(event).is_ok();
        if !sent {
            self.events_pending.fetch_sub(1, Ordering::SeqCst);
        }
        self.pipes.note_activity();
        sent
    }

    async fn wait(self: Arc<Self>, pid: i32, options: i32) -> i32 {
        const WNOHANG: i32 = 1;
        const ECHILD: i32 = 10;
        loop {
            {
                let mut ended = self.ended.lock().unwrap();
                if let Some(at) = ended.iter().position(|(id, _)| pid == -1 || *id == pid) {
                    let (id, status) = ended.remove(at);
                    if let Some(run) = self.run.upgrade() {
                        run.zombies.lock().unwrap().remove(&id);
                    }
                    self.zombie_ids.lock().unwrap().retain(|z| *z != id);
                    return id << 16 | (status & 0xffff);
                }
            }
            if self.running.load(Ordering::SeqCst) == 0 {
                return -ECHILD;
            }
            let mut receiver = self.ended_rx.lock().await;
            let next = if options & WNOHANG != 0 {
                // Nothing yet, or no child left to send one: no child ended.
                match receiver.try_recv() {
                    Ok(next) => Some(next),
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
    fn take_child_id(&self) -> i32 {
        self.0.child_id.swap(0, Ordering::SeqCst)
    }
    fn fork_cancelled(&self) {
        let dropped = self.0.fork_request.lock().unwrap().take();
        if dropped.is_some() && std::env::var_os("FORK_RUN_TRACE").is_some() {
            eprintln!("fork_run: a fork given up before its copy was made");
        }
    }
    fn child_event(&self) -> BoxFuture<'static, i32> {
        let node = self.0.clone();
        Box::pin(async move {
            let next = node.event_rx.lock().await.next().await;
            match next {
                Some(id) => {
                    node.events_pending.fetch_sub(1, Ordering::SeqCst);
                    id
                }
                None => futures::future::pending().await,
            }
        })
    }
    fn kill(&self, pid: i32, signal: i32) -> i32 {
        const ESRCH: i32 = 3;
        const EAGAIN: i32 = 11;
        const EINVAL: i32 = 22;
        const SIGNAL_EVENT: i32 = 0x4000_0000;
        // Both come from the guest and go into another guest's event word.
        if !(0..=64).contains(&signal) {
            return -EINVAL;
        }
        if pid < 20000 {
            // The parent process, by the pid it has in its own sandbox.
            let Some(parent) = self.0.parent.as_ref().and_then(|p| p.upgrade()) else {
                return -ESRCH;
            };
            if !(1..=0xffff).contains(&pid) || parent.gone.load(Ordering::SeqCst) {
                return -ESRCH;
            }
            if signal != 0 && !parent.send_event(SIGNAL_EVENT | pid << 8 | signal) {
                return -EAGAIN;
            }
            return 0;
        }
        let Some(run) = self.0.run.upgrade() else {
            return -ESRCH;
        };
        let Some(target) = run.nodes.lock().unwrap().get(&pid).cloned() else {
            // Ended and not waited for yet: there to be signalled, to no
            // effect.
            return if run.zombies.lock().unwrap().contains(&pid) {
                0
            } else {
                -ESRCH
            };
        };
        match signal {
            0 => {}
            // Not the guest's to refuse, and it may be in a loop that never
            // yields to its kernel.
            9 => {
                target.killed.store(true, Ordering::SeqCst);
                // It is on its way out, whatever it was last seen doing.
                target.idle_at.store(u64::MAX, Ordering::SeqCst);
                // A kill that finds the guest between two runs is dropped
                // (it has nothing to stop), and a guest that never waits is
                // never between two runs for this side to see. So keep at
                // it until one lands or the sandbox is over.
                let victim = target.clone();
                // One such thread per sandbox, however often it is killed.
                if victim.killing.swap(true, Ordering::SeqCst) {
                    self.0.pipes.note_activity();
                    return 0;
                }
                std::thread::spawn(move || {
                    while !victim.gone.load(Ordering::SeqCst) {
                        let handle = victim.interrupt.lock().unwrap().clone();
                        if handle.is_some_and(|h| h.kill()) {
                            break;
                        }
                        std::thread::sleep(Duration::from_millis(1));
                    }
                });
                self.0.pipes.note_activity();
            }
            _ => {
                if !target.send_event(SIGNAL_EVENT | signal) {
                    return -EAGAIN;
                }
            }
        }
        0
    }
    fn exited(&self, wait_status: i32) {
        *self.0.wait_status.lock().unwrap() = Some(wait_status);
    }
    fn pipes(&self) -> Option<(Arc<SharedPipes>, u64)> {
        Some((self.0.pipes.clone(), self.0.member))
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
        // FORK_RUN_NOFORK: the baseline, where the kernel's fork call is
        // refused and fork() fails as without this prototype.
        if std::env::var_os("FORK_RUN_NOFORK").is_none() {
            set_fork_host(Some(Arc::new(Handle(node.clone()))));
        }
        // A sandbox started from a snapshot runs its guest until that first
        // waits, inside `boot`. The one who waits for it to exist is told as
        // soon as it can be stopped, not after: a forked child may compute
        // for long, or for ever, before it waits for anything.
        let builder = {
            let node = node.clone();
            builder.on_interrupt_handle(move |handle| {
                *node.interrupt.lock().unwrap() = Some(handle);
                if let Some(booted) = booted {
                    let _ = booted.send(());
                }
            })
        };
        let mut sandbox: AppSandbox = match builder.boot() {
            Ok(sandbox) => sandbox,
            // SIGKILL in that first run.
            Err(_) if node.killed.load(Ordering::SeqCst) => {
                *node.wait_status.lock().unwrap() = Some(9);
                return Ok(137);
            }
            Err(e) => return Err(e.to_string()),
        };
        *node.interrupt.lock().unwrap() = Some(sandbox.interrupt_handle());
        // The thread that forked asks which side it is on as the first thing
        // the copy does. Nobody asked: the fork() was given up between the
        // request and the snapshot (a cancelled call is only seen dropped at
        // the next poll), and this is a second copy of the parent.
        if node.child_id.load(Ordering::SeqCst) != 0 && workload.is_none() {
            node.stray.store(true, Ordering::SeqCst);
            if std::env::var_os("FORK_RUN_TRACE").is_some() {
                eprintln!("fork_run: a copy with no thread to be the child, ended");
            }
            return Ok(0);
        }
        run.live.lock().unwrap().insert(node.member, node.clone());
        run.pipes.note_activity();
        if workload.is_some() && std::env::var_os("FORK_RUN_BASELINE").is_some() {
            // A first snapshot copies every page the guest has touched; later
            // ones only what changed since. Paying it here keeps it out of
            // the first fork.
            let started = Instant::now();
            drop(sandbox.snapshot().map_err(|e| e.to_string())?);
            eprintln!(
                "fork_run: baseline snapshot {:.1} ms",
                started.elapsed().as_secs_f64() * 1e3
            );
        }
        if let Some(workload) = workload {
            sandbox.submit(workload).map_err(|e| e.to_string())?;
        }
        loop {
            // `step` would wait for the fork call to complete, which only this
            // loop can do, so wait in short slices. A real version would be
            // woken by the request.
            // Read before the step: anything that happens from here on makes
            // an "idle" found below stale.
            let seen = run.pipes.activity();
            let yielded = sandbox
                .step_until(Instant::now() + Duration::from_micros(200))
                .await;
            if node.killed.load(Ordering::SeqCst) {
                // SIGKILL: dropping the sandbox ends it, wherever it was.
                *node.wait_status.lock().unwrap() = Some(9);
                return Ok(137);
            }
            let yielded = yielded.map_err(|e| e.to_string())?;
            let request = node.fork_request.lock().unwrap().take();
            // A sandbox that waits only for the others is not deadlocked by
            // itself. The tree is, once every sandbox was found so with
            // nothing having happened since.
            let idle = request.is_none()
                && matches!(yielded, Yield::Blocked { .. })
                && sandbox.waits_only_for_others()
                && node.events_pending.load(Ordering::SeqCst) == 0;
            node.idle_at
                .store(if idle { seen } else { u64::MAX }, Ordering::SeqCst);
            if idle {
                let now = run.pipes.activity();
                let live = run.live.lock().unwrap();
                if live.values().all(|n| {
                    n.idle_at.load(Ordering::SeqCst) == now
                        && n.events_pending.load(Ordering::SeqCst) == 0
                        && !n.killed.load(Ordering::SeqCst)
                }) {
                    run.deadlocked.store(true, Ordering::SeqCst);
                }
            }
            if run.deadlocked.load(Ordering::SeqCst) {
                return Err(
                    "the guests are deadlocked: every sandbox waits for another, with no timer \
                     pending and no host socket that could wake one"
                        .into(),
                );
            }
            'fork: {
                let Some(done) = request else {
                    break 'fork;
                };
                const EAGAIN: i32 = 11;
                // The guest gave the call up (a signal ended the thread
                // that made it): there is nobody to be the child.
                if done.is_canceled() {
                    if std::env::var_os("FORK_RUN_TRACE").is_some() {
                        eprintln!("fork_run: a fork whose call was dropped, not made");
                    }
                    break 'fork;
                }
                let id = 20000 + run.next_id.fetch_add(1, Ordering::SeqCst) % 12000;
                let child_node = Node::new(&run, id, Some(&node));
                // Counted from here, so sandboxes that fork at the same
                // time cannot pass the limit together; and the deadlock
                // check must not find the tree without it while it starts.
                {
                    let mut live = run.live.lock().unwrap();
                    if live.len() >= MAX_LIVE {
                        let _ = done.send(-EAGAIN);
                        break 'fork;
                    }
                    live.insert(child_node.member, child_node.clone());
                }
                let started = Instant::now();
                // fork() fails; the process that asked goes on.
                let snapshot = match sandbox.snapshot() {
                    Ok(snapshot) => snapshot,
                    Err(e) => {
                        eprintln!("fork_run: fork: snapshot: {e}");
                        run.live.lock().unwrap().remove(&child_node.member);
                        let _ = done.send(-EAGAIN);
                        break 'fork;
                    }
                };
                let snapshot_took = started.elapsed();
                run.snapshot_us
                    .fetch_add(snapshot_took.as_micros() as usize, Ordering::SeqCst);
                let started = Instant::now();
                let (booted, child_booted) = std::sync::mpsc::channel();
                let (child_run, parent) = (run.clone(), node.clone());
                // Nothing of the guest ran since the snapshot, so these are
                // the ends the child's memory says it holds.
                run.pipes.fork(node.member, child_node.member);
                node.running.fetch_add(1, Ordering::SeqCst);
                // Known to kill() from now on.
                run.nodes.lock().unwrap().insert(id, child_node.clone());
                let started_child = child_node.clone();
                std::thread::spawn(move || {
                    let builder = child_run
                        .config
                        .apply(SandboxBuilder::from_snapshot(snapshot), false);
                    let member = child_node.member;
                    let status = run_sandbox(
                        child_run.clone(),
                        child_node.clone(),
                        builder,
                        None,
                        Some(booted),
                    )
                    .unwrap_or_else(|e| {
                        eprintln!("fork_run: child {id}: {e}");
                        255
                    });
                    child_node.gone.store(true, Ordering::SeqCst);
                    if std::env::var_os("FORK_RUN_TRACE").is_some() {
                        eprintln!("fork_run: child {id} ended, status {status}");
                    }
                    child_run.pipes.leave(member);
                    if child_node.stray.load(Ordering::SeqCst) {
                        parent.running.fetch_sub(1, Ordering::SeqCst);
                        child_run.nodes.lock().unwrap().remove(&id);
                        child_run.live.lock().unwrap().remove(&member);
                        child_run.pipes.note_activity();
                        return;
                    }
                    if child_node.interrupt.lock().unwrap().is_none() {
                        // It never started: fork() failed in the parent,
                        // which has no such child to hear of.
                        child_run.nodes.lock().unwrap().remove(&id);
                        child_run.live.lock().unwrap().remove(&member);
                        child_run.pipes.note_activity();
                        return;
                    }
                    // What it left unwaited goes with it; and it is itself
                    // there to be waited for only while its parent is.
                    {
                        let mut zombies = child_run.zombies.lock().unwrap();
                        for gone in child_node.zombie_ids.lock().unwrap().drain(..) {
                            zombies.remove(&gone);
                        }
                        if !parent.gone.load(Ordering::SeqCst) {
                            zombies.insert(id);
                            parent.zombie_ids.lock().unwrap().push(id);
                        }
                    }
                    child_run.nodes.lock().unwrap().remove(&id);
                    // What the guest said of its end; without that (the
                    // sandbox failed), its exit code.
                    let wait_status = child_node
                        .wait_status
                        .lock()
                        .unwrap()
                        .take()
                        .unwrap_or((status & 0xff) << 8);
                    let _ = parent.ended_tx.unbounded_send((id, wait_status));
                    // Past any limit: a child's end must not be lost.
                    parent.events_pending.fetch_add(1, Ordering::SeqCst);
                    if parent.event_tx.unbounded_send(id).is_err() {
                        parent.events_pending.fetch_sub(1, Ordering::SeqCst);
                    }
                    child_run.pipes.note_activity();
                    // Only now does it stop counting as running: the deadlock
                    // check must not see the tree without it before its
                    // parent can hear of its end.
                    child_run.live.lock().unwrap().remove(&member);
                    child_run.pipes.note_activity();
                });
                // As after fork(): the parent goes on once the child exists,
                // which is before the child has run.
                let answer = if child_booted.recv().is_ok() {
                    id
                } else {
                    node.running.fetch_sub(1, Ordering::SeqCst);
                    -EAGAIN
                };
                run.boot_us
                    .fetch_add(started.elapsed().as_micros() as usize, Ordering::SeqCst);
                run.forks.fetch_add(1, Ordering::SeqCst);
                if std::env::var_os("FORK_RUN_TRACE").is_some() {
                    eprintln!(
                        "fork_run: fork {id}: snapshot {:.1} ms, child start {:.1} ms",
                        snapshot_took.as_secs_f64() * 1e3,
                        started.elapsed().as_secs_f64() * 1e3
                    );
                }
                // Given up meanwhile: the copy holds no thread that asked,
                // so it would run the parent's program a second time.
                if done.send(answer).is_err() && answer > 0 {
                    started_child.killed.store(true, Ordering::SeqCst);
                    while !started_child.gone.load(Ordering::SeqCst) {
                        let handle = started_child.interrupt.lock().unwrap().clone();
                        if handle.is_some_and(|h| h.kill()) {
                            break;
                        }
                        std::thread::sleep(Duration::from_millis(1));
                    }
                }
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
    let mut code = None;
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
            // Run a file of code with the image's driver, not a command.
            "--code" => {
                code =
                    Some(std::fs::read_to_string(args.next().expect(usage)).expect("read the code"))
            }
            "--" => {
                command = args.by_ref().collect();
            }
            _ => panic!("{usage}"),
        }
    }
    // FORK_RUN_WARM=DIR: start the first sandbox from a snapshot saved in DIR
    // (made on the first run), as `hluk run` does from its cache.
    let builder = match std::env::var_os("FORK_RUN_WARM") {
        Some(dir) => {
            let dir = std::path::PathBuf::from(dir);
            if !dir.exists() {
                let mut sandbox = config
                    .apply(SandboxBuilder::from_initrd(&rootfs), true)
                    .boot()
                    .expect("boot");
                sandbox.snapshot_to(&dir).expect("save the snapshot");
            }
            let started = Instant::now();
            let snapshot = hyperlight_unikraft::load_snapshot(&dir).expect("load the snapshot");
            eprintln!(
                "fork_run: loaded the snapshot in {:.1} ms",
                started.elapsed().as_secs_f64() * 1e3
            );
            config.apply(SandboxBuilder::from_snapshot(snapshot), false)
        }
        None => config.apply(SandboxBuilder::from_initrd(&rootfs), true),
    };
    let run = Arc::new(Run {
        config,
        ..Run::default()
    });
    let started = Instant::now();
    let status = run_sandbox(
        run.clone(),
        Node::new(&run, 0, None),
        builder,
        Some(code.map_or_else(|| Exec::Guest(command.join(" ")), Exec::Code)),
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
