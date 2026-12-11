// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

use std::collections::VecDeque;
use std::io::{self, Read};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex, OnceLock, mpsc};

use futures::channel::oneshot;
use futures::future::{BoxFuture, FutureExt, Shared};
use hyperlight_host::func::{ParameterTuple, ParameterValue};

use crate::{Console, Stream, async_calls, profile::Profile};

type OutputFuture = Shared<BoxFuture<'static, Result<i32, Arc<io::Error>>>>;

struct Output {
    reply: OutputFuture,
    cancelled: Arc<AtomicBool>,
}

#[derive(Default)]
pub(crate) struct OutputQueue(Mutex<Option<OutputFuture>>);

impl OutputQueue {
    pub(crate) fn clear(&self) {
        self.0.lock().unwrap().take();
    }

    fn write(
        &self,
        console: &Arc<Console>,
        stream: Stream,
        bytes: Vec<u8>,
        profile: Arc<Profile>,
    ) -> Output {
        let mut tail = self.0.lock().unwrap();
        let previous = tail.take();
        let console = Arc::downgrade(console);
        let cancelled = Arc::new(AtomicBool::new(false));
        let skip = cancelled.clone();
        let next = async move {
            if let Some(previous) = previous {
                previous.await?;
            }
            if skip.load(Ordering::Relaxed) {
                return Ok(0);
            }

            let console = console
                .upgrade()
                .ok_or_else(|| Arc::new(io::Error::other("console closed")))?;
            let echo = console.echo;
            let write = move || {
                if skip.load(Ordering::Relaxed) {
                    return 0;
                }
                profile.time(
                    match stream {
                        Stream::Out => "batch HostWrite",
                        Stream::Err => "batch HostWriteErr",
                    },
                    || {
                        let written = bytes.len() as i32;
                        console.write(stream, bytes);
                        written
                    },
                )
            };
            // Capture-only writes are bounded memory work, not blocking I/O.
            if echo {
                tokio::task::spawn_blocking(write)
                    .await
                    .map_err(|error| Arc::new(io::Error::other(error)))
            } else {
                Ok(write())
            }
        }
        .boxed()
        .shared();
        *tail = Some(next.clone());
        Output {
            reply: next,
            cancelled,
        }
    }
}

struct InputChunk {
    bytes: Vec<u8>,
    returned: Arc<Mutex<VecDeque<Vec<u8>>>>,
    acknowledged: mpsc::Sender<()>,
}

impl Drop for InputChunk {
    fn drop(&mut self) {
        if !self.bytes.is_empty() {
            self.returned
                .lock()
                .unwrap()
                .push_front(std::mem::take(&mut self.bytes));
        }
        let _ = self.acknowledged.send(());
    }
}

struct ReadRequest {
    len: usize,
    reply: oneshot::Sender<io::Result<InputChunk>>,
}

struct Input {
    requests: mpsc::Sender<ReadRequest>,
}

impl Input {
    fn start(mut reader: impl Read + Send + 'static) -> io::Result<Self> {
        let (requests, receive) = mpsc::channel::<ReadRequest>();
        let returned = Arc::new(Mutex::new(VecDeque::<Vec<u8>>::new()));
        // A single process-wide, demand-driven reader. An OS stdin read cannot
        // be cancelled portably; it must not pin a Tokio runtime at shutdown.
        std::thread::Builder::new()
            .name("hluk-stdin".into())
            .spawn(move || {
                for request in receive {
                    if request.reply.is_canceled() {
                        continue;
                    }
                    let buffered = returned.lock().unwrap().pop_front();
                    let result = if let Some(mut bytes) = buffered {
                        if bytes.len() > request.len {
                            let rest = bytes.split_off(request.len);
                            returned.lock().unwrap().push_front(rest);
                        }
                        Ok(bytes)
                    } else {
                        let mut bytes = vec![0; request.len];
                        loop {
                            match reader.read(&mut bytes) {
                                Ok(n) => {
                                    bytes.truncate(n);
                                    break Ok(bytes);
                                }
                                Err(error) if error.kind() == io::ErrorKind::Interrupted => {
                                    continue;
                                }
                                Err(error) => break Err(error),
                            }
                        }
                    };
                    let (acknowledged, ack) = mpsc::channel();
                    let _ = request.reply.send(result.map(|bytes| InputChunk {
                        bytes,
                        returned: returned.clone(),
                        acknowledged,
                    }));
                    // Do not read ahead of an undelivered chunk or its cancellation.
                    let _ = ack.recv();
                }
            })?;
        Ok(Self { requests })
    }

