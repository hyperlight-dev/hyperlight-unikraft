//! PROTOTYPE: the host side of the guest kernel's `fork()`.
//!
//! The kernel turns `fork()` into the `proc_fork` host function call and
//! parks the calling thread. An embedder that set a [`ForkHost`] is expected
//! to snapshot the sandbox while that call is pending, start a second sandbox
//! from the snapshot, and then complete the call with the child's id. In the
//! second sandbox the call is cut short (`EINTR`), the kernel asks
//! `proc_role`, and learns it is the child and its id. `proc_wait` is the parent's
//! `wait4()` for such a child.
//!
//! Set with [`set_fork_host`] on the thread that boots the sandbox, before
//! [`boot`](crate::SandboxBuilder::boot): a prototype's wiring.

use std::cell::RefCell;
use std::collections::{HashMap, HashSet, VecDeque};
use std::sync::{Arc, Mutex};

use futures::channel::oneshot;

use futures::future::BoxFuture;
use hyperlight_host::func::Registerable;

use crate::async_calls::{Inbox, pending_reply};

/// What an embedder provides to give a guest `fork()`.
pub trait ForkHost: Send + Sync + 'static {
    /// The guest forked. Resolves to the child's id (1..32767) once the
    /// child sandbox exists, or to a negative errno.
    fn fork(&self) -> BoxFuture<'static, i32>;
    /// `wait4(pid, options)` for a forked child. Resolves to
    /// `id << 16 | wait_status`, to 0 for `WNOHANG` with none ended, or to a
    /// negative errno (`-ECHILD`).
    fn wait(&self, pid: i32, options: i32) -> BoxFuture<'static, i32>;
    /// If this sandbox was just started as the child of a fork, the id its
    /// parent was given for it; 0 otherwise. Nonzero once, for the fork
    /// that made it.
    fn take_child_id(&self) -> i32;
    /// The guest gave up the [`fork`](Self::fork) it last asked for, and
    /// says so before the host runs again: a sandbox copied from this one
    /// now would hold no thread to be the child. Dropping the future says
    /// the same, later.
    fn fork_cancelled(&self) {}
    /// Resolves to the id of a child that ended and was not reported here
    /// yet: what the kernel turns into the parent's `SIGCHLD`. Each child
    /// once. The default never resolves: no `SIGCHLD`.
    fn child_event(&self) -> BoxFuture<'static, i32> {
        Box::pin(futures::future::pending())
    }
    /// `kill(pid, signal)` for a process in another sandbox of the fork
    /// tree: 0, or a negative errno (`-ESRCH`). Signal 0 only asks whether
    /// it exists. `pid` is a forked child's id, or the pid of this
    /// sandbox's parent process as that one sees itself. The target's
    /// kernel takes the signal as a [`child_event`](Self::child_event) of
    /// `0x4000_0000 | pid << 8 | signal`, with `pid` the process's pid in
    /// its own sandbox, or 0 for the process that sandbox was forked for.
    fn kill(&self, _pid: i32, _signal: i32) -> i32 {
        -3
    }
    /// The forked process of this sandbox ends with this wait status; the
    /// sandbox halts next.
    fn exited(&self, _wait_status: i32) {}
    /// The pipes this sandbox shares with the others of its fork tree, and
    /// its member id there. `None`: pipes stay inside each sandbox, and one
    /// open across a fork becomes two unrelated copies.
    fn pipes(&self) -> Option<(Arc<SharedPipes>, u64)> {
        None
    }
}

const EAGAIN: i32 = 11;
const EBADF: i32 = 9;
const EPIPE: i32 = 32;
/// As a Linux pipe's default buffer.
const PIPE_CAPACITY: usize = 65536;
/// How many pipes one tree of sandboxes may share at a time.
const MAX_PIPES: usize = 16384;

#[derive(Default)]
struct Pipe {
    data: VecDeque<u8>,
    readers: HashSet<u64>,
    writers: HashSet<u64>,
}

#[derive(Default)]
struct Member {
    /// Something about one of its pipes changed since it was last told.
    dirty: bool,
    waiting: Option<oneshot::Sender<()>>,
    /// The last pipe of a reply that had no room for all of them: the next
    /// reply goes on after it.
    told_up_to: Option<i32>,
    /// A pipe changed while a reply in several parts was under way: it may
    /// be one already told, so all are told again.
    changed_meanwhile: bool,
}

