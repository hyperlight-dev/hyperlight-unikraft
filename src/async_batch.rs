// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

use std::sync::{Arc, Mutex};

use hyperlight_common::flatbuffer_wrappers::{
    ExternalValueSource,
    function_call::{FunctionCall, FunctionCallType},
    function_types::{Bytes, ParameterValue, ReturnType},
};

use crate::{HostFunctionTable, async_calls, hostconsole, hostfs, hostnet};

pub(crate) const MAX_COUNT: usize = 64;

struct External<'a>(&'a [u8]);

impl ExternalValueSource for External<'_> {
    fn take_bytes(&mut self, length: usize) -> anyhow::Result<Vec<u8>> {
        anyhow::ensure!(length <= self.0.len(), "truncated batch argument");
        let (value, rest) = self.0.split_at(length);
        self.0 = rest;
        Ok(value.to_vec())
    }

    fn take_chunks(&mut self, length: usize) -> anyhow::Result<Vec<Bytes>> {
        Ok(vec![Bytes::from(self.take_bytes(length)?)])
    }

    fn finish(&mut self) -> anyhow::Result<()> {
        anyhow::ensure!(self.0.is_empty(), "trailing batch argument bytes");
        Ok(())
    }
}

enum Request {
    Host(String, Vec<u8>),
    Net(hostnet::AsyncRequest),
    Filesystem(hostfs::BatchOperation),
    Console(hostconsole::Request),
    Entropy(usize),
}

struct Batch {
    requests: Vec<Request>,
    cancelled: Vec<u64>,
}

fn take_u32(bytes: &mut &[u8]) -> anyhow::Result<usize> {
    anyhow::ensure!(bytes.len() >= 4, "truncated batch header");
    let (value, rest) = bytes.split_at(4);
    *bytes = rest;
    Ok(u32::from_le_bytes(value.try_into()?) as usize)
}

fn decode(mut bytes: &[u8], filesystem: &hostfs::BatchFunctions) -> anyhow::Result<Batch> {
    anyhow::ensure!(bytes.len() <= crate::HOST_CALL_MAX, "batch too large");
    anyhow::ensure!(take_u32(&mut bytes)? == 2, "unsupported batch version");
    let count = take_u32(&mut bytes)?;
    let cancel_count = take_u32(&mut bytes)?;
    anyhow::ensure!(
        count <= MAX_COUNT && cancel_count <= MAX_COUNT && count + cancel_count > 0,
        "invalid batch count"
    );
    let mut requests = Vec::with_capacity(count);
    for _ in 0..count {
        let length = take_u32(&mut bytes)?;
        let control = take_u32(&mut bytes)?;
        anyhow::ensure!(
            control <= length && length <= bytes.len(),
            "invalid batch length"
        );
        let (record, rest) = bytes.split_at(length);
        bytes = rest;
        let call = FunctionCall::decode(&record[..control], &mut External(&record[control..]))?;
        anyhow::ensure!(
            call.function_call_type() == FunctionCallType::Host
                && call.expected_return_type == ReturnType::VecBytes,
            "invalid batch call type"
        );
        let params = call.parameters.unwrap_or_default();
        let request = if call.function_name == "HostCall" {
            match params.as_slice() {
                [ParameterValue::String(name), ParameterValue::VecBytes(args)] => {
                    Request::Host(name.clone(), args.clone())
                }
                _ => anyhow::bail!("invalid batch HostCall arguments"),
            }
        } else if matches!(
            call.function_name.as_str(),
            "ReadStdin" | "HostWrite" | "HostWriteErr" | "ConsoleIsTerminal"
        ) {
            Request::Console(hostconsole::Request::decode(&call.function_name, params)?)
        } else if call.function_name == "GetRandomBytes" {
            match params.as_slice() {
                [ParameterValue::ULong(len)] if (1..=crate::RANDOM_BYTES_MAX).contains(len) => {
                    Request::Entropy(*len as usize)
                }
                _ => anyhow::bail!("invalid entropy request length"),
            }
        } else if let Some(prepare) = filesystem.get(call.function_name.as_str()) {
            Request::Filesystem(prepare(params)?)
        } else {
            Request::Net(hostnet::AsyncRequest::decode(&call.function_name, params)?)
        };
        requests.push(request);
    }
    anyhow::ensure!(
        bytes.len() == cancel_count * 8,
        "invalid cancellation records"
    );
    let mut cancelled = Vec::with_capacity(cancel_count);
    for bytes in bytes.as_chunks::<8>().0 {
        let id = u64::from_le_bytes(*bytes);
        anyhow::ensure!(
            id != 0 && !cancelled.contains(&id),
            "invalid cancellation ID"
        );
        cancelled.push(id);
    }
    Ok(Batch {
        requests,
        cancelled,
    })
}

