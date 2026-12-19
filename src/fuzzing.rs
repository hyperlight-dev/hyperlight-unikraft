// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

//! What the fuzz targets in `fuzz/` drive: the `fs_*` and `net_*` host
//! functions, called as Hyperlight calls them for a guest, and the DNS
//! parsers the network policy reads guest and resolver messages with.
//! Behind the `fuzzing` feature, and not a stable API.
//!
//! A guest's host call reaches Hyperlight as a Postcard message, which
//! hyperlight-common decodes (and Hyperlight's own fuzz targets fuzz) into
//! the function's name and a list of [`ParameterValue`]s.  Hyperlight
//! then looks the function up by name and converts the list to the
//! function's parameter types, refusing a list of the wrong length or
//! types.  [`HostCalls::call`] starts from that list and does the same,
//! so every value a guest can put in one reaches the handlers here as it
//! would in a sandbox, with no VM in the way.

use std::collections::HashMap;
use std::net::{IpAddr, SocketAddr};
use std::sync::{Arc, Mutex};
use std::time::Duration;

use hyperlight_host::func::{
    HostFunction, ParameterTuple, ParameterType, ParameterValue, Registerable, ReturnValue,
    SupportedReturnType,
};
use hyperlight_host::new_error;

use crate::{
    ListenPorts, Mount, NetworkPolicy,
    async_calls::{PendingCalls, Wake},
    hostfs, hostnet, net_policy, profile,
};

/// The longest reply one host call carries, which every reply must fit.
pub const HOST_CALL_MAX: usize = crate::HOST_CALL_MAX;

/// The most bytes `fs_read_bytes` reads in one call.
pub const FS_CHUNK: usize = hostfs::CHUNK;

type Call = dyn Fn(Vec<ParameterValue>) -> hyperlight_host::Result<ReturnValue> + Send + Sync;

/// A registered host function: what Hyperlight's own registry keeps.
struct Entry {
    parameter_types: &'static [ParameterType],
    call: Box<Call>,
}

/// The `fs_*` and `net_*` host functions of one sandbox, by name.
pub struct HostCalls {
    functions: HashMap<String, Entry>,
    pending: Mutex<PendingCalls>,
    net: Arc<hostnet::Net>,
    runtime: tokio::runtime::Runtime,
}

impl Registerable for HostCalls {
    fn register_host_function<Args: ParameterTuple, Output: SupportedReturnType>(
        &mut self,
        name: &str,
        hf: impl Into<HostFunction<Output, Args>>,
    ) -> hyperlight_host::Result<()> {
        let hf = hf.into();
        let call = move |args: Vec<ParameterValue>| -> hyperlight_host::Result<ReturnValue> {
            Ok(hf.call(Args::from_value(args)?)?.into_value())
        };
        self.functions.insert(
            name.to_string(),
            Entry {
                parameter_types: Args::TYPE,
                call: Box::new(call),
            },
        );
        Ok(())
    }
}

impl HostCalls {
    /// The host functions a sandbox with these mounts and this network
    /// gets: no policy is no network, every `socket()` refused, as for a
    /// sandbox built without one.
    pub fn new(
        mounts: &[Mount],
        network: Option<NetworkPolicy>,
        listen_ports: Option<ListenPorts>,
    ) -> crate::Result<Self> {
        let net = Arc::new(match network {
            Some(policy) => hostnet::Net::new(policy, listen_ports),
            None => hostnet::Net::disabled(),
        });
        let pending = PendingCalls::default();
        let inbox = pending.inbox.clone();
        inbox.lock().unwrap().negotiated = true;
        let mut calls = Self {
            functions: HashMap::new(),
            pending: Mutex::new(pending),
            net: net.clone(),
            runtime: tokio::runtime::Builder::new_current_thread()
                .enable_all()
                .build()
                .map_err(crate::Error::Wait)?,
        };
        let profile = profile::Profile::new();
        hostfs::register(
            &mut calls,
            mounts,
            &profile,
            &inbox,
            #[cfg(feature = "command")]
            &Arc::default(),
        )?;
        hostnet::register(
            &mut calls,
            &net,
            &profile,
            &inbox,
            #[cfg(feature = "command")]
            &Arc::default(),
        )?;
        Ok(calls)
    }

    /// The names of the host functions, in no particular order.
    pub fn names(&self) -> impl Iterator<Item = &str> {
        self.functions.keys().map(String::as_str)
    }