#[derive(Default)]
struct PipeTable {
    pipes: HashMap<i32, Pipe>,
    members: HashMap<u64, Member>,
    next_pipe: i32,
}

impl PipeTable {
    fn touch(&mut self, id: i32) {
        let Some(pipe) = self.pipes.get(&id) else {
            return;
        };
        for member in pipe.readers.iter().chain(&pipe.writers) {
            let member = self.members.entry(*member).or_default();
            member.dirty = true;
            member.changed_meanwhile |= member.told_up_to.is_some();
            if let Some(waiting) = member.waiting.take() {
                let _ = waiting.send(());
            }
        }
    }
}

/// PROTOTYPE: the pipes of a tree of forked sandboxes. A guest's pipe moves
/// here at its first fork: the data, and which sandboxes hold which end. A
/// child is given its parent's ends ([`fork`](Self::fork)); a sandbox that
/// ended gives its ends up ([`leave`](Self::leave)), which is what a reader
/// in another sandbox sees as end of file.
#[derive(Default)]
pub struct SharedPipes(Mutex<PipeTable>, std::sync::atomic::AtomicU64);

impl SharedPipes {
    /// A count that moves whenever a pipe changes for a sandbox that waits
    /// on it. An embedder that looks for a deadlock of the whole tree (every
    /// sandbox [waiting only for the others](crate::AppSandbox::waits_only_for_others))
    /// compares it with the value it read before it looked.
    pub fn activity(&self) -> u64 {
        self.1.load(std::sync::atomic::Ordering::SeqCst)
    }

    /// Count an event outside the pipes that can wake a sandbox: a child
    /// ended, a signal was sent, a sandbox started.
    pub fn note_activity(&self) {
        self.1.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
    }

    /// `child` starts with every pipe end `parent` holds now. Call it for
    /// the same moment as the snapshot the child starts from.
    pub fn fork(&self, parent: u64, child: u64) {
        let mut table = self.0.lock().unwrap();
        for pipe in table.pipes.values_mut() {
            if pipe.readers.contains(&parent) {
                pipe.readers.insert(child);
            }
            if pipe.writers.contains(&parent) {
                pipe.writers.insert(child);
            }
        }
        table.members.entry(child).or_default().dirty = true;
        self.note_activity();
    }

    /// The sandbox ended: it holds no end any more.
    pub fn leave(&self, member: u64) {
        let mut table = self.0.lock().unwrap();
        let ids: Vec<i32> = table.pipes.keys().copied().collect();
        for id in ids {
            let pipe = table.pipes.get_mut(&id).unwrap();
            if pipe.readers.remove(&member) | pipe.writers.remove(&member) {
                table.touch(id);
                self.note_activity();
            }
        }
        table
            .pipes
            .retain(|_, p| !(p.readers.is_empty() && p.writers.is_empty()));
        table.members.remove(&member);
        self.note_activity();
    }

    fn adopt(&self, member: u64, data: Vec<u8>, ends: i32) -> i32 {
        const EINVAL: i32 = 22;
        const ENFILE: i32 = 23;
        let mut table = self.0.lock().unwrap();
        // A pipe nobody holds would never be freed, and a guest's pipe never
        // holds more than its capacity.
        if ends & 3 == 0 || data.len() > PIPE_CAPACITY {
            return -EINVAL;
        }
        if table.pipes.len() >= MAX_PIPES {
            return -ENFILE;
        }
        table.next_pipe += 1;
        let id = table.next_pipe;
        let mut pipe = Pipe {
            data: data.into(),
            ..Pipe::default()
        };
        if ends & 1 != 0 {
            pipe.readers.insert(member);
        }
        if ends & 2 != 0 {
            pipe.writers.insert(member);
        }
        table.pipes.insert(id, pipe);
        table.touch(id);
        self.note_activity();
        id
    }

    /// The count read (0: end of file) or a negative errno, then the data.
    fn read(&self, member: u64, id: i32, max: i32) -> Vec<u8> {
        let mut table = self.0.lock().unwrap();
        let result = match table.pipes.get_mut(&id) {
            Some(pipe) if pipe.readers.contains(&member) => {
                let n = pipe.data.len().min(max.max(0) as usize);
                if n > 0 {
                    Ok(pipe.data.drain(..n).collect::<Vec<u8>>())
                } else if pipe.writers.is_empty() {
                    Ok(Vec::new())
                } else {
                    Err(EAGAIN)
                }
            }
            _ => Err(EBADF),
        };
        match result {
            Ok(data) => {
                if !data.is_empty() {
                    table.touch(id);
                    self.note_activity();
                }
                let mut reply = (data.len() as i32).to_le_bytes().to_vec();
                reply.extend_from_slice(&data);
                reply
            }
            Err(errno) => (-errno).to_le_bytes().to_vec(),
        }
    }