pub(crate) struct HaltReport<'a> {
    pub ns: u64,
    pub flags: i32,
    pub status: i32,
    pub result: &'a [u8],
    pub batch: &'a [u8],
    pub ids: Vec<u64>,
    pub execution: u64,
    pub events: &'a [u8],
}

impl<'a> HaltReport<'a> {
    pub fn decode(mut bytes: &'a [u8]) -> anyhow::Result<Self> {
        anyhow::ensure!(bytes.len() <= crate::HOST_CALL_MAX, "halt report too large");
        anyhow::ensure!(
            take_u32(&mut bytes)? == 2,
            "unsupported halt report version"
        );
        anyhow::ensure!(bytes.len() >= 8, "truncated halt deadline");
        let ns = u64::from_le_bytes(bytes[..8].try_into()?);
        bytes = &bytes[8..];
        let flags = take_u32(&mut bytes)? as i32;
        let status = take_u32(&mut bytes)? as i32;
        anyhow::ensure!(
            flags == 0 || flags == crate::YIELD_CALL_STARTED || flags == crate::YIELD_CALL_DONE,
            "invalid halt flags"
        );
        let result_len = take_u32(&mut bytes)?;
        let batch_len = take_u32(&mut bytes)?;
        let count = take_u32(&mut bytes)?;
        anyhow::ensure!(bytes.len() >= 8, "truncated batch owner");
        let execution = u64::from_le_bytes(bytes[..8].try_into()?);
        bytes = &bytes[8..];
        let events_len = take_u32(&mut bytes)?;
        anyhow::ensure!(
            count <= MAX_COUNT
                && events_len <= MAX_COUNT * 24
                && events_len.is_multiple_of(24)
                && result_len <= bytes.len()
                && batch_len <= bytes.len() - result_len
                && bytes.len() - result_len - batch_len == count * 8 + events_len,
            "invalid halt report lengths"
        );
        anyhow::ensure!(
            flags == crate::YIELD_CALL_DONE || (result_len == 0 && status == 0),
            "result without call completion"
        );
        let (result, rest) = bytes.split_at(result_len);
        let (batch, rest) = rest.split_at(batch_len);
        let (ids, events) = rest.split_at(count * 8);
        if batch.is_empty() {
            anyhow::ensure!(count == 0, "IDs without submissions");
        } else {
            anyhow::ensure!(
                batch.len() >= 12 && u32::from_le_bytes(batch[4..8].try_into()?) as usize == count,
                "submission ID count mismatch"
            );
        }
        let ids = ids
            .as_chunks::<8>()
            .0
            .iter()
            .map(|id| u64::from_le_bytes(*id))
            .collect();
        Ok(Self {
            ns,
            flags,
            status,
            result,
            batch,
            ids,
            execution,
            events,
        })
    }
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn submit(
    bytes: &[u8],
    table: &HostFunctionTable,
    net: &Arc<hostnet::Net>,
    inbox: &Arc<Mutex<async_calls::Inbox>>,
    filesystem: &hostfs::BatchFunctions,
    console: &Arc<crate::Console>,
    profile: &Arc<crate::profile::Profile>,
    yielding: bool,
) -> anyhow::Result<Vec<u8>> {
    // Validate the entire batch and reserve capacity before any side effect.
    let Batch {
        requests,
        cancelled,
    } = decode(bytes, filesystem)?;
    {
        let mut inbox = inbox.lock().unwrap();
        inbox
            .check_capacity_after_cancel(requests.len(), &cancelled)
            .map_err(anyhow::Error::msg)?;
        for id in cancelled {
            inbox.cancel(id);
        }
    }
    let mut ids = Vec::with_capacity(requests.len() * 12);
    for request in requests {
        let network = matches!(request, Request::Net(_));
        let reply = match request {
            Request::Host(name, args) => crate::dispatch_host_call(table, inbox, &name, &args),
            Request::Net(request) => match request {
                hostnet::AsyncRequest::Socket(_) => net.async_reply(request, inbox, profile),
                _ => profile.time(request.profile_label(), || {
                    net.async_reply(request, inbox, profile)
                }),
            },
            Request::Filesystem(operation) => {
                let id = inbox
                    .lock()
                    .unwrap()
                    .submit_fallible_reply(operation)
                    .map_err(anyhow::Error::msg)?;
                ids.extend_from_slice(&id.to_le_bytes());
                ids.extend_from_slice(&0i32.to_le_bytes());
                continue;
            }
            Request::Console(request) => {
                let id = request.submit(console, inbox, profile)?;
                ids.extend_from_slice(&id.to_le_bytes());
                ids.extend_from_slice(&0i32.to_le_bytes());
                continue;
            }
            Request::Entropy(len) => {
                let profile = profile.clone();
                let id = inbox
                    .lock()
                    .unwrap()
                    .submit_fallible_reply(async move {
                        tokio::task::spawn_blocking(move || {
                            profile.time("batch GetRandomBytes", || {
                                let mut reply = vec![crate::HOST_CALL_OK; len + 1];
                                getrandom::fill(&mut reply[1..]).map_err(std::io::Error::other)?;
                                Ok(reply)
                            })
                        })
                        .await
                        .map_err(std::io::Error::other)?
                    })
                    .map_err(anyhow::Error::msg)?;
                ids.extend_from_slice(&id.to_le_bytes());
                ids.extend_from_slice(&0i32.to_le_bytes());
                continue;
            }
        };
        if !yielding && network && reply.len() == 5 && reply[0] == 0 {
            ids.extend_from_slice(&0u64.to_le_bytes());
            ids.extend_from_slice(&reply[1..]);
            continue;
        }
        let id = if reply.first() == Some(&2) {
            anyhow::ensure!(reply.len() == 9, "invalid pending batch reply");
            u64::from_le_bytes(reply[1..].try_into()?)
        } else {
            inbox
                .lock()
                .unwrap()
                .submit_reply(async move { reply })
                .map_err(anyhow::Error::msg)?
        };
        #[cfg(feature = "command")]
        if network {
            inbox.lock().unwrap().mark_resource_bound(id);
        }
        ids.extend_from_slice(&id.to_le_bytes());
        ids.extend_from_slice(&0i32.to_le_bytes());
    }
    Ok(ids)
}

#[cfg(test)]
mod tests {
    use super::*;
    use hyperlight_common::transport::{EncodedMessage, ExternalValues, MsgKind};