    async fn read(&self, len: usize) -> io::Result<InputChunk> {
        let (reply, receive) = oneshot::channel();
        self.requests
            .send(ReadRequest { len, reply })
            .map_err(|_| io::Error::other("stdin reader stopped"))?;
        receive
            .await
            .map_err(|_| io::Error::other("stdin reader stopped"))?
    }
}

fn input() -> io::Result<&'static Input> {
    static INPUT: OnceLock<io::Result<Input>> = OnceLock::new();
    INPUT
        .get_or_init(|| Input::start(io::stdin()))
        .as_ref()
        .map_err(|error| io::Error::other(error.to_string()))
}

pub(crate) enum Request {
    Read(usize),
    Write(Stream, Vec<u8>),
    Terminal(i32),
}

pub(crate) fn is_terminal(console: &Console, stream: i32) -> i32 {
    use std::io::IsTerminal;
    i32::from(
        console.echo
            && console.terminal.load(Ordering::Relaxed)
            && match stream {
                0 => io::stdin().is_terminal() && io::stdout().is_terminal(),
                1 => io::stderr().is_terminal(),
                _ => false,
            },
    )
}

impl Request {
    pub(crate) fn decode(name: &str, params: Vec<ParameterValue>) -> anyhow::Result<Self> {
        match name {
            "ConsoleIsTerminal" => {
                let (stream,) = <(i32,)>::from_value(params)?;
                anyhow::ensure!((0..=1).contains(&stream), "invalid terminal stream");
                Ok(Self::Terminal(stream))
            }
            "ReadStdin" => {
                let (len,) = <(i32,)>::from_value(params)?;
                anyhow::ensure!((1..=4096).contains(&len), "invalid stdin read length");
                Ok(Self::Read(len as usize))
            }
            "HostWrite" | "HostWriteErr" => {
                let (bytes,) = <(Vec<u8>,)>::from_value(params)?;
                Ok(Self::Write(
                    if name == "HostWrite" {
                        Stream::Out
                    } else {
                        Stream::Err
                    },
                    bytes,
                ))
            }
            _ => anyhow::bail!("unsupported console operation"),
        }
    }

    pub(crate) fn submit(
        self,
        console: &Arc<Console>,
        inbox: &Arc<Mutex<async_calls::Inbox>>,
        profile: &Arc<Profile>,
    ) -> anyhow::Result<u64> {
        match self {
            Self::Terminal(stream) => {
                let console = console.clone();
                let profile = profile.clone();
                inbox
                    .lock()
                    .unwrap()
                    .submit_reply(async move {
                        profile.time("batch ConsoleIsTerminal", || {
                            let mut reply = vec![crate::HOST_CALL_OK];
                            reply.extend_from_slice(&is_terminal(&console, stream).to_le_bytes());
                            reply
                        })
                    })
                    .map_err(anyhow::Error::msg)
            }
            Self::Write(stream, bytes) => {
                let mut inbox = inbox.lock().unwrap();
                let output = inbox
                    .console_output
                    .write(console, stream, bytes, profile.clone());
                inbox
                    .submit_tracked_reply(
                        async move {
                            let count = output
                                .reply
                                .await
                                .map_err(|error| io::Error::other(error.to_string()))?;
                            let mut reply = vec![crate::HOST_CALL_OK];
                            reply.extend_from_slice(&count.to_le_bytes());
                            Ok(reply)
                        },
                        move || output.cancelled.store(true, Ordering::Relaxed),
                        || {},
                    )
                    .map_err(anyhow::Error::msg)
            }
            Self::Read(len) => submit_read(async move { input()?.read(len).await }, inbox, profile),
        }
    }
}