    fn write(&self, member: u64, id: i32, data: &[u8]) -> i32 {
        let mut table = self.0.lock().unwrap();
        let n = match table.pipes.get_mut(&id) {
            Some(pipe) if pipe.writers.contains(&member) => {
                if pipe.readers.is_empty() {
                    return -EPIPE;
                }
                let n = data
                    .len()
                    .min(PIPE_CAPACITY.saturating_sub(pipe.data.len()));
                if n == 0 && !data.is_empty() {
                    return -EAGAIN;
                }
                pipe.data.extend(&data[..n]);
                n
            }
            _ => return -EBADF,
        };
        table.touch(id);
        self.note_activity();
        n as i32
    }

    fn close(&self, member: u64, id: i32, end: i32) -> i32 {
        let mut table = self.0.lock().unwrap();
        let Some(pipe) = table.pipes.get_mut(&id) else {
            return -EBADF;
        };
        if end & 1 != 0 {
            pipe.readers.remove(&member);
        }
        if end & 2 != 0 {
            pipe.writers.remove(&member);
        }
        if pipe.readers.is_empty() && pipe.writers.is_empty() {
            table.pipes.remove(&id);
        } else {
            table.touch(id);
            self.note_activity();
        }
        0
    }

    /// Once something changed for `member`: the state of each of its pipes,
    /// as (id, bits) entries after their count. Bits: 1 readable, 2
    /// writable, 4 no writer left, 8 no reader left.
    async fn wait(self: Arc<Self>, member: u64) -> Vec<u8> {
        loop {
            let waiting = {
                let mut table = self.0.lock().unwrap();
                let entry = table.members.entry(member).or_default();
                if entry.dirty {
                    entry.dirty = false;
                    let after = entry.told_up_to.take();
                    let mut reply = vec![0u8; 5];
                    let mut count = 0i32;
                    let mut ids: Vec<i32> = table
                        .pipes
                        .iter()
                        .filter(|(id, pipe)| {
                            after.is_none_or(|after| **id > after)
                                && (pipe.readers.contains(&member)
                                    || pipe.writers.contains(&member))
                        })
                        .map(|(id, _)| *id)
                        .collect();
                    ids.sort_unstable();
                    let mut more = None;
                    for id in &ids {
                        let pipe = &table.pipes[id];
                        // Leave room in the guest's 4 KiB reply buffer; the
                        // rest is for the next reply, which is due at once.
                        if count == 800 {
                            more = Some(ids[799]);
                            break;
                        }
                        let (hup, err) = (pipe.writers.is_empty(), pipe.readers.is_empty());
                        let bits = (!pipe.data.is_empty() || hup) as u8
                            | ((pipe.data.len() < PIPE_CAPACITY || err) as u8) << 1
                            | (hup as u8) << 2
                            | (err as u8) << 3;
                        reply.extend_from_slice(&id.to_le_bytes());
                        reply.push(bits);
                        count += 1;
                    }
                    reply[1..5].copy_from_slice(&count.to_le_bytes());
                    let entry = table.members.entry(member).or_default();
                    if more.is_some() {
                        entry.told_up_to = more;
                        entry.dirty = true;
                    } else if std::mem::take(&mut entry.changed_meanwhile) {
                        entry.dirty = true;
                    }
                    return reply;
                }
                let (tx, rx) = oneshot::channel();
                entry.waiting = Some(tx);
                rx
            };
            let _ = waiting.await;
        }
    }
}

thread_local! {
    static HOST: RefCell<Option<Arc<dyn ForkHost>>> = const { RefCell::new(None) };
}

/// The [`ForkHost`] of sandboxes booted on this thread from now on.
pub fn set_fork_host(host: Option<Arc<dyn ForkHost>>) {
    HOST.with(|slot| *slot.borrow_mut() = host);
}

/// An async call's immediate integer result: tag 0 and the value.
fn done(value: i32) -> Vec<u8> {
    let mut reply = vec![0];
    reply.extend_from_slice(&value.to_le_bytes());
    reply
}

