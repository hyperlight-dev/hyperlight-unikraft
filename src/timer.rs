// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

use std::future::Future;
use std::pin::Pin;
use std::task::{Context, Poll};
use std::time::Instant;

/// The scheduler's wake-up timer, kept across deadline changes.
///
/// The guest reports its deadline as time remaining, so the instant derived
/// from it moves by a few microseconds on every halt even when the guest's
/// own deadline has not changed. Creating and registering a timer for each
/// of those costs several system calls per VM entry; this one is created on
/// first use, re-armed only when it is actually waited on with a different
/// deadline, and replaced only when driving moves to another runtime.
#[derive(Default)]
pub(crate) struct DeadlineTimer {
    runtime: Option<tokio::runtime::Id>,
    #[cfg(target_os = "linux")]
    native: Option<native::TimerFd>,
    fallback: Option<Pin<Box<tokio::time::Sleep>>>,
}

impl DeadlineTimer {
    /// Ready once `deadline` has passed. An already expired deadline needs
    /// no runtime; a later one registers with the current Tokio runtime.
    pub(crate) fn poll_until(&mut self, deadline: Instant, cx: &mut Context<'_>) -> Poll<()> {
        if deadline <= Instant::now() {
            return Poll::Ready(());
        }
        // Timers belong to the runtime that created them: polling one after
        // that runtime has shut down panics.
        let runtime = tokio::runtime::Handle::try_current().ok().map(|h| h.id());
        if self.runtime != runtime {
            self.clear();
            self.runtime = runtime;
        }
        #[cfg(target_os = "linux")]
        if self.fallback.is_none() {
            let result = match &mut self.native {
                Some(timer) => timer.poll_until(deadline, cx),
                None => match native::TimerFd::new() {
                    Ok(timer) => self.native.insert(timer).poll_until(deadline, cx),
                    Err(error) => Poll::Ready(Err(error)),
                },
            };
            match result {
                Poll::Ready(Ok(())) => return Poll::Ready(()),
                Poll::Pending => return Poll::Pending,
                Poll::Ready(Err(error)) => {
                    tracing::debug!(%error, "native timer unavailable; using Tokio timer");
                    self.native = None;
                }
            }
        }
        // Keep the original deadline if native setup or waiting failed.
        let sleep = match &mut self.fallback {
            Some(sleep) => {
                if sleep.deadline() != deadline.into() {
                    sleep.as_mut().reset(deadline.into());
                }
                sleep
            }
            None => self
                .fallback
                .insert(Box::pin(tokio::time::sleep_until(deadline.into()))),
        };
        sleep.as_mut().poll(cx)
    }

    pub(crate) fn clear(&mut self) {
        *self = Self::default();
    }
}

#[cfg(target_os = "linux")]
mod native {
    use std::os::fd::OwnedFd;
    use std::task::{Context, Poll, ready};
    use std::time::Instant;

    use rustix::time::{
        Itimerspec, TimerfdClockId, TimerfdFlags, TimerfdTimerFlags, timerfd_create,
        timerfd_settime,
    };
    use tokio::io::{Interest, unix::AsyncFd};

    pub(super) struct TimerFd {
        fd: AsyncFd<OwnedFd>,
        armed: Option<Instant>,
    }

    impl TimerFd {
        pub(super) fn new() -> std::io::Result<Self> {
            let fd = timerfd_create(
                TimerfdClockId::Monotonic,
                TimerfdFlags::CLOEXEC | TimerfdFlags::NONBLOCK,
            )?;
            Ok(Self {
                // SAFETY: AsyncFd owns the descriptor, which stays open and
                // unchanged until deregistration and drop.
                fd: unsafe { AsyncFd::register_with_interest(fd, Interest::READABLE) }?,
                armed: None,
            })
        }