    #[test]
    fn halt_report_validates_lengths_flags_and_submission_ids() {
        let payload = batch(vec![record("net_wait_async")], &[]);
        let mut bytes = 2u32.to_le_bytes().to_vec();
        bytes.extend_from_slice(&123u64.to_le_bytes());
        bytes.extend_from_slice(&crate::YIELD_CALL_DONE.to_le_bytes());
        bytes.extend_from_slice(&7i32.to_le_bytes());
        bytes.extend_from_slice(&3u32.to_le_bytes());
        bytes.extend_from_slice(&(payload.len() as u32).to_le_bytes());
        bytes.extend_from_slice(&1u32.to_le_bytes());
        bytes.extend_from_slice(&42u64.to_le_bytes());
        bytes.extend_from_slice(&24u32.to_le_bytes());
        bytes.extend_from_slice(b"abc");
        bytes.extend_from_slice(&payload);
        bytes.extend_from_slice(&(async_calls::GUEST_ID_BIT + 1).to_le_bytes());
        bytes.extend_from_slice(&[0; 24]);
        let report = HaltReport::decode(&bytes).unwrap();
        assert_eq!(
            (report.ns, report.flags, report.status),
            (123, crate::YIELD_CALL_DONE, 7)
        );
        assert_eq!(report.result, b"abc");
        assert_eq!(report.batch, payload);
        assert_eq!(report.ids, vec![async_calls::GUEST_ID_BIT + 1]);
        assert_eq!(report.execution, 42);
        assert_eq!(report.events, &[0; 24]);
        for end in 0..bytes.len() {
            assert!(HaltReport::decode(&bytes[..end]).is_err());
        }
        for (offset, value) in [
            (0, 1),
            (12, 0),
            (12, 3),
            (20, u32::MAX),
            (24, u32::MAX),
            (28, 0),
            (28, 65),
            (40, 23),
            (40, u32::MAX),
        ] {
            let mut bad = bytes.clone();
            bad[offset..offset + 4].copy_from_slice(&value.to_le_bytes());
            assert!(HaltReport::decode(&bad).is_err());
        }
        bytes.push(0);
        assert!(HaltReport::decode(&bytes).is_err());
    }