/// As [`park`], for a call the kernel keeps pending to hear of other
/// sandboxes: it does not count as something that can still wake the guest.
fn watch(inbox: &Arc<Mutex<Inbox>>, reply: BoxFuture<'static, Vec<u8>>) -> Vec<u8> {
    match inbox.lock().unwrap().submit_watch_reply(reply) {
        Ok(id) => pending_reply(id),
        Err(_) => done(-11),
    }
}

fn park(inbox: &Arc<Mutex<Inbox>>, result: BoxFuture<'static, i32>) -> Vec<u8> {
    match inbox
        .lock()
        .unwrap()
        .submit_reply(async move { done(result.await) })
    {
        Ok(id) => pending_reply(id),
        Err(_) => done(-11), // EAGAIN: too many calls pending
    }
}

pub(crate) fn register(
    target: &mut impl Registerable,
    inbox: &Arc<Mutex<Inbox>>,
) -> crate::Result<()> {
    let Some(host) = HOST.with(|slot| slot.borrow().clone()) else {
        // Without one the kernel's call is refused and fork() fails as before.
        return Ok(());
    };
    let (h, pending) = (host.clone(), inbox.clone());
    target.register_host_function("proc_fork", move || -> hyperlight_host::Result<Vec<u8>> {
        Ok(park(&pending, h.fork()))
    })?;
    let (h, pending) = (host.clone(), inbox.clone());
    target.register_host_function(
        "proc_wait",
        move |pid: i32, options: i32| -> hyperlight_host::Result<Vec<u8>> {
            // A wait that is not to block is answered in the same exit.
            use futures::FutureExt;
            let mut wait = h.wait(pid, options);
            if options & 1 != 0
                && let Some(now) = (&mut wait).now_or_never()
            {
                return Ok(done(now));
            }
            Ok(park(&pending, wait))
        },
    )?;
    let (h, pending) = (host.clone(), inbox.clone());
    target.register_host_function(
        "proc_child_event",
        move || -> hyperlight_host::Result<Vec<u8>> {
            let event = h.child_event();
            Ok(watch(&pending, Box::pin(async move { done(event.await) })))
        },
    )?;
    let h = host.clone();
    target.register_host_function(
        "proc_kill",
        move |pid: i32, signal: i32| -> hyperlight_host::Result<i32> { Ok(h.kill(pid, signal)) },
    )?;
    let h = host.clone();
    target.register_host_function(
        "proc_exit",
        move |status: i32| -> hyperlight_host::Result<i32> {
            h.exited(status);
            Ok(0)
        },
    )?;
    if let Some((pipes, member)) = host.pipes() {
        let p = pipes.clone();
        target.register_host_function(
            "pipe_adopt",
            move |data: Vec<u8>, ends: i32| -> hyperlight_host::Result<i32> {
                Ok(p.adopt(member, data, ends))
            },
        )?;
        let p = pipes.clone();
        target.register_host_function(
            "pipe_read",
            move |id: i32, max: i32| -> hyperlight_host::Result<Vec<u8>> {
                Ok(p.read(member, id, max))
            },
        )?;
        let p = pipes.clone();
        target.register_host_function(
            "pipe_write",
            move |id: i32, data: Vec<u8>| -> hyperlight_host::Result<i32> {
                Ok(p.write(member, id, &data))
            },
        )?;
        let p = pipes.clone();
        target.register_host_function(
            "pipe_close",
            move |id: i32, end: i32| -> hyperlight_host::Result<i32> {
                Ok(p.close(member, id, end))
            },
        )?;
        let pending = inbox.clone();
        target.register_host_function(
            "pipe_wait",
            move || -> hyperlight_host::Result<Vec<u8>> {
                Ok(watch(&pending, Box::pin(pipes.clone().wait(member))))
            },
        )?;
    } else {
        // No shared pipes: the kernel keeps each pipe, and a forked sandbox
        // gets a copy of it like everything else in its memory.
        const ENOSYS: i32 = 38;
        target.register_host_function(
            "pipe_adopt",
            move |_data: Vec<u8>, _ends: i32| -> hyperlight_host::Result<i32> { Ok(-ENOSYS) },
        )?;
    }
    let h = host.clone();
    target.register_host_function(
        "proc_fork_cancel",
        move || -> hyperlight_host::Result<i32> {
            h.fork_cancelled();
            Ok(0)
        },
    )?;
    target.register_host_function("proc_role", move || -> hyperlight_host::Result<i32> {
        Ok(host.take_child_id())
    })?;
    Ok(())
}
