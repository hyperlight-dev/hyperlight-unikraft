//! SPIKE: `fork` as a host function call that starts the child in another
//! sandbox. No kernel change: it uses what the library already has.
//!
//! - The guest calls an async host function, `fork`. Its thread parks.
//! - At the next step boundary the host snapshots the parent, with that call
//!   still pending, and boots a second sandbox from the snapshot.
//! - The host completes the parent's call with the child's id.
//! - In the child the pending call fails with EINTR (the documented fate of
//!   an unfinished call in a restored guest), which the guest reads as "I am
//!   the child".
//!
//! ```sh
//! cargo run --release --example fork_spike -- ~/.cache/hluk/rootfs/.../python/initrd-*.cpio [forks]
//! ```

use std::sync::{Arc, Mutex};
use std::time::Instant;

use futures::channel::oneshot;
use hyperlight_unikraft::{Exec, SandboxBuilder, Yield};

type Pending = Arc<Mutex<Option<oneshot::Sender<String>>>>;

const GUEST: &str = r#"
from hyperlight import host
import os

counter = 41
open("/tmp/before", "w").write("written before the fork")
for n in range(FORKS):
    try:
        pid = host.fork()
    except RuntimeError:
        pid = 0
    if pid == 0:
        counter += 1
        open("/tmp/child-only", "w").write("x")
        host.say("child %d: counter=%d, /tmp/before=%r" % (n, counter, open("/tmp/before").read()))
        break
    host.say("parent: fork %d gave child id %d, counter=%d, sees /tmp/child-only: %s"
             % (n, pid, counter, os.path.exists("/tmp/child-only")))
"#;

fn with_host_functions(builder: SandboxBuilder, pending: Pending, who: String) -> SandboxBuilder {
    builder
        .async_host_function("fork", move |_args| {
            let pending = pending.clone();
            async move {
                let (done, child_id) = oneshot::channel();
                *pending.lock().unwrap() = Some(done);
                child_id.await.map_err(|e| e.to_string())
            }
        })
        .host_function("say", move |args| {
            println!("  [{who}] {args}");
            Ok("null".into())
        })
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut args = std::env::args().skip(1);
    let rootfs = args.next().ok_or("usage: fork_spike ROOTFS.cpio [forks]")?;
    let forks: usize = args.next().map(|n| n.parse()).transpose()?.unwrap_or(1);
    let runtime = tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()?;
    runtime.block_on(async {
        let pending = Pending::default();
        let mut parent = with_host_functions(
            SandboxBuilder::from_initrd(&rootfs),
            pending.clone(),
            "parent".into(),
        )
        .boot()?;
        parent.submit(Exec::Code(GUEST.replace("FORKS", &forks.to_string())))?;
        let mut children = Vec::new();
        let (mut snapshot_ms, mut boot_ms) = (Vec::new(), Vec::new());
        loop {
            // `step` would wait for the fork call to complete, and only this loop
            // can complete it, so wait in short bounded slices. A real version
            // would be woken by the request instead.
            let yielded = parent
                .step_until(Instant::now() + std::time::Duration::from_micros(200))
                .await?;
            let request = pending.lock().unwrap().take();
            if let Some(done) = request {
                let id = 1000 + children.len();
                let started = Instant::now();
                let snapshot = parent.snapshot()?;
                snapshot_ms.push(started.elapsed().as_secs_f64() * 1e3);
                let (booted, boot_time) = std::sync::mpsc::channel();
                children.push(std::thread::spawn(move || {
                    let runtime = tokio::runtime::Builder::new_current_thread()
                        .enable_all()
                        .build()
                        .unwrap();
                    runtime.block_on(async {
                        let started = Instant::now();
                        let builder = with_host_functions(
                            SandboxBuilder::from_snapshot(snapshot),
                            Pending::default(),
                            format!("child {id}"),
                        );
                        let mut child = builder.boot().map_err(|e| e.to_string())?;
                        let _ = booted.send(started.elapsed().as_secs_f64() * 1e3);
                        loop {
                            match child.step().await.map_err(|e| e.to_string())? {
                                Yield::Blocked { .. } => tokio::task::yield_now().await,
                                done => return Ok::<_, String>(format!("{done:?}")),
                            }
                        }
                    })
                }));
                // The parent goes on only once its child exists, as after fork().
                boot_ms.push(boot_time.recv()?);
                let _ = done.send(id.to_string());
            }
            match yielded {
                Yield::Blocked { .. } => tokio::task::yield_now().await,
                done => {
                    println!("parent ended: {done:?}");
                    break;
                }
            }
        }
        for (n, child) in children.into_iter().enumerate() {
            println!("child {n} ended: {:?}", child.join().unwrap());
        }
        let median = |v: &mut Vec<f64>| {
            v.sort_by(f64::total_cmp);
            v[v.len() / 2]
        };
        if !snapshot_ms.is_empty() {
            println!("snapshot ms, in order: {:.0?}", snapshot_ms);
            println!(
                "{} forks: snapshot median {:.1} ms, child boot from snapshot median {:.1} ms",
                snapshot_ms.len(),
                median(&mut snapshot_ms),
                median(&mut boot_ms)
            );
        }
        Ok(())
    })
}