    fn record_with_params(name: &str, params: Vec<ParameterValue>) -> Vec<u8> {
        let call = FunctionCall::new(
            name.into(),
            Some(params),
            FunctionCallType::Host,
            ReturnType::VecBytes,
        );
        let mut control = Vec::new();
        let mut external = ExternalValues::new();
        let control = call.encode(&mut control, &mut external).unwrap();
        let message = EncodedMessage::new(MsgKind::Request, 1, control, external).unwrap();
        let payload: Vec<_> = control
            .iter()
            .copied()
            .chain(message.external_chunks().flatten().copied())
            .collect();
        let mut record = (payload.len() as u32).to_le_bytes().to_vec();
        record.extend_from_slice(&(control.len() as u32).to_le_bytes());
        record.extend_from_slice(&payload);
        record
    }

    fn record(name: &str) -> Vec<u8> {
        record_with_params(name, vec![])
    }

    fn batch(records: Vec<Vec<u8>>, cancelled: &[u64]) -> Vec<u8> {
        let mut bytes = 2u32.to_le_bytes().to_vec();
        bytes.extend_from_slice(&(records.len() as u32).to_le_bytes());
        bytes.extend_from_slice(&(cancelled.len() as u32).to_le_bytes());
        for record in records {
            bytes.extend(record);
        }
        for id in cancelled {
            bytes.extend_from_slice(&id.to_le_bytes());
        }
        bytes
    }

    #[test]
    fn malformed_or_unapproved_requests_do_not_partially_submit() {
        let table = Arc::default();
        let net = Arc::new(hostnet::Net::disabled());
        let inbox = Arc::new(Mutex::new(async_calls::Inbox::default()));
        inbox.lock().unwrap().negotiated = true;
        let mut batch = batch(vec![record("net_wait_async"), record("net_close")], &[]);
        assert!(
            submit(
                &batch,
                &table,
                &net,
                &inbox,
                &hostfs::BatchFunctions::new(),
                &Arc::new(crate::Console::new(1024, false, false)),
                &crate::profile::Profile::new(),
                false
            )
            .is_err()
        );
        assert!(!inbox.lock().unwrap().is_pending());
        batch.truncate(batch.len() - 1);
        assert!(decode(&batch, &hostfs::BatchFunctions::new()).is_err());
    }