    /// The parameter types of host function `name`.
    pub fn parameter_types(&self, name: &str) -> Option<&'static [ParameterType]> {
        self.functions.get(name).map(|e| e.parameter_types)
    }

    /// Call host function `name` with `args`, as Hyperlight calls it for
    /// a guest: an unknown name, or arguments of the wrong number or types,
    /// is an error, before any handler runs.
    pub fn call(
        &self,
        name: &str,
        args: Vec<ParameterValue>,
    ) -> hyperlight_host::Result<ReturnValue> {
        let entry = self
            .functions
            .get(name)
            .ok_or_else(|| new_error!("no host function {name}"))?;
        let _runtime = self.runtime.enter();
        (entry.call)(args)
    }

    /// The wait between two entries of the cooperative step model, which
    /// watches the sockets the guest's `net_poll` calls said it waits on:
    /// whether a pending call completed within `timeout`.
    pub fn net_wait(&self, timeout: Duration) -> std::io::Result<bool> {
        if self.net.needs_async_wait() {
            let reply = self
                .call("net_wait_async", vec![])
                .map_err(std::io::Error::other)?;
            if !matches!(reply, ReturnValue::VecBytes(ref bytes) if bytes.len() == 9 && bytes[0] == 2)
            {
                return Err(std::io::Error::other(format!(
                    "network wait submission failed: {reply:?}"
                )));
            }
        }
        let mut pending = self.pending.lock().unwrap();
        if !pending.is_pending() {
            return Ok(false);
        }
        self.runtime.block_on(async {
            match tokio::time::timeout(
                timeout,
                futures::future::poll_fn(|cx| pending.poll_batch(cx)),
            )
            .await
            {
                Ok(result) => {
                    assert_eq!(result?, Wake::Calls);
                    pending.delivered();
                    Ok(true)
                }
                Err(_) => Ok(false),
            }
        })
    }

    /// Drop every host socket, as an in-place restore does.
    pub fn net_reset(&self) {
        self.pending.lock().unwrap().clear();
        self.net.reset();
    }
}

/// The names a DNS query asks about, as the policy reads a guest's query
/// to decide whether to send it.
pub fn dns_question_names(data: &[u8]) -> Option<Vec<String>> {
    net_policy::dns_question_names(data)
}

/// The name a DNS answer is for and the addresses it gives, as the policy
/// reads an answer from a resolver.
pub fn dns_answer_ips(data: &[u8]) -> Option<(String, Vec<IpAddr>)> {
    net_policy::dns_answer_ips(data)
}

/// Whether `policy` lets the guest send the DNS query `data`.
pub fn allows_query(policy: &NetworkPolicy, data: &[u8]) -> bool {
    policy.allows_query(data)
}

/// Have `policy` learn from the DNS answer `data` that came from `from`.
pub fn learn_from_dns_answer(policy: &NetworkPolicy, from: SocketAddr, data: &[u8]) {
    policy.learn_from_dns_answer(from, data);
}

/// Whether `policy` lets the guest reach `addr`, on a UDP socket or not.
pub fn allows(policy: &NetworkPolicy, addr: &SocketAddr, udp: bool) -> bool {
    if let Some(allowed) = policy.allows_now(addr, udp) {
        return allowed;
    }
    tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .expect("network policy runtime")
        .block_on(policy.allows_async(addr, udp))
}

#[cfg(test)]
mod tests {
    use super::*;
    use ParameterValue::{Int, String as Text, VecBytes};

    #[test]
    fn command_handlers_require_the_feature() {
        let config = crate::GuestConfig::new(String::new(), None, 0, 0, vec![], None, None, None);
        let mut calls = HostCalls::new(&[], None, None).unwrap();
        config.register(&mut calls).unwrap();
        let commands = calls
            .names()
            .filter(|name| name.starts_with("Command") || name.starts_with("Execution"))
            .collect::<Vec<_>>();
        assert_eq!(
            !commands.is_empty(),
            cfg!(feature = "command"),
            "{commands:?}"
        );
        assert_eq!(
            calls.call("CommandServiceVersion", vec![]).is_ok(),
            cfg!(feature = "command")
        );
    }

    #[test]
    fn incompatible_async_initialization_cannot_enable_submissions() {
        let config = crate::GuestConfig::new(
            String::new(),
            Some(64 * crate::MIB),
            0,
            0,
            vec![],
            None,
            None,
            None,
        );
        let mut calls = HostCalls::new(&[], None, None).unwrap();
        config.register(&mut calls).unwrap();
        assert!(
            calls
                .call("AsyncHostCallInit", vec![ParameterValue::ULong(0)])
                .is_err()
        );
        assert!(
            config
                .async_inbox
                .lock()
                .unwrap()
                .check_capacity(1)
                .is_err()
        );
        calls
            .call("AsyncHostCallInit", vec![ParameterValue::ULong(1)])
            .unwrap();
        assert!(config.async_inbox.lock().unwrap().check_capacity(1).is_ok());
    }

