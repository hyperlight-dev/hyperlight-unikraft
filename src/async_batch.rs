// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

use std::sync::{Arc, Mutex};

use hyperlight_common::flatbuffer_wrappers::{
    ExternalValueSource,
    function_call::{FunctionCall, FunctionCallType},
    function_types::{Bytes, ParameterValue, ReturnType},
};

use crate::{HostFunctionTable, RegisteredHostFunction, async_calls, hostnet};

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
}

fn take_u32(bytes: &mut &[u8]) -> anyhow::Result<usize> {
    anyhow::ensure!(bytes.len() >= 4, "truncated batch header");
    let (value, rest) = bytes.split_at(4);
    *bytes = rest;
    Ok(u32::from_le_bytes(value.try_into()?) as usize)
}

fn decode(mut bytes: &[u8], table: &HostFunctionTable) -> anyhow::Result<Vec<Request>> {
    anyhow::ensure!(bytes.len() <= crate::HOST_CALL_MAX, "batch too large");
    anyhow::ensure!(take_u32(&mut bytes)? == 1, "unsupported batch version");
    let count = take_u32(&mut bytes)?;
    anyhow::ensure!((1..=MAX_COUNT).contains(&count), "invalid batch count");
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
                [ParameterValue::String(name), ParameterValue::VecBytes(args)]
                    if !name.is_empty()
                        && matches!(table.get(name), Some(RegisteredHostFunction::Async(_))) =>
                {
                    Request::Host(name.clone(), args.clone())
                }
                _ => anyhow::bail!("batch HostCall must name an asynchronous handler"),
            }
        } else {
            Request::Net(hostnet::AsyncRequest::decode(&call.function_name, params)?)
        };
        requests.push(request);
    }
    anyhow::ensure!(bytes.is_empty(), "trailing batch records");
    Ok(requests)
}

pub(crate) fn names(table: &HostFunctionTable) -> anyhow::Result<Vec<u8>> {
    let mut bytes = 1u32.to_le_bytes().to_vec();
    for (name, function) in table.iter() {
        if !name.is_empty() && matches!(function, RegisteredHostFunction::Async(_)) {
            let length = u32::try_from(name.len())?;
            anyhow::ensure!(
                bytes.len() + 4 + name.len() <= crate::HOST_CALL_MAX,
                "asynchronous function names exceed the guest buffer"
            );
            bytes.extend_from_slice(&length.to_le_bytes());
            bytes.extend_from_slice(name.as_bytes());
        }
    }
    Ok(bytes)
}

pub(crate) fn submit(
    bytes: &[u8],
    table: &HostFunctionTable,
    net: &Arc<hostnet::Net>,
    inbox: &Arc<Mutex<async_calls::Inbox>>,
    profile: &crate::profile::Profile,
) -> anyhow::Result<Vec<u8>> {
    // Validate the entire batch and reserve capacity before any network side effect.
    let requests = decode(bytes, table)?;
    inbox
        .lock()
        .unwrap()
        .check_capacity(requests.len())
        .map_err(anyhow::Error::msg)?;
    let mut ids = Vec::with_capacity(requests.len() * 12);
    for request in requests {
        let network = matches!(request, Request::Net(_));
        let reply = match request {
            Request::Host(name, args) => crate::dispatch_host_call(table, inbox, &name, &args),
            Request::Net(request) => {
                profile.time(request.profile_label(), || net.async_reply(request, inbox))
            }
        };
        if network && reply.len() == 5 && reply[0] == 0 {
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
        ids.extend_from_slice(&id.to_le_bytes());
        ids.extend_from_slice(&0i32.to_le_bytes());
    }
    Ok(ids)
}

#[cfg(test)]
mod tests {
    use super::*;
    use hyperlight_common::transport::{EncodedMessage, ExternalValues, MsgKind};

    fn record(name: &str) -> Vec<u8> {
        let call = FunctionCall::new(
            name.into(),
            None,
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

    #[test]
    fn malformed_or_unapproved_requests_do_not_partially_submit() {
        let table = Arc::default();
        let net = Arc::new(hostnet::Net::disabled());
        let inbox = Arc::new(Mutex::new(async_calls::Inbox::default()));
        inbox.lock().unwrap().negotiated = true;
        let mut batch = 1u32.to_le_bytes().to_vec();
        batch.extend_from_slice(&2u32.to_le_bytes());
        batch.extend(record("net_wait_async"));
        batch.extend(record("net_close"));
        assert!(
            submit(
                &batch,
                &table,
                &net,
                &inbox,
                &crate::profile::Profile::new()
            )
            .is_err()
        );
        assert!(!inbox.lock().unwrap().is_pending());
        batch.truncate(batch.len() - 1);
        assert!(decode(&batch, &table).is_err());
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
        let mut batch = 1u32.to_le_bytes().to_vec();
        batch.extend_from_slice(&2u32.to_le_bytes());
        batch.extend(record("net_wait_async"));
        batch.extend(record("net_wait_async"));
        assert!(
            submit(
                &batch,
                &table,
                &net,
                &inbox,
                &crate::profile::Profile::new()
            )
            .is_err()
        );
        assert!(inbox.lock().unwrap().check_capacity(1).is_ok());
    }
}