    #[test]
    fn yielding_batches_turn_immediate_network_results_into_completions() {
        let table = Arc::default();
        let net = Arc::new(hostnet::Net::disabled());
        let filesystem = hostfs::BatchFunctions::new();
        let profile = crate::profile::Profile::new();
        let batch = batch(vec![record("net_wait_async")], &[]);
        for yielding in [false, true] {
            let inbox = Arc::new(Mutex::new(async_calls::Inbox::default()));
            inbox.lock().unwrap().negotiated = true;
            let reply = submit(
                &batch,
                &table,
                &net,
                &inbox,
                &filesystem,
                &Arc::new(crate::Console::new(1024, false, false)),
                &profile,
                yielding,
            )
            .unwrap();
            assert_eq!(reply.len(), 12);
            let id = u64::from_le_bytes(reply[..8].try_into().unwrap());
            assert_eq!(id != 0, yielding);
            assert_eq!(inbox.lock().unwrap().is_pending(), yielding);
        }
    }

    #[test]
    fn batch_capacity_is_checked_before_submission() {
        let table = Arc::default();
        let net = Arc::new(hostnet::Net::disabled());
        let inbox = Arc::new(Mutex::new(async_calls::Inbox::default()));
        inbox.lock().unwrap().negotiated = true;
        for _ in 0..1023 {
            inbox
                .lock()
                .unwrap()
                .submit_reply(std::future::pending())
                .unwrap();
        }
        let batch = batch(
            vec![record("net_wait_async"), record("net_wait_async")],
            &[],
        );
        assert!(
            submit(
                &batch,
                &table,
                &net,
                &inbox,
                &hostfs::BatchFunctions::new(),
                &Arc::new(crate::Console::new(1024, false, false)),
                &crate::profile::Profile::new(),
                false
            )
            .is_err()
        );
        assert!(inbox.lock().unwrap().check_capacity(1).is_ok());
    }

    #[tokio::test]
    async fn sync_calls_are_lazy_and_cancelled_before_polling() {
        use futures::{FutureExt, future::poll_fn};
        use std::sync::atomic::{AtomicUsize, Ordering};

        let called = Arc::new(AtomicUsize::new(0));
        let seen = called.clone();
        let table = Arc::new(std::collections::BTreeMap::from([(
            "sync".into(),
            crate::RegisteredHostFunction::Sync(Arc::new(move |_| {
                seen.fetch_add(1, Ordering::Relaxed);
                Ok("done".into())
            })),
        )]));
        let mut engine = async_calls::PendingCalls::default();
        engine.inbox.lock().unwrap().negotiated = true;
        let net = Arc::new(hostnet::Net::disabled());
        let filesystem = hostfs::BatchFunctions::new();
        let console = Arc::new(crate::Console::new(1024, false, false));
        let profile = crate::profile::Profile::new();
        let request = || {
            record_with_params(
                "HostCall",
                vec![
                    ParameterValue::String("sync".into()),
                    ParameterValue::VecBytes(vec![]),
                ],
            )
        };
        let ids = submit(
            &batch(vec![request()], &[]),
            &table,
            &net,
            &engine.inbox,
            &filesystem,
            &console,
            &profile,
            true,
        )
        .unwrap();
        let id = u64::from_le_bytes(ids[..8].try_into().unwrap());
        assert_eq!(called.load(Ordering::Relaxed), 0);
        let reply = submit(
            &batch(vec![], &[id]),
            &table,
            &net,
            &engine.inbox,
            &filesystem,
            &console,
            &profile,
            true,
        )
        .unwrap();
        assert!(reply.is_empty());
        assert!(poll_fn(|cx| engine.poll_batch(cx)).now_or_never().is_none());
        assert_eq!(called.load(Ordering::Relaxed), 0);
        submit(
            &batch(vec![request()], &[]),
            &table,
            &net,
            &engine.inbox,
            &filesystem,
            &console,
            &profile,
            true,
        )
        .unwrap();
        assert_eq!(
            poll_fn(|cx| engine.poll_batch(cx)).await.unwrap(),
            async_calls::Wake::Calls
        );
        assert_eq!(called.load(Ordering::Relaxed), 1);
        assert!(engine.take_batch().ends_with(b"\0done"));
    }