    #[cfg(feature = "command")]
    #[test]
    fn filesystem_try_calls_remain_owned_and_unpolled_until_the_command_drives() {
        let dir = tempfile::tempdir().unwrap();
        let config = crate::GuestConfig::new(
            String::new(),
            None,
            0,
            0,
            vec![Mount::rw(dir.path(), "/mnt")],
            None,
            None,
            None,
        );
        let mut calls = HostCalls::new(&[], None, None).unwrap();
        config.register(&mut calls).unwrap();
        config.async_inbox.lock().unwrap().negotiated = true;
        let mut entries = Vec::new();
        for name in ["first", "second"] {
            let (id, entry) = config
                .executions
                .create(
                    &config.async_inbox,
                    None,
                    [false; 3],
                    crate::command::execution::CommandMetadata {
                        name: None,
                        program: "/test".into(),
                        args: vec![],
                        cwd: None,
                        env: Default::default(),
                        stdio: [crate::command::Stdio::null(); 3],
                    },
                )
                .unwrap();
            calls
                .call("ExecutionContext", vec![ParameterValue::ULong(id)])
                .unwrap();
            let reply = calls
                .call("fs_mkdir_try", vec![Int(0), Text(name.into())])
                .unwrap();
            assert!(
                matches!(reply, ReturnValue::VecBytes(ref bytes) if bytes.len() == 9 && bytes[0] == 2)
            );
            assert!(
                !dir.path().join(name).exists(),
                "filesystem work ran inside VM entry"
            );
            assert!(entry.inbox.lock().unwrap().is_pending());
            entries.push(entry);
        }
        assert!(!config.async_inbox.lock().unwrap().is_pending());
        calls.runtime.block_on(async {
            let mut engine = PendingCalls::new(entries[1].inbox.clone());
            futures::future::poll_fn(|cx| engine.poll_batch(cx))
                .await
                .unwrap();
            engine.delivered();
        });
        assert!(dir.path().join("second").is_dir());
        assert!(!dir.path().join("first").exists());
        entries[0].inbox.lock().unwrap().clear();
        assert!(!dir.path().join("first").exists());
    }

    #[test]
    fn network_wait_drives_readiness_and_reset_cancels_pending_work() {
        let calls = HostCalls::new(&[], Some(NetworkPolicy::AllowAll), None).unwrap();
        let ReturnValue::Int(fd) = calls
            .call("net_socket", vec![Int(2), Int(2), Int(0)])
            .unwrap()
        else {
            panic!("socket did not return an fd");
        };
        assert!(fd >= 0);
        assert_eq!(
            calls
                .call(
                    "net_bind",
                    vec![Int(fd), Int(2), Text("127.0.0.1".into()), Int(0)]
                )
                .unwrap(),
            ReturnValue::Int(0)
        );
        let ReturnValue::VecBytes(addr) = calls.call("net_getsockname", vec![Int(fd)]).unwrap()
        else {
            panic!("socket did not return an address");
        };
        let port = u16::from_le_bytes(addr[8..10].try_into().unwrap());
        let mut poll = fd.to_le_bytes().to_vec();
        poll.extend_from_slice(&[1, 0, 0, 0]);
        calls
            .call("net_poll", vec![VecBytes(poll.clone()), Int(0)])
            .unwrap();
        assert!(!calls.net_wait(Duration::ZERO).unwrap());
        assert!(calls.pending.lock().unwrap().is_pending());

        let peer = std::net::UdpSocket::bind("127.0.0.1:0").unwrap();
        peer.send_to(b"ready", ("127.0.0.1", port)).unwrap();
        assert!(calls.net_wait(Duration::from_secs(1)).unwrap());
        assert!(!calls.pending.lock().unwrap().is_pending());
        calls.call("net_recvfrom", vec![Int(fd), Int(64)]).unwrap();
        calls
            .call("net_poll", vec![VecBytes(poll), Int(0)])
            .unwrap();
        assert!(!calls.net_wait(Duration::ZERO).unwrap());
        assert!(calls.pending.lock().unwrap().is_pending());
        calls.net_reset();
        assert!(!calls.pending.lock().unwrap().is_pending());
        assert!(!calls.net_wait(Duration::ZERO).unwrap());
    }
}
