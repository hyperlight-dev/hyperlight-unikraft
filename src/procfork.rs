//! PROTOTYPE: the host side of the guest kernel's `fork()`.
//!
//! The kernel turns `fork()` into the `proc_fork` host function call and
//! parks the calling thread. An embedder that set a [`ForkHost`] is expected
//! to snapshot the sandbox while that call is pending, start a second sandbox
//! from the snapshot, and then complete the call with the child's id. In the
//! second sandbox the call is cut short (`EINTR`), the kernel asks
//! `proc_role`, and learns it is the child. `proc_wait` is the parent's
//! `wait4()` for such a child.
//!
//! Set with [`set_fork_host`] on the thread that boots the sandbox, before
//! [`boot`](crate::SandboxBuilder::boot): a prototype's wiring.

use std::cell::RefCell;
use std::sync::{Arc, Mutex};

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
    /// Whether this sandbox was just started as the child of a fork. True
    /// once, for the fork that made it.
    fn take_is_child(&self) -> bool;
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
            Ok(park(&pending, h.wait(pid, options)))
        },
    )?;
    target.register_host_function("proc_role", move || -> hyperlight_host::Result<i32> {
        Ok(host.take_is_child() as i32)
    })?;
    Ok(())
}