fn submit_read(
    read: impl std::future::Future<Output = io::Result<InputChunk>> + Send + 'static,
    inbox: &Arc<Mutex<async_calls::Inbox>>,
    profile: &Arc<Profile>,
) -> anyhow::Result<u64> {
    let slot = Arc::new(Mutex::new(None::<InputChunk>));
    let ready = slot.clone();
    let cancelled = slot.clone();
    let profile = profile.clone();
    let mut inbox = inbox.lock().unwrap();
    let id = inbox
        .submit_tracked_reply(
            async move {
                let chunk = read.await?;
                let reply = profile.time("batch ReadStdin", || {
                    let mut reply = vec![crate::HOST_CALL_OK];
                    reply.extend_from_slice(&(chunk.bytes.len() as i32).to_le_bytes());
                    reply.extend_from_slice(&chunk.bytes);
                    reply
                });
                *ready.lock().unwrap() = Some(chunk);
                Ok(reply)
            },
            move || {
                cancelled.lock().unwrap().take();
            },
            move || {
                if let Some(mut chunk) = slot.lock().unwrap().take() {
                    chunk.bytes.clear();
                }
            },
        )
        .map_err(anyhow::Error::msg)?;
    // Cancellation returns the input lease; a snapshot must not replay its bytes.
    #[cfg(feature = "command")]
    inbox.mark_resource_bound(id);
    Ok(id)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn console_writes_are_driven_only_by_their_own_inbox() {
        for cancel in [false, true] {
            let console = Arc::new(Console::new(1024, false, false));
            let mut first = async_calls::PendingCalls::default();
            let mut second = async_calls::PendingCalls::default();
            first.inbox.lock().unwrap().negotiated = true;
            second.inbox.lock().unwrap().negotiated = true;
            for bytes in [b"first".to_vec(), b"-last".to_vec()] {
                Request::Write(Stream::Out, bytes)
                    .submit(&console, &first.inbox, &Profile::new())
                    .unwrap();
            }
            Request::Write(Stream::Err, b"second".to_vec())
                .submit(&console, &second.inbox, &Profile::new())
                .unwrap();
            futures::future::poll_fn(|cx| second.poll_batch(cx))
                .await
                .unwrap();
            second.delivered();
            assert_eq!(console.output.lock().unwrap().text, "second");
            if cancel {
                first.clear();
            } else {
                futures::future::poll_fn(|cx| first.poll_batch(cx))
                    .await
                    .unwrap();
                first.delivered();
            }
            Request::Write(Stream::Err, b"-done".to_vec())
                .submit(&console, &second.inbox, &Profile::new())
                .unwrap();
            futures::future::poll_fn(|cx| second.poll_batch(cx))
                .await
                .unwrap();
            second.delivered();
            assert_eq!(
                console.output.lock().unwrap().text,
                if cancel {
                    "second-done"
                } else {
                    "secondfirst-last-done"
                }
            );
        }
    }

    #[tokio::test]
    async fn cancelled_output_is_not_replayed_by_its_successor() {
        let console = Arc::new(Console::new(1024, false, false));
        let mut engine = async_calls::PendingCalls::default();
        engine.inbox.lock().unwrap().negotiated = true;
        Request::Write(Stream::Out, b"first".to_vec())
            .submit(&console, &engine.inbox, &Profile::new())
            .unwrap();
        let cancelled = Request::Write(Stream::Out, b"cancelled".to_vec())
            .submit(&console, &engine.inbox, &Profile::new())
            .unwrap();
        Request::Write(Stream::Err, b"last".to_vec())
            .submit(&console, &engine.inbox, &Profile::new())
            .unwrap();
        engine.inbox.lock().unwrap().cancel(cancelled);
        futures::future::poll_fn(|cx| engine.poll_batch(cx))
            .await
            .unwrap();
        engine.delivered();
        assert_eq!(console.output.lock().unwrap().text, "firstlast");
    }

    #[tokio::test]
    async fn output_keeps_submission_order_when_polled_backwards() {
        let console = Arc::new(Console::new(1024, false, false));
        let queue = OutputQueue::default();
        let first = queue.write(&console, Stream::Out, b"first".to_vec(), Profile::new());
        let last = queue.write(&console, Stream::Err, b"last".to_vec(), Profile::new());
        assert_eq!(last.reply.await.unwrap(), 4);
        assert_eq!(first.reply.await.unwrap(), 5);
        assert_eq!(console.output.lock().unwrap().text, "firstlast");
        assert_eq!(console.stderr.lock().unwrap().text, "last");
    }

    #[tokio::test]
    async fn restore_does_not_replay_unpolled_output() {
        let console = Arc::new(Console::new(1024, false, false));
        let mut engine = async_calls::PendingCalls::default();
        engine.inbox.lock().unwrap().negotiated = true;
        Request::Write(Stream::Out, b"old".to_vec())
            .submit(&console, &engine.inbox, &Profile::new())
            .unwrap();
        engine.clear();
        console.forget();
        Request::Write(Stream::Out, b"new".to_vec())
            .submit(&console, &engine.inbox, &Profile::new())
            .unwrap();
        futures::future::poll_fn(|cx| engine.poll_batch(cx))
            .await
            .unwrap();
        engine.delivered();
        assert_eq!(console.output.lock().unwrap().text, "new");
    }

    #[tokio::test]
    async fn cancelled_input_is_returned_before_another_read() {
        let input = Input::start(io::Cursor::new(b"abcdef".to_vec())).unwrap();
        let first = input.read(4).await.unwrap();
        let mut second = Box::pin(input.read(2));
        assert!(second.as_mut().now_or_never().is_none());
        drop(first);
        let mut next = second.await.unwrap();
        assert_eq!(next.bytes, b"ab");
        next.bytes.clear();
        drop(next);
        let mut next = input.read(4).await.unwrap();
        assert_eq!(next.bytes, b"cd");
        next.bytes.clear();
        drop(next);
        let mut next = input.read(4).await.unwrap();
        assert_eq!(next.bytes, b"ef");
        next.bytes.clear();
        drop(next);
        assert!(input.read(4).await.unwrap().bytes.is_empty());
    }

    #[cfg(feature = "command")]
    #[tokio::test]
    async fn parked_console_reads_do_not_replay_returned_input() {
        for delivered in [false, true] {
            let input = Arc::new(Input::start(io::Cursor::new(b"abcdef".to_vec())).unwrap());
            let reader = input.clone();
            let mut engine = async_calls::PendingCalls::default();
            engine.inbox.lock().unwrap().negotiated = true;
            submit_read(
                async move { reader.read(3).await },
                &engine.inbox,
                &Profile::new(),
            )
            .unwrap();
            futures::future::poll_fn(|cx| engine.poll_batch(cx))
                .await
                .unwrap();
            assert!(
                async_calls::batch_records(&engine.snapshot_batch())
                    .next()
                    .is_none()
            );
            if delivered {
                engine.delivered();
            } else {
                assert!(
                    async_calls::batch_records(&engine.suspend())
                        .next()
                        .is_none()
                );
            }
            let mut next = input.read(3).await.unwrap();
            assert_eq!(next.bytes, if delivered { b"def" } else { b"abc" });
            next.bytes.clear();
        }
    }
}