    #[test]
    fn cancellations_are_validated_before_effects_and_release_batch_capacity() {
        let table = Arc::default();
        let net = Arc::new(hostnet::Net::disabled());
        let inbox = Arc::new(Mutex::new(async_calls::Inbox::default()));
        let filesystem = hostfs::BatchFunctions::new();
        let console = Arc::new(crate::Console::new(1024, false, false));
        let profile = crate::profile::Profile::new();
        inbox.lock().unwrap().negotiated = true;
        let mut ids = vec![];
        for _ in 0..1024 {
            ids.push(
                inbox
                    .lock()
                    .unwrap()
                    .submit_reply(std::future::pending())
                    .unwrap(),
            );
        }
        for bad in [
            batch(vec![record("net_close")], &[ids[0]]),
            batch(vec![], &[ids[0], ids[0]]),
            batch(vec![], &[0]),
        ] {
            assert!(
                submit(
                    &bad,
                    &table,
                    &net,
                    &inbox,
                    &filesystem,
                    &console,
                    &profile,
                    true,
                )
                .is_err()
            );
            assert!(inbox.lock().unwrap().check_capacity(1).is_err());
        }
        submit(
            &batch(vec![record("net_wait_async")], &ids[..64]),
            &table,
            &net,
            &inbox,
            &filesystem,
            &console,
            &profile,
            true,
        )
        .unwrap();
        assert!(inbox.lock().unwrap().check_capacity(63).is_ok());
        assert!(inbox.lock().unwrap().check_capacity(64).is_err());
    }

    #[tokio::test]
    async fn platform_queries_return_typed_completions() {
        use futures::future::poll_fn;

        let mut engine = async_calls::PendingCalls::default();
        engine.inbox.lock().unwrap().negotiated = true;
        let requests = batch(
            vec![
                record_with_params("ConsoleIsTerminal", vec![ParameterValue::Int(1)]),
                record_with_params("GetRandomBytes", vec![ParameterValue::ULong(256)]),
                record_with_params("GetRandomBytes", vec![ParameterValue::ULong(256)]),
            ],
            &[],
        );
        let ids = submit(
            &requests,
            &Arc::default(),
            &Arc::new(hostnet::Net::disabled()),
            &engine.inbox,
            &hostfs::BatchFunctions::new(),
            &Arc::new(crate::Console::new(1024, false, false)),
            &crate::profile::Profile::new(),
            true,
        )
        .unwrap();
        let mut replies = std::collections::BTreeMap::new();
        while engine.is_pending() {
            poll_fn(|cx| engine.poll_batch(cx)).await.unwrap();
            let bytes = engine.take_batch();
            let mut remaining = &bytes[8..];
            while !remaining.is_empty() {
                let id = u64::from_le_bytes(remaining[..8].try_into().unwrap());
                remaining = &remaining[8..];
                let len = take_u32(&mut remaining).unwrap();
                replies.insert(id, remaining[..len].to_vec());
                remaining = &remaining[len..];
            }
            engine.delivered();
        }
        let ids: Vec<_> = ids
            .as_chunks::<12>()
            .0
            .iter()
            .map(|id| u64::from_le_bytes(id[..8].try_into().unwrap()))
            .collect();
        assert_eq!(replies[&ids[0]], vec![0; 5]);
        for id in &ids[1..] {
            assert_eq!(replies[id].len(), 257);
            assert_eq!(replies[id][0], crate::HOST_CALL_OK);
        }
        assert_ne!(replies[&ids[1]], replies[&ids[2]]);
        for params in [vec![], vec![ParameterValue::ULong(4097)]] {
            assert!(
                decode(
                    &batch(vec![record_with_params("GetRandomBytes", params)], &[]),
                    &hostfs::BatchFunctions::new(),
                )
                .is_err()
            );
        }
    }
}