        pub(super) fn poll_until(
            &mut self,
            deadline: Instant,
            cx: &mut Context<'_>,
        ) -> Poll<std::io::Result<()>> {
            loop {
                let remaining = deadline.saturating_duration_since(Instant::now());
                if remaining.is_zero() {
                    return Poll::Ready(Ok(()));
                }
                if self.armed != Some(deadline) {
                    // Arming also discards an expiry of the previous deadline.
                    timerfd_settime(
                        self.fd.get_ref(),
                        TimerfdTimerFlags::empty(),
                        &Itimerspec {
                            it_interval: Default::default(),
                            it_value: remaining.try_into().map_err(|error| {
                                std::io::Error::new(std::io::ErrorKind::InvalidInput, error)
                            })?,
                        },
                    )?;
                    self.armed = Some(deadline);
                }
                let mut ready = ready!(self.fd.poll_read_ready(cx))?;
                match ready.try_io(|fd| {
                    let mut expirations = [0; 8];
                    match rustix::io::read(fd.get_ref(), &mut expirations) {
                        Ok(8) => Ok(()),
                        Ok(_) => Err(std::io::ErrorKind::UnexpectedEof.into()),
                        Err(error) => Err(error.into()),
                    }
                }) {
                    // Expired and disarmed. The loop decides whether the
                    // deadline has really passed, and arms again if not.
                    Ok(Ok(())) => self.armed = None,
                    Ok(Err(error)) if error.kind() == std::io::ErrorKind::Interrupted => {}
                    Ok(Err(error)) => return Poll::Ready(Err(error)),
                    // Stale readiness, now cleared: wait for the real expiry.
                    Err(_) => {}
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use futures::{FutureExt, future::poll_fn};
    use std::time::Duration;

    async fn sleep_until(timer: &mut DeadlineTimer, deadline: Instant) {
        poll_fn(|cx| timer.poll_until(deadline, cx)).await
    }

    #[test]
    fn expired_deadline_needs_no_runtime() {
        let mut timer = DeadlineTimer::default();
        assert!(
            sleep_until(&mut timer, Instant::now())
                .now_or_never()
                .is_some()
        );
    }

    #[tokio::test]
    async fn timer_does_not_fire_early() {
        let mut timer = DeadlineTimer::default();
        let deadline = Instant::now() + Duration::from_millis(20);
        assert!(sleep_until(&mut timer, deadline).now_or_never().is_none());
        tokio::time::timeout(Duration::from_secs(1), sleep_until(&mut timer, deadline))
            .await
            .unwrap();
        assert!(Instant::now() >= deadline);
    }

    #[tokio::test]
    async fn one_timer_follows_changing_deadlines() {
        let mut timer = DeadlineTimer::default();
        let later = Instant::now() + Duration::from_secs(60);
        assert!(sleep_until(&mut timer, later).now_or_never().is_none());
        // Sooner: the armed 60 s must not be what is waited for.
        let sooner = Instant::now() + Duration::from_millis(10);
        tokio::time::timeout(Duration::from_secs(1), sleep_until(&mut timer, sooner))
            .await
            .unwrap();
        assert!(Instant::now() >= sooner);
        // Later again, after an expiry nobody waited for: the stale expiry
        // of the short deadline must not end the long wait.
        let short = Instant::now() + Duration::from_millis(5);
        assert!(sleep_until(&mut timer, short).now_or_never().is_none());
        tokio::time::sleep(Duration::from_millis(20)).await;
        let later = Instant::now() + Duration::from_millis(50);
        assert!(sleep_until(&mut timer, later).now_or_never().is_none());
        tokio::time::timeout(Duration::from_secs(1), sleep_until(&mut timer, later))
            .await
            .unwrap();
        assert!(Instant::now() >= later);
    }

    #[cfg(target_os = "linux")]
    #[tokio::test]
    async fn native_timer_completes_without_the_fallback() {
        let mut timer = DeadlineTimer::default();
        let deadline = Instant::now() + Duration::from_millis(5);
        tokio::time::timeout(Duration::from_secs(1), sleep_until(&mut timer, deadline))
            .await
            .unwrap();
        assert!(Instant::now() >= deadline);
        assert!(timer.native.is_some() && timer.fallback.is_none());
    }
}
