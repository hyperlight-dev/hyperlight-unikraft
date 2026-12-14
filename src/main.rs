// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.
use std::io::ErrorKind;
use std::path::{Path, PathBuf};
use std::sync::{Arc, Barrier};
use std::time::Instant;

use clap::{Parser, Subcommand};
use tracing::info;
use tracing_subscriber::EnvFilter;

use hyperlight_unikraft::{
    AllowList, AppSandbox, BlockList, CALL_PAYLOAD_MAX, Error, Exec, ListenPorts, Mount,
    NetworkPolicy, SandboxBuilder, load_snapshot,
};

mod cli;

/// The CLI's own errors are messages for the terminal; the library's
/// come through as they are.
type CliResult<T> = std::result::Result<T, Box<dyn std::error::Error>>;

/// Milliseconds since `t`, to a tenth: what a timing log needs, without
/// the six decimals an f64 would print.
fn elapsed_ms(t: Instant) -> f64 {
    (t.elapsed().as_secs_f64() * 10_000.0).round() / 10.0
}

/// Run Linux programs in Hyperlight micro-VMs, with Unikraft as the guest kernel.
#[derive(Parser)]
#[command(name = "hluk", version = cli::registry::BUILD_VERSION)]
struct Cli {
    /// Log level for hluk diagnostics: error, warn, info, debug, trace.
    /// Off by default; pass --log-level info to see timing.
    #[arg(long, global = true)]
    log_level: Option<tracing::Level>,

    #[command(subcommand)]
    command: Command,
}

#[derive(Subcommand)]
enum Command {
    /// Start a project from a template: write its hluk.toml and starter
    /// files, and pull the rootfs it runs on.
    Init(cli::InitArgs),

    /// Boot a guest and run a script, inline code, a guest command, or its
    /// entry point: a rootfs named with --initrd or --runtime, or the
    /// project described by the hluk.toml in this directory.
    Run(cli::RunArgs),

    /// Build the project: run its build command, and build its Dockerfile
    /// into a rootfs.
    Build(cli::ProjectArgs),

    /// Fetch, or refresh, the rootfs image the project's hluk.toml names.
    Pull(cli::ProjectArgs),

    /// List the templates `init` can start from.
    Templates,

    /// The pulled rootfs images and warm snapshots: list or remove them.
    Cache(cli::CacheArgs),

    /// Snapshot operations: save a post-evolve snapshot to disk,
    /// or restore from a saved snapshot and dispatch.
    #[command(subcommand)]
    Snapshot(SnapshotCommand),

    /// Benchmark modes with structured timing output.
    #[command(subcommand)]
    Bench(BenchCommand),
}

#[derive(Subcommand)]
enum SnapshotCommand {
    /// Boot the guest, then save a snapshot to disk.
    Save(SaveArgs),

    /// Restore a guest from a saved snapshot and dispatch commands.
    Run(SnapshotRunArgs),

    /// Print the snapshot key: what a saved snapshot must have been made
    /// with to load under this build (its embedded kernel and host contract).
    Key,
}

/// Arguments for `snapshot save`.
#[derive(clap::Args)]
struct SaveArgs {
    /// Path to a CPIO initrd to map into the guest.
    #[arg(long, conflicts_with = "runtime")]
    initrd: Option<PathBuf>,

    /// A published runtime image by name (python, node, agent, …) or a
    /// full image reference, pulled into the cache when missing.
    #[arg(long, value_name = "NAME|IMAGE", conflicts_with = "kernel")]
    runtime: Option<String>,

    /// Code the runtime runs once before the snapshot is taken, so what it
    /// loads is in it (e.g. "import flask, pandas").
    #[arg(long = "warm-exec", value_name = "CODE")]
    warm_exec: Option<String>,

    /// Entry point binary path inside the initrd VFS.
    /// Auto-detected from the initrd if not specified.
    #[arg(long)]
    entry: Option<String>,

    /// Advanced: boot a kernel from this path instead of the embedded one.
    /// Must match the host ABI this build expects, or the guest will fault.
    /// Intended for kernel development.
    #[arg(long, value_name = "PATH")]
    kernel: Option<PathBuf>,

    /// Guest memory in MiB, or `max`: what the memory limit hluk runs under
    /// (a container's) leaves once hluk has its own share. Default: the size
    /// the rootfs's runtime image is tested with.
    #[arg(long, value_name = "MIB|max")]
    scratch_mb: Option<cli::ScratchArg>,

    /// Directory to save the snapshot (OCI Image Layout).
    #[arg(short, long)]
    output: PathBuf,

    /// Mount a host directory into the guest filesystem.
    /// Format: HOST:GUEST[:ro[:cache]] (e.g. /tmp/share:/mnt or /data:/mnt/data:ro).
    /// `cache`, with `ro`, has the guest keep what it reads of the files (see
    /// docs/fs.md).
    #[arg(long = "mount", value_name = "HOST:GUEST[:ro[:cache]]")]
    mounts: Vec<String>,

    /// Enable host networking with no policy (all destinations allowed).
    #[arg(long, conflicts_with_all = ["net_allow", "net_block"])]
    net: bool,

    /// Allow-list: only permit connections to these hosts/IPs.
    #[arg(long = "net-allow", value_name = "HOST", conflicts_with = "net_block")]
    net_allow: Vec<String>,

    /// Block-list: deny connections to these hosts/IPs, allow everything else.
    #[arg(long = "net-block", value_name = "HOST", conflicts_with = "net_allow")]
    net_block: Vec<String>,

    /// Ports the guest may bind to for inbound connections.
    #[arg(long = "port", value_name = "PORT|LOW-HIGH|all")]
    ports: Vec<PortSpec>,

    /// Set an environment variable the guest boots with (repeatable), for
    /// what reads it once, so that the snapshot has what it made of it: a
    /// runtime's startup options (PYTHONOPTIMIZE, JAVA_TOOL_OPTIONS), a
    /// program without a runtime driver, the --warm-exec code. A runtime
    /// driver takes the environment again for each call, from
    /// `snapshot run --env` once restored. Format: KEY=VALUE.
    #[arg(long = "env", value_name = "KEY=VALUE")]
    envs: Vec<String>,

    /// A resolver configuration file to install as the guest's
    /// /etc/resolv.conf before the snapshot is taken.
    #[arg(long = "resolv-conf", value_name = "FILE")]
    resolv_conf: Option<PathBuf>,
}

/// Arguments for `snapshot run`.
#[derive(clap::Args)]
struct SnapshotRunArgs {
    /// Path to a saved snapshot directory (OCI Image Layout).
    snapshot: PathBuf,

    /// Script file (.py, .js, …) to execute in the guest.
    #[arg(conflicts_with = "exec")]
    script: Option<PathBuf>,

    /// Inline code to execute (alternative to a script file).
    #[arg(long, conflicts_with = "script")]
    exec: Option<String>,

    /// Run a command that already lives in the guest filesystem (path plus
    /// optional args). With no workload given, the guest's conventional
    /// entrypoint runs. See `hluk run --help`.
    #[arg(long = "guest-exec", value_name = "COMMAND", conflicts_with_all = ["script", "exec"])]
    guest_exec: Option<String>,

    /// Call a function the guest has defined once the workload has run,
    /// and print its result. See `hluk run --help`.
    #[arg(long, value_name = "FUNCTION")]
    call: Option<String>,

    /// The call's input, JSON. See `hluk run --help`.
    #[arg(long, value_name = "JSON", requires = "call")]
    input: Option<String>,

    /// Print where the time went, host side, when the run ends (also
    /// HLUK_PROFILE=1).
    #[arg(long)]
    profile: bool,

    /// Mount a host directory into the guest filesystem.
    /// Format: HOST:GUEST[:ro[:cache]] (e.g. /tmp/share:/mnt or /data:/mnt/data:ro).
    /// `cache`, with `ro`, has the guest keep what it reads of the files (see
    /// docs/fs.md).
    #[arg(long = "mount", value_name = "HOST:GUEST[:ro[:cache]]")]
    mounts: Vec<String>,

    /// Enable host networking with no policy (all destinations allowed).
    #[arg(long, conflicts_with_all = ["net_allow", "net_block"])]
    net: bool,

    /// Allow-list: only permit connections to these hosts/IPs.
    #[arg(long = "net-allow", value_name = "HOST", conflicts_with = "net_block")]
    net_allow: Vec<String>,

    /// Block-list: deny connections to these hosts/IPs, allow everything else.
    #[arg(long = "net-block", value_name = "HOST", conflicts_with = "net_allow")]
    net_block: Vec<String>,

    /// Ports the guest may bind to for inbound connections.
    #[arg(long = "port", value_name = "PORT|LOW-HIGH|all")]
    ports: Vec<PortSpec>,

    /// Set an environment variable in the guest (repeatable).
    /// Format: KEY=VALUE (e.g. --env MY_VAR=hello --env DEBUG=1).
    #[arg(long = "env", value_name = "KEY=VALUE")]
    envs: Vec<String>,

    /// A resolver configuration file to install as the guest's
    /// /etc/resolv.conf, at boot and on a restore (nameservers, search
    /// domains, options). Without it the rootfs's own file stands.
    #[arg(long = "resolv-conf", value_name = "FILE")]
    resolv_conf: Option<PathBuf>,
}

#[derive(Subcommand)]
enum BenchCommand {
    /// Cold start: fresh boot (evolve) + dispatch, no snapshot.
    Cold(BenchColdArgs),

    /// Cold snapshot start: load snapshot from disk + restore + dispatch.
    ColdSnap(BenchSnapArgs),

    /// Warm with restore: load snapshot once, then loop (dispatch + restore).
    WarmRestore(BenchSnapArgs),

    /// Warm stateful: load snapshot once, then loop (dispatch only, no restore).
    WarmStateful(BenchSnapArgs),

    /// Parallel VMs: spawn N VMs concurrently from the same snapshot.
    Parallel(BenchParallelArgs),
}

/// Arguments for `bench cold`.
#[derive(clap::Args)]
struct BenchColdArgs {
    /// Path to a CPIO initrd.
    #[arg(long)]
    initrd: PathBuf,

    /// Script file to execute.
    script: PathBuf,

    /// Guest memory in MiB. Default: the size the rootfs's runtime image is
    /// tested with; a benchmark wants a fixed size, so a memory limit does
    /// not cap it.
    #[arg(long, value_name = "MIB")]
    scratch_mb: Option<usize>,

    /// Number of samples to run.
    #[arg(long, default_value_t = 20)]
    samples: usize,

    /// Mount a host directory into the guest filesystem.
    /// Format: HOST:GUEST[:ro[:cache]] (e.g. /tmp/share:/mnt or /data:/mnt/data:ro).
    /// `cache`, with `ro`, has the guest keep what it reads of the files (see
    /// docs/fs.md).
    #[arg(long = "mount", value_name = "HOST:GUEST[:ro[:cache]]")]
    mounts: Vec<String>,
}

/// Arguments for snapshot-based bench modes (cold-snap, warm-restore, warm-stateful).
#[derive(clap::Args)]
struct BenchSnapArgs {
    /// Path to a saved snapshot directory.
    snapshot: PathBuf,

    /// Script file to execute.
    script: PathBuf,

    /// Number of iterations / samples.
    #[arg(long, default_value_t = 20)]
    samples: usize,

    /// Mount a host directory into the guest filesystem.
    /// Format: HOST:GUEST[:ro[:cache]] (e.g. /tmp/share:/mnt or /data:/mnt/data:ro).
    /// `cache`, with `ro`, has the guest keep what it reads of the files (see
    /// docs/fs.md).
    #[arg(long = "mount", value_name = "HOST:GUEST[:ro[:cache]]")]
    mounts: Vec<String>,
}

/// Arguments for `bench parallel`.
#[derive(clap::Args)]
struct BenchParallelArgs {
    /// Path to a saved snapshot directory.
    snapshot: PathBuf,

    /// Script file to execute.
    script: PathBuf,

    /// Number of concurrent VMs.
    #[arg(long, default_value_t = 4)]
    vms: usize,

    /// Iterations per VM.
    #[arg(long, default_value_t = 10)]
    iterations: usize,

    /// Mount a host directory into the guest filesystem.
    /// Format: HOST:GUEST[:ro[:cache]] (e.g. /tmp/share:/mnt or /data:/mnt/data:ro).
    /// `cache`, with `ro`, has the guest keep what it reads of the files (see
    /// docs/fs.md).
    #[arg(long = "mount", value_name = "HOST:GUEST[:ro[:cache]]")]
    mounts: Vec<String>,
}

// ── Helpers ──────────────────────────────────────────────────────

/// Parse `--env KEY=VALUE` strings into `(key, value)` pairs.  The first
/// `=` is the split point, so values may contain `=`; an entry without
/// one is an error rather than a variable silently not set.
fn parse_envs(raw: &[String]) -> Result<Vec<(&str, &str)>, String> {
    raw.iter()
        .map(|e| {
            e.split_once('=')
                .ok_or_else(|| format!("invalid --env {e:?}: expected KEY=VALUE"))
        })
        .collect()
}

/// Parse `--mount HOST:GUEST[:ro[:cache]]` strings.  An entry with no `:` is
/// an error rather than a mount silently left out, and so is one cached
/// and not read-only.
fn parse_mounts(raw: &[String]) -> Result<Vec<Mount>, String> {
    raw.iter()
        .map(|m| {
            let mount = parse_mount(m).ok_or_else(|| {
                format!("invalid --mount {m:?}: expected HOST:GUEST[:ro[:cache]]")
            })?;
            if mount.cached && !mount.readonly {
                return Err(format!(
                    "invalid --mount {m:?}: cache goes with ro only (HOST:GUEST:ro:cache); the \
                     guest caches only the files of a read-only mount"
                ));
            }
            Ok(mount)
        })
        .collect()
}

/// One `HOST:GUEST[:ro[:cache]]` entry, or `None` if it has no `:` to split on.
fn parse_mount(m: &str) -> Option<Mount> {
    // On Windows, "C:\foo:/mnt" would split wrong at the drive
    // letter colon.  Detect "X:\" prefix and split after it.
    let (host, rest) = if m.len() >= 3
        && m.as_bytes()[0].is_ascii_alphabetic()
        && m.as_bytes()[1] == b':'
        && (m.as_bytes()[2] == b'\\' || m.as_bytes()[2] == b'/')
    {
        // Drive-letter prefix — split at the NEXT colon.
        let after_drive = &m[2..];
        let colon = after_drive.find(':')?;
        (&m[..2 + colon], &after_drive[colon + 1..])
    } else {
        m.split_once(':')?
    };
    // Options after the guest path, in any order: `ro`, and with it
    // `cache` to have the guest cache the mount's files (`Mount::cached`).
    let (mut guest, mut readonly, mut cached) = (rest, false, false);
    loop {
        match guest.rsplit_once(':') {
            Some((g, "ro")) if !readonly => (guest, readonly) = (g, true),
            Some((g, "cache")) if !cached => (guest, cached) = (g, true),
            _ => break,
        }
    }
    Some(
        if readonly {
            Mount::ro(host, guest)
        } else {
            Mount::rw(host, guest)
        }
        .cached(cached),
    )
}

/// A `--port` value: one port, an inclusive range `LOW-HIGH`, or `all`,
/// which lets the guest bind any port -- what a container runtime asks for,
/// since the container's network namespace already scopes what the guest
/// exposes, the way `docker run -P` publishes every port.
#[derive(Clone, Debug, PartialEq, Eq)]
enum PortSpec {
    All,
    One(u16),
    Range(u16, u16),
}

impl std::str::FromStr for PortSpec {
    type Err = String;

    fn from_str(s: &str) -> Result<Self, String> {
        let s = s.trim();
        if s.eq_ignore_ascii_case("all") {
            return Ok(PortSpec::All);
        }
        let port = |p: &str| {
            p.trim()
                .parse::<u16>()
                .map_err(|_| format!("invalid port {p:?}: expected a port, LOW-HIGH or all"))
        };
        if let Some((lo, hi)) = s.split_once('-') {
            let (lo, hi) = (port(lo)?, port(hi)?);
            if lo > hi {
                return Err(format!("empty port range {s:?}"));
            }
            return Ok(PortSpec::Range(lo, hi));
        }
        port(s).map(PortSpec::One)
    }
}

/// Read the `--resolv-conf` file, if given.
fn read_resolv_conf(path: Option<&PathBuf>) -> CliResult<Option<String>> {
    match path {
        Some(p) => std::fs::read_to_string(p)
            .map(Some)
            .map_err(|e| format!("cannot read resolv.conf {}: {e}", p.display()).into()),
        None => Ok(None),
    }
}

/// Convert CLI net flags into `(Option<NetworkPolicy>, Option<ListenPorts>)`.
fn parse_net_policy(
    net: bool,
    net_allow: &[String],
    net_block: &[String],
    ports: &[PortSpec],
) -> Result<(Option<NetworkPolicy>, Option<ListenPorts>), String> {
    let policy = if !net_allow.is_empty() {
        Some(NetworkPolicy::AllowList(
            AllowList::from_hosts(net_allow).map_err(|e| e.to_string())?,
        ))
    } else if !net_block.is_empty() {
        Some(NetworkPolicy::BlockList(
            BlockList::from_hosts(net_block).map_err(|e| e.to_string())?,
        ))
    } else if net {
        Some(NetworkPolicy::AllowAll)
    } else {
        None
    };
    // `--port` on its own serves without reaching out: the library gives
    // listen ports with no policy an allow list that lists nothing.
    let listen = if ports.is_empty() {
        None
    } else if ports.contains(&PortSpec::All) {
        Some(ListenPorts::all())
    } else {
        let mut listen = ListenPorts::from_ports(ports.iter().filter_map(|p| match p {
            PortSpec::One(port) => Some(*port),
            _ => None,
        }));
        for spec in ports {
            if let PortSpec::Range(lo, hi) = spec {
                listen = listen.with_range(*lo..=*hi);
            }
        }
        Some(listen)
    };
    Ok((policy, listen))
}

/// Resolve script/exec args into an Exec value: a script is read now
/// ([`script_exec`]), before the guest boots or is restored.
fn resolve_exec(script: Option<PathBuf>, exec: Option<String>) -> CliResult<Option<Exec>> {
    match (script, exec) {
        (Some(path), _) => Ok(Some(script_exec(&path)?)),
        (_, Some(code)) => Ok(Some(Exec::Code(code))),
        _ => Ok(None),
    }
}

/// A host script as the guest runs it: its text, read once (a pipe, as
/// `<(…)` gives, cannot be read again), and refused here, before the guest
/// boots, when it is too large for a guest function call.
fn script_exec(path: &Path) -> CliResult<Exec> {
    let code = read_script(path)?;
    if code.len() > CALL_PAYLOAD_MAX {
        return Err(format!(
            "{}: mount the script's directory (--mount) and run it from the guest, with \
             --guest-exec or a short script that runs it",
            Error::CallTooLarge { bytes: code.len() }
        )
        .into());
    }
    Ok(Exec::Code(code))
}

/// Read a host script, saying what is wrong with it when it cannot be
/// read: it does not exist, it is a directory, the OS refused the read, or
/// it is not UTF-8 text, which is most likely a compiled program, and gets
/// the hint for running one.
fn read_script(path: &Path) -> CliResult<String> {
    let e = match std::fs::read_to_string(path) {
        Ok(code) => return Ok(code),
        Err(e) => e,
    };
    let shown = path.display();
    Err(match e.kind() {
        ErrorKind::NotFound => format!("script {shown} does not exist"),
        // Windows refuses to open a directory ("Access is denied").
        kind if kind == ErrorKind::IsADirectory || path.is_dir() => {
            format!("script {shown} is a directory, not a file")
        }
        ErrorKind::InvalidData => {
            // `Path::parent` of a bare name is "", not `None`.
            let dir = path
                .parent()
                .filter(|p| !p.as_os_str().is_empty())
                .unwrap_or(Path::new("."));
            let name = path
                .file_name()
                .map(|n| n.to_string_lossy().into_owned())
                .unwrap_or_else(|| "binary".into());
            format!(
                "{shown} is a compiled binary, not a script.\n\
                 To run compiled binaries, mount a directory containing the binary:\n  \
                 hluk run --initrd <rootfs.cpio> --mount {}:/mnt/bin --exec /mnt/bin/{name}",
                dir.display(),
            )
        }
        _ => format!("cannot read script {shown}: {e}"),
    }
    .into())
}

// ── Commands ─────────────────────────────────────────────────────

/// Start a [`SandboxBuilder`] from the CLI's `--kernel` / `--initrd`.  A run
/// needs a workload — an external kernel, a rootfs, or both — so neither is an
/// error rather than a guest with nothing to boot.
fn base_builder(kernel: Option<PathBuf>, initrd: Option<PathBuf>) -> CliResult<SandboxBuilder> {
    match (kernel, initrd) {
        (Some(kernel), Some(initrd)) => Ok(SandboxBuilder::from_kernel(kernel).initrd(initrd)),
        (Some(kernel), None) => Ok(SandboxBuilder::from_kernel(kernel)),
        (None, Some(initrd)) => Ok(SandboxBuilder::from_initrd(initrd)),
        (None, None) => Err("no workload: pass --initrd <rootfs.cpio> or --kernel <kernel>".into()),
    }
}

/// Boot `builder` for the CLI, which echoes the guest's output as it is
/// written and never drains it, so keeps none: a long-running guest would
/// grow the capture without end.
fn boot(builder: SandboxBuilder) -> hyperlight_unikraft::Result<AppSandbox> {
    // Always given: a restored guest would otherwise keep the level of
    // whoever saved its snapshot.
    let level = GUEST_LOG_LEVEL
        .get()
        .copied()
        .unwrap_or(tracing::level_filters::LevelFilter::ERROR);
    builder.guest_log_level(level).output_limit(0).boot()
}

/// The guest log level the logging asks for (`--log-level`, or the
/// `RUST_LOG` that overrides it); unset, errors, which the kernel tail
/// keeps.
static GUEST_LOG_LEVEL: std::sync::OnceLock<tracing::level_filters::LevelFilter> =
    std::sync::OnceLock::new();

/// A function to call once the workload has run (`--call`, `--input`).
struct Call {
    function: String,
    input: String,
}

impl Call {
    fn new(function: Option<String>, input: Option<String>) -> Option<Self> {
        function.map(|function| Call {
            function,
            input: input.unwrap_or_default(),
        })
    }
}

/// Run the workload in a booted guest, then the call, printing its
/// result; with a call and nothing else to run, only the call.  With
/// nothing to run and no driver to run it, the entry point is a plain
/// program (`--entry /bin/server`): drive it to its exit the way a
/// container runtime would, and exit with its status, as running it
/// directly would.
async fn drive(
    sandbox: &mut AppSandbox,
    no_workload: bool,
    exec: Exec,
    call: Option<Call>,
) -> CliResult<()> {
    // The workload is what a person runs hluk for: its console is a
    // terminal where hluk's is.
    sandbox.console_terminal(true);
    let t = Instant::now();
    if (!no_workload || call.is_some()) && !sandbox.has_driver() {
        return Err(
            "the guest has no runtime driver to run the workload: a script, \
                    --exec, --guest-exec and --call need one in the rootfs (usr/local/bin/hl_*); \
                    a plain program runs as the entry point with --entry"
                .into(),
        );
    }
    let plain_entry = no_workload && call.is_none() && !sandbox.has_driver();
    let result = drive_inner(sandbox, no_workload, exec, call, t).await;
    // An entry point that wrote nothing at all (one that could not start,
    // say) has only the kernel's messages to say what happened.
    let output = sandbox.take_output();
    if plain_entry && output.text.is_empty() && !output.truncated() {
        kernel_tail::print();
    }
    if sandbox.profile().enabled() {
        eprint!("{}", sandbox.profile().report());
    }
    // The entry program's status, after the report: exiting in
    // `drive_inner` would lose it.
    match result? {
        0 => Ok(()),
        status => std::process::exit(status),
    }
}

/// The entry program's exit status when it is driven to its exit, else 0.
async fn drive_inner(
    sandbox: &mut AppSandbox,
    no_workload: bool,
    exec: Exec,
    call: Option<Call>,
    t: Instant,
) -> CliResult<i32> {
    if let Some(call) = call {
        if !no_workload {
            run_workload(sandbox, exec).await?;
            info!(elapsed_ms = elapsed_ms(t), "exec");
        }
        let t = Instant::now();
        let result = kernel_tail::workload(sandbox.call(&call.function, &call.input).await)?;
        info!(elapsed_ms = elapsed_ms(t), "call");
        if !result.is_empty() {
            println!("{result}");
        }
        return Ok(0);
    }
    if no_workload && !sandbox.has_driver() {
        info!("no driver in the guest; driving its entry point to exit");
        let status = sandbox.join().await?;
        info!(elapsed_ms = elapsed_ms(t), status, "exec");
        return Ok(status);
    }
    run_workload(sandbox, exec).await?;
    info!(elapsed_ms = elapsed_ms(t), "exec");
    Ok(0)
}

/// Run the workload.  A script too large for a call was refused when it
/// was read ([`script_exec`]).
async fn run_workload(sandbox: &mut AppSandbox, exec: Exec) -> CliResult<()> {
    Ok(kernel_tail::workload(sandbox.run(exec).await)?)
}

async fn cmd_snapshot_save(args: SaveArgs) -> CliResult<()> {
    let mounts = parse_mounts(&args.mounts)?;
    let (policy, listen) =
        parse_net_policy(args.net, &args.net_allow, &args.net_block, &args.ports)?;
    let envs = parse_envs(&args.envs)?;
    // The guest's memory, as `hluk run` sizes it: the size the runtime
    // image is tested with, by name for --runtime, by the rootfs's marker
    // or driver otherwise, or what the memory limit leaves for `max`.
    let runtime_initrd = match &args.runtime {
        Some(runtime) => {
            cli::check_runtime_name(runtime)?;
            let (path, _) =
                cli::rootfs::ensure_initrd(&cli::registry::runtime_image(runtime), false)?;
            Some(path)
        }
        None => None,
    };
    let initrd = runtime_initrd.as_deref().or(args.initrd.as_deref());
    let limit = hyperlight_unikraft::cgroup_memory_limit_mb();
    let sizing = cli::guest_memory(
        args.scratch_mb.map(cli::Asked::Flag),
        || initrd.map(|initrd| cli::tested_scratch_mb(args.runtime.as_deref(), initrd)),
        limit,
    )?;
    cli::container_hint(&sizing);
    cli::save_memory_note(&sizing);
    let builder = match runtime_initrd {
        Some(path) => SandboxBuilder::from_initrd(path),
        None => base_builder(args.kernel, args.initrd)?,
    };
    let mut builder = builder.mounts(mounts).scratch_mb(sizing.mb);
    if let Some(entry) = args.entry {
        builder = builder.entry(entry);
    }
    if let Some(policy) = policy {
        builder = builder.network(policy);
    }
    if let Some(listen) = listen {
        builder = builder.listen_ports(listen);
    }
    for (key, value) in envs {
        builder = builder.env(key, value);
    }
    if let Some(rc) = read_resolv_conf(args.resolv_conf.as_ref())? {
        builder = builder.resolv_conf(rc);
    }
    let mut sandbox = boot(builder)?;
    // What the snapshot should have loaded, run before it is taken.
    if let Some(code) = &args.warm_exec {
        if !sandbox.has_driver() {
            return Err("--warm-exec needs a runtime driver in the rootfs".into());
        }
        kernel_tail::workload(sandbox.run(code.as_str()).await)?;
    }

    let t = Instant::now();
    sandbox.snapshot_to(&args.output)?;
    let save_ms = elapsed_ms(t);
    info!(
        path = %args.output.display(),
        elapsed_ms = save_ms,
        "snapshot saved",
    );

    eprintln!(
        "Snapshot saved to {} ({:.1} ms)",
        args.output.display(),
        save_ms,
    );

    Ok(())
}

async fn cmd_snapshot_run(args: SnapshotRunArgs) -> CliResult<()> {
    // Precedence: host script / --exec code; else --guest-exec; else the
    // rootfs's conventional entrypoint.  A script is read before the
    // snapshot is loaded.
    let no_workload = args.script.is_none() && args.exec.is_none() && args.guest_exec.is_none();
    let exec = resolve_exec(args.script, args.exec)?
        .unwrap_or_else(|| Exec::Guest(args.guest_exec.unwrap_or_default()));
    let mounts = parse_mounts(&args.mounts)?;
    let (policy, listen) =
        parse_net_policy(args.net, &args.net_allow, &args.net_block, &args.ports)?;

    let t = Instant::now();
    let snapshot = load_snapshot(&args.snapshot)?;
    info!(
        path = %args.snapshot.display(),
        elapsed_ms = elapsed_ms(t),
        "snapshot loaded",
    );
    // The guest is the size the snapshot was taken with: say when the
    // memory limit cannot hold it.
    if let Some(mb) = hyperlight_unikraft::snapshot_scratch_mb(&snapshot) {
        let limit = hyperlight_unikraft::cgroup_memory_limit_mb();
        cli::container_hint(&cli::GuestMemory::given(mb, limit));
    }
    let builder = SandboxBuilder::from_snapshot(snapshot);

    let envs = parse_envs(&args.envs)?;

    let mut builder = builder.mounts(mounts);
    if args.profile {
        builder = builder.profile(true);
    }
    if let Some(policy) = policy {
        builder = builder.network(policy);
    }
    if let Some(listen) = listen {
        builder = builder.listen_ports(listen);
    }
    for (key, value) in envs {
        builder = builder.env(key, value);
    }
    if let Some(rc) = read_resolv_conf(args.resolv_conf.as_ref())? {
        builder = builder.resolv_conf(rc);
    }

    let t = Instant::now();
    let mut sandbox = boot(builder)?;
    info!(elapsed_ms = elapsed_ms(t), "restored from snapshot");

    drive(
        &mut sandbox,
        no_workload,
        exec,
        Call::new(args.call, args.input),
    )
    .await
}

// ── Bench helpers ────────────────────────────────────────────────

/// Percentile from a **sorted** slice (linear interpolation).
fn percentile(sorted: &[f64], p: f64) -> f64 {
    if sorted.len() == 1 {
        return sorted[0];
    }
    let idx = p / 100.0 * (sorted.len() - 1) as f64;
    let lo = idx.floor() as usize;
    let hi = idx.ceil() as usize;
    let frac = idx - lo as f64;
    sorted[lo] * (1.0 - frac) + sorted[hi] * frac
}

/// Print summary line: median, p95, min, max.
fn print_summary(label: &str, field: &str, values: &[f64]) {
    if values.is_empty() {
        return;
    }
    let mut sorted = values.to_vec();
    sorted.sort_by(|a, b| a.partial_cmp(b).unwrap());
    let median = percentile(&sorted, 50.0);
    let p95 = percentile(&sorted, 95.0);
    let min = sorted[0];
    let max = sorted[sorted.len() - 1];
    println!(
        "BENCH {label} {field} median={median:.3} p95={p95:.3} min={min:.3} max={max:.3} samples={}",
        values.len(),
    );
}

/// Print snapshot size on disk as a BENCH line.
fn print_snapshot_size(label: &str, snap_dir: &std::path::Path) {
    fn dir_size(path: &std::path::Path) -> std::io::Result<u64> {
        let mut total = 0;
        for entry in std::fs::read_dir(path)? {
            let entry = entry?;
            let meta = entry.metadata()?;
            if meta.is_file() {
                total += meta.len();
            } else if meta.is_dir() {
                total += dir_size(&entry.path())?;
            }
        }
        Ok(total)
    }
    if let Ok(bytes) = dir_size(snap_dir) {
        let mib = bytes as f64 / (1024.0 * 1024.0);
        println!("BENCH {label} snapshot_mib={mib:.1}");
    }
}

/// Print resident memory as a BENCH line.
/// This is the density-relevant metric — it scales linearly with VM count.
/// Linux reports `RssAnon` (anonymous resident pages).  Windows reports the
/// working set: guest memory there is a section mapping, which the
/// private-commit counters do not attribute to the process.  The two are
/// comparable within an OS, not across them.
fn print_rss(label: &str) {
    #[cfg(target_os = "linux")]
    if let Ok(status) = std::fs::read_to_string("/proc/self/status")
        && let Some(kb) = status
            .lines()
            .find(|l| l.starts_with("RssAnon:"))
            .and_then(|l| l.split_whitespace().nth(1))
            .and_then(|s| s.parse::<u64>().ok())
    {
        println!("BENCH {label} rss_mb={}", kb / 1024);
    }
    #[cfg(windows)]
    {
        use windows_sys::Win32::System::ProcessStatus::{
            K32GetProcessMemoryInfo, PROCESS_MEMORY_COUNTERS,
        };
        use windows_sys::Win32::System::Threading::GetCurrentProcess;

        let mut counters: PROCESS_MEMORY_COUNTERS = unsafe { std::mem::zeroed() };
        let size = std::mem::size_of::<PROCESS_MEMORY_COUNTERS>() as u32;
        // SAFETY: `counters` is a valid, writable struct of the size passed
        // in `cb`.
        let ok = unsafe { K32GetProcessMemoryInfo(GetCurrentProcess(), &raw mut counters, size) };
        if ok != 0 {
            println!(
                "BENCH {label} rss_mb={}",
                counters.WorkingSetSize / (1024 * 1024)
            );
        }
    }
    #[cfg(not(any(target_os = "linux", windows)))]
    let _ = label;
}

// ── Bench commands ───────────────────────────────────────────────

/// Cold start: fresh boot + dispatch, N independent samples.
async fn bench_cold(args: BenchColdArgs) -> CliResult<()> {
    let source = read_script(&args.script)?;
    let mounts = parse_mounts(&args.mounts)?;
    let mut boots = Vec::with_capacity(args.samples);
    let mut execs = Vec::with_capacity(args.samples);
    let mut totals = Vec::with_capacity(args.samples);

    for i in 0..args.samples {
        let t0 = Instant::now();
        let mut builder =
            SandboxBuilder::from_initrd(args.initrd.clone()).mounts(mounts.iter().cloned());
        if let Some(mb) = args.scratch_mb {
            builder = builder.scratch_mb(mb);
        }
        let mut sandbox = boot(builder)?;
        let boot_ms = t0.elapsed().as_secs_f64() * 1000.0;

        let t1 = Instant::now();
        sandbox.run(source.as_str()).await?;
        let exec_ms = t1.elapsed().as_secs_f64() * 1000.0;

        let total_ms = t0.elapsed().as_secs_f64() * 1000.0;
        println!(
            "BENCH cold sample={i} boot_ms={boot_ms:.3} exec_ms={exec_ms:.3} total_ms={total_ms:.3}"
        );
        boots.push(boot_ms);
        execs.push(exec_ms);
        totals.push(total_ms);
    }

    print_summary("cold", "boot_ms", &boots);
    print_summary("cold", "exec_ms", &execs);
    print_summary("cold", "total_ms", &totals);
    print_rss("cold");
    Ok(())
}

/// Cold snapshot: load from disk + restore + dispatch, N independent samples.
async fn bench_cold_snap(args: BenchSnapArgs) -> CliResult<()> {
    let source = read_script(&args.script)?;
    let mounts = parse_mounts(&args.mounts)?;
    let mut loads = Vec::with_capacity(args.samples);
    let mut restores = Vec::with_capacity(args.samples);
    let mut execs = Vec::with_capacity(args.samples);
    let mut totals = Vec::with_capacity(args.samples);

    for i in 0..args.samples {
        let t0 = Instant::now();
        let builder = SandboxBuilder::from_snapshot_dir(&args.snapshot)?;
        let load_ms = t0.elapsed().as_secs_f64() * 1000.0;

        let t1 = Instant::now();
        let mut sandbox = boot(builder.mounts(mounts.iter().cloned()))?;
        let restore_ms = t1.elapsed().as_secs_f64() * 1000.0;

        let t2 = Instant::now();
        sandbox.run(source.as_str()).await?;
        let exec_ms = t2.elapsed().as_secs_f64() * 1000.0;

        let total_ms = t0.elapsed().as_secs_f64() * 1000.0;
        println!(
            "BENCH cold-snap sample={i} load_ms={load_ms:.3} restore_ms={restore_ms:.3} \
             exec_ms={exec_ms:.3} total_ms={total_ms:.3}"
        );
        loads.push(load_ms);
        restores.push(restore_ms);
        execs.push(exec_ms);
        totals.push(total_ms);
    }

    print_summary("cold-snap", "load_ms", &loads);
    print_summary("cold-snap", "restore_ms", &restores);
    print_summary("cold-snap", "exec_ms", &execs);
    print_summary("cold-snap", "total_ms", &totals);
    print_snapshot_size("cold-snap", &args.snapshot);
    print_rss("cold-snap");
    Ok(())
}

/// Warm with restore: load snapshot once, then loop dispatch + restore.
async fn bench_warm_restore(args: BenchSnapArgs) -> CliResult<()> {
    let source = read_script(&args.script)?;
    let mounts = parse_mounts(&args.mounts)?;

    let t0 = Instant::now();
    let snap = load_snapshot(&args.snapshot)?;
    let mut sandbox = boot(SandboxBuilder::from_snapshot(snap.clone()).mounts(mounts))?;
    let setup_ms = t0.elapsed().as_secs_f64() * 1000.0;
    println!("BENCH warm-restore setup_ms={setup_ms:.3}");

    let mut execs = Vec::with_capacity(args.samples);
    let mut restores = Vec::with_capacity(args.samples);

    for i in 0..args.samples {
        let t1 = Instant::now();
        sandbox.run(source.as_str()).await?;
        let exec_ms = t1.elapsed().as_secs_f64() * 1000.0;

        let t2 = Instant::now();
        sandbox.restore(snap.clone())?;
        let restore_ms = t2.elapsed().as_secs_f64() * 1000.0;

        println!("BENCH warm-restore sample={i} exec_ms={exec_ms:.3} restore_ms={restore_ms:.3}");
        execs.push(exec_ms);
        restores.push(restore_ms);
    }

    print_summary("warm-restore", "exec_ms", &execs);
    print_summary("warm-restore", "restore_ms", &restores);
    print_snapshot_size("warm-restore", &args.snapshot);
    print_rss("warm-restore");
    Ok(())
}

/// Warm stateful: load snapshot once, then loop dispatch without restore.
async fn bench_warm_stateful(args: BenchSnapArgs) -> CliResult<()> {
    let source = read_script(&args.script)?;
    let mounts = parse_mounts(&args.mounts)?;

    let t0 = Instant::now();
    let snap = load_snapshot(&args.snapshot)?;
    let mut sandbox = boot(SandboxBuilder::from_snapshot(snap).mounts(mounts))?;
    let setup_ms = t0.elapsed().as_secs_f64() * 1000.0;
    println!("BENCH warm-stateful setup_ms={setup_ms:.3}");

    let mut execs = Vec::with_capacity(args.samples);

    for i in 0..args.samples {
        let t1 = Instant::now();
        sandbox.run(source.as_str()).await?;
        let exec_ms = t1.elapsed().as_secs_f64() * 1000.0;

        println!("BENCH warm-stateful sample={i} exec_ms={exec_ms:.3}");
        execs.push(exec_ms);
    }

    print_summary("warm-stateful", "exec_ms", &execs);
    print_snapshot_size("warm-stateful", &args.snapshot);
    print_rss("warm-stateful");
    Ok(())
}

/// Parallel VMs: spawn N threads, each restoring from the same snapshot.
fn bench_parallel(args: BenchParallelArgs) -> CliResult<()> {
    let source = Arc::new(read_script(&args.script)?);
    let mounts = parse_mounts(&args.mounts)?;
    let snap = load_snapshot(&args.snapshot)?;

    // Barrier so all VMs start at the same time.
    let barrier = Arc::new(Barrier::new(args.vms));
    let wall_start = Instant::now();

    let handles: Vec<_> = (0..args.vms)
        .map(|vm_id| {
            let snap = snap.clone();
            let source = source.clone();
            let barrier = barrier.clone();
            let iterations = args.iterations;
            let mounts = mounts.clone();

            std::thread::spawn(move || -> Result<Vec<f64>, String> {
                barrier.wait();
                let runtime = tokio::runtime::Builder::new_current_thread()
                    .enable_all()
                    .build()
                    .map_err(|e| e.to_string())?;
                let vm_start = Instant::now();

                let mut sandbox = boot(SandboxBuilder::from_snapshot(snap.clone()).mounts(mounts))
                    .map_err(|e| e.to_string())?;
                let mut execs = Vec::with_capacity(iterations);

                for iter in 0..iterations {
                    let t = Instant::now();
                    runtime
                        .block_on(sandbox.run(source.as_str()))
                        .map_err(|e| e.to_string())?;
                    let exec_ms = t.elapsed().as_secs_f64() * 1000.0;

                    let t = Instant::now();
                    sandbox.restore(snap.clone()).map_err(|e| e.to_string())?;
                    let restore_ms = t.elapsed().as_secs_f64() * 1000.0;

                    println!(
                        "BENCH parallel vm={vm_id} iter={iter} \
                         exec_ms={exec_ms:.3} restore_ms={restore_ms:.3}"
                    );
                    execs.push(exec_ms);
                }

                let vm_total_ms = vm_start.elapsed().as_secs_f64() * 1000.0;
                let vm_throughput = iterations as f64 / (vm_total_ms / 1000.0);
                println!(
                    "BENCH parallel vm={vm_id} total_ms={vm_total_ms:.3} \
                     iterations={iterations} throughput={vm_throughput:.1}/s"
                );
                Ok(execs)
            })
        })
        .collect();

    let mut errors = Vec::new();
    let mut all_execs = Vec::new();
    for (i, h) in handles.into_iter().enumerate() {
        match h.join().unwrap_or_else(|_| Err("thread panicked".into())) {
            Ok(execs) => all_execs.extend(execs),
            Err(e) => errors.push(format!("vm {i}: {e}")),
        }
    }

    let wall_ms = wall_start.elapsed().as_secs_f64() * 1000.0;
    let total_calls = args.vms * args.iterations;
    let throughput = total_calls as f64 / (wall_ms / 1000.0);
    println!(
        "BENCH parallel summary vms={} iterations={} total_calls={total_calls} \
         wall_ms={wall_ms:.3} throughput={throughput:.1}/s",
        args.vms, args.iterations,
    );
    if !all_execs.is_empty() {
        print_summary("parallel", "exec_ms", &all_execs);
    }
    print_snapshot_size("parallel", &args.snapshot);
    print_rss("parallel");

    if !errors.is_empty() {
        return Err(errors.join("; ").into());
    }
    Ok(())
}

// ── Main ─────────────────────────────────────────────────────────

fn main() {
    let result = (|| -> CliResult<()> {
        let runtime = tokio::runtime::Builder::new_current_thread()
            .enable_all()
            .build()?;
        runtime.block_on(cli_main())
    })();
    let Err(e) = result else { return };
    // Workload failures have already cleared their kernel diagnostics.
    kernel_tail::print();
    // A script that failed has said why in the guest's output, and its
    // status is the command's, as when running it directly; a guest that
    // exited under a call is reported, with its status likewise.
    match e.downcast_ref::<Error>() {
        Some(Error::CallFailed { status }) => std::process::exit(*status),
        Some(Error::GuestExited { status }) => {
            eprintln!("error: {e}");
            std::process::exit(*status);
        }
        _ => {
            eprintln!("error: {e}");
            #[cfg(target_os = "macos")]
            if e.to_string().contains("HVF error: 0xfae94007") {
                // HV_DENIED: the binary lacks the hypervisor entitlement.
                // The command signs this binary, wherever it came from, via a
                // private temporary file.
                let exe = std::env::current_exe()
                    .map(|p| p.display().to_string().replace('\'', "'\\''"))
                    .unwrap_or_else(|_| "hluk".into());
                eprintln!(
                    "hint: sign hluk with the hypervisor entitlement:\n  \
                     p=$(mktemp) && printf '<?xml version=\"1.0\"?><plist version=\"1.0\"><dict>\
                     <key>com.apple.security.hypervisor</key><true/></dict></plist>' > \"$p\" \
                     && codesign -f -s - --entitlements \"$p\" '{exe}'"
                );
            }
            std::process::exit(1);
        }
    }
}

/// The guest kernel's latest messages, kept when no `--log-level` shows
/// them as they come, for a hluk failure they may explain: they are
/// Hyperlight's guest log, which it logs through `tracing` as target
/// `hyperlight_guest`, apart from the guest's output.
pub(crate) mod kernel_tail {
    use std::collections::VecDeque;
    use std::sync::Mutex;
    use tracing_subscriber::layer::{Context, SubscriberExt};

    const TARGET: &str = "hyperlight_guest";
    /// Bytes of the latest lines kept; older ones are dropped.
    const KEEP: usize = 16 * 1024;

    struct Tail {
        lines: VecDeque<String>,
        bytes: usize,
        /// Older lines dropped to keep `bytes` within `KEEP`.
        dropped: usize,
    }

    impl Tail {
        fn clear(&mut self) {
            self.lines.clear();
            self.bytes = 0;
            self.dropped = 0;
        }
    }

    static TAIL: Mutex<Tail> = Mutex::new(Tail {
        lines: VecDeque::new(),
        bytes: 0,
        dropped: 0,
    });

    struct Keep;

    impl<S: tracing::Subscriber> tracing_subscriber::Layer<S> for Keep {
        fn enabled(&self, metadata: &tracing::Metadata<'_>, _: Context<'_, S>) -> bool {
            metadata.target() == TARGET
        }

        fn on_event(&self, event: &tracing::Event<'_>, _: Context<'_, S>) {
            let mut fields = Fields::default();
            event.record(&mut fields);
            let line = match fields.module.as_deref() {
                Some(module) if !module.is_empty() => {
                    format!("kernel: [{module}] {}", fields.message)
                }
                _ => format!("kernel: {}", fields.message),
            };
            let mut tail = TAIL.lock().unwrap();
            tail.bytes += line.len();
            tail.lines.push_back(line);
            while tail.bytes > KEEP {
                let Some(old) = tail.lines.pop_front() else {
                    break;
                };
                tail.bytes -= old.len();
                tail.dropped += 1;
            }
        }
    }

    /// A guest log event's message, and the library that printed it
    /// (Hyperlight's `guest_module` field).
    #[derive(Default)]
    struct Fields {
        message: String,
        module: Option<String>,
    }

    impl tracing::field::Visit for Fields {
        fn record_str(&mut self, field: &tracing::field::Field, value: &str) {
            if field.name() == "guest_module" {
                self.module = Some(value.to_string());
            }
        }

        fn record_debug(&mut self, field: &tracing::field::Field, value: &dyn std::fmt::Debug) {
            if field.name() == "message" {
                self.message = format!("{value:?}");
            }
        }
    }

    /// Without the `log` bridge `init()` would add, which would turn on
    /// every dependency's `log` records for this layer to drop.
    pub fn install() {
        let _ = tracing::subscriber::set_global_default(tracing_subscriber::registry().with(Keep));
    }

    /// Print the lines kept on stderr, and forget them.
    pub fn print() {
        let mut tail = TAIL.lock().unwrap();
        if tail.dropped > 0 {
            eprintln!(
                "hluk: the kernel's last {} lines ({} before them left out):",
                tail.lines.len(),
                tail.dropped
            );
        }
        for line in &tail.lines {
            eprintln!("{line}");
        }
        tail.clear();
    }

    /// `result`, of the user's own code (a workload, a call, warm-up
    /// code), forgetting the lines kept when it failed by its own doing: a
    /// status of its own, an exit, or a call refused before it ran.  That
    /// is no hluk failure, and a shell's "not found" says enough.
    pub fn workload<T>(result: hyperlight_unikraft::Result<T>) -> hyperlight_unikraft::Result<T> {
        use hyperlight_unikraft::Error;
        if let Err(
            Error::CallFailed { .. } | Error::GuestExited { .. } | Error::CallTooLarge { .. },
        ) = &result
        {
            TAIL.lock().unwrap().clear();
        }
        result
    }
}

async fn cli_main() -> CliResult<()> {
    let cli = Cli::parse();

    // Not for the benchmarks, whose guests run side by side: one buffer
    // would mix their lines.
    if cli.log_level.is_none() && !matches!(cli.command, Command::Bench(_)) {
        kernel_tail::install();
    }
    if let Some(level) = cli.log_level {
        // RUST_LOG overrides --log-level when set; otherwise scope to the
        // library and this binary, so dependency noise doesn't leak through.
        let filter = EnvFilter::try_from_default_env().unwrap_or_else(|_| {
            EnvFilter::new(format!(
                "hyperlight_unikraft={level},hluk={level},hyperlight_guest={level}"
            ))
        });
        // And the guest kernel sends its messages to the most verbose
        // level the filter shows.
        let guest = filter
            .max_level_hint()
            .unwrap_or_else(|| tracing::level_filters::LevelFilter::from_level(level));
        let _ = GUEST_LOG_LEVEL.set(guest);
        tracing_subscriber::fmt()
            .with_env_filter(filter)
            .with_target(false)
            .with_writer(std::io::stderr)
            .init();
    }

    // One guest at a time, so skip Hyperlight's 512 pre-spawned helper
    // processes on Windows; `bench parallel` needs one per VM.
    #[cfg(windows)]
    hyperlight_unikraft::configure_surrogates(match &cli.command {
        Command::Bench(BenchCommand::Parallel(args)) => args.vms,
        _ => 0,
    });

    match cli.command {
        Command::Init(args) => cli::init(args),
        Command::Run(args) => cli::run(args).await,
        Command::Build(args) => cli::build(args),
        Command::Pull(args) => cli::pull(args),
        Command::Templates => cli::templates(),
        Command::Cache(args) => cli::cache(args),
        Command::Snapshot(cmd) => match cmd {
            SnapshotCommand::Save(args) => cmd_snapshot_save(args).await,
            SnapshotCommand::Run(args) => cmd_snapshot_run(args).await,
            SnapshotCommand::Key => {
                println!("{}", hyperlight_unikraft::SNAPSHOT_KEY);
                Ok(())
            }
        },
        Command::Bench(cmd) => match cmd {
            BenchCommand::Cold(args) => bench_cold(args).await,
            BenchCommand::ColdSnap(args) => bench_cold_snap(args).await,
            BenchCommand::WarmRestore(args) => bench_warm_restore(args).await,
            BenchCommand::WarmStateful(args) => bench_warm_stateful(args).await,
            BenchCommand::Parallel(args) => bench_parallel(args),
        },
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parse_envs_basic() {
        let input = vec!["KEY=value".into(), "DEBUG=1".into()];
        let envs = parse_envs(&input).unwrap();
        assert_eq!(envs, vec![("KEY", "value"), ("DEBUG", "1")]);
    }

    #[test]
    fn parse_envs_value_with_equals() {
        let input = vec!["CONN=host=db;port=5432".into()];
        let envs = parse_envs(&input).unwrap();
        assert_eq!(envs, vec![("CONN", "host=db;port=5432")]);
    }

    #[test]
    fn parse_envs_empty_value() {
        let input = vec!["EMPTY=".into()];
        let envs = parse_envs(&input).unwrap();
        assert_eq!(envs, vec![("EMPTY", "")]);
    }

    #[test]
    fn parse_envs_rejects_an_entry_without_equals() {
        let input = vec!["GOOD=1".into(), "no_equals".into()];
        let err = parse_envs(&input).unwrap_err();
        assert!(err.contains("no_equals"), "got: {err}");
    }

    #[test]
    fn parse_envs_empty_input() {
        let envs = parse_envs(&[]).unwrap();
        assert!(envs.is_empty());
    }

    #[test]
    fn parse_unix_rw_mount() {
        let mounts = parse_mounts(&["/tmp/share:/mnt/host".into()]).unwrap();
        assert_eq!(mounts.len(), 1);
        assert_eq!(mounts[0].host_path, PathBuf::from("/tmp/share"));
        assert_eq!(mounts[0].guest_path, "/mnt/host");
        assert!(!mounts[0].readonly);
    }

    #[test]
    fn parse_cached_mounts() {
        let mounts = parse_mounts(&[
            "/d:/mnt/b:ro:cache".into(),
            "/d:/mnt/c:cache:ro".into(),
            "/d:/mnt/d:ro".into(),
            "/d:/mnt/e:cache:ro:cache".into(),
        ])
        .unwrap();
        let seen: Vec<_> = mounts
            .iter()
            .map(|m| (m.guest_path.as_str(), m.readonly, m.cached))
            .collect();
        assert_eq!(
            seen,
            [
                ("/mnt/b", true, true),
                ("/mnt/c", true, true),
                ("/mnt/d", true, false),
                // An option is taken once: the rest is the path.
                ("/mnt/e:cache", true, true),
            ]
        );
    }

    #[test]
    fn parse_mounts_rejects_cache_without_ro() {
        for raw in [
            "/d:/mnt/a:cache",
            "/d:/mnt/a:cache:cache",
            r"C:\d:/mnt/a:cache",
        ] {
            let err = parse_mounts(&[raw.into()]).unwrap_err();
            assert!(err.contains("cache goes with ro only"), "{raw}: {err}");
            assert!(err.contains(&format!("{raw:?}")), "{raw}: {err}");
        }
    }

    #[test]
    fn parse_unix_ro_mount() {
        let mounts = parse_mounts(&["/data:/mnt/data:ro".into()]).unwrap();
        assert_eq!(mounts.len(), 1);
        assert_eq!(mounts[0].host_path, PathBuf::from("/data"));
        assert_eq!(mounts[0].guest_path, "/mnt/data");
        assert!(mounts[0].readonly);
    }

    #[test]
    fn parse_multiple_mounts() {
        let mounts = parse_mounts(&["/a:/mnt/a".into(), "/b:/mnt/b:ro".into()]).unwrap();
        assert_eq!(mounts.len(), 2);
        assert!(!mounts[0].readonly);
        assert!(mounts[1].readonly);
    }

    #[test]
    fn parse_windows_drive_rw() {
        let mounts = parse_mounts(&[r"C:\Users\data:/mnt/data".into()]).unwrap();
        assert_eq!(mounts.len(), 1);
        assert_eq!(mounts[0].host_path, PathBuf::from(r"C:\Users\data"));
        assert_eq!(mounts[0].guest_path, "/mnt/data");
        assert!(!mounts[0].readonly);
    }

    #[test]
    fn parse_windows_drive_ro() {
        let mounts = parse_mounts(&[r"D:\share:/mnt/host:ro".into()]).unwrap();
        assert_eq!(mounts.len(), 1);
        assert_eq!(mounts[0].host_path, PathBuf::from(r"D:\share"));
        assert_eq!(mounts[0].guest_path, "/mnt/host");
        assert!(mounts[0].readonly);
    }

    #[test]
    fn parse_relative_path() {
        let mounts = parse_mounts(&["./data:/mnt".into()]).unwrap();
        assert_eq!(mounts.len(), 1);
        assert_eq!(mounts[0].host_path, PathBuf::from("./data"));
        assert_eq!(mounts[0].guest_path, "/mnt");
    }

    #[test]
    fn parse_mounts_rejects_an_entry_without_colon() {
        let err = parse_mounts(&["invalid".into()]).unwrap_err();
        assert!(err.contains("invalid"), "got: {err}");
    }

    #[test]
    fn net_policy_none_by_default() {
        let (policy, listen) = parse_net_policy(false, &[], &[], &[]).unwrap();
        assert!(policy.is_none());
        assert!(listen.is_none());
    }

    #[test]
    fn net_policy_bare_net_is_allow_all() {
        let (policy, listen) = parse_net_policy(true, &[], &[], &[]).unwrap();
        assert!(matches!(policy, Some(NetworkPolicy::AllowAll)));
        assert!(listen.is_none());
    }

    #[test]
    fn net_policy_port_with_net_sets_listen() {
        let (policy, listen) = parse_net_policy(true, &[], &[], &[PortSpec::One(8080)]).unwrap();
        assert!(matches!(policy, Some(NetworkPolicy::AllowAll)));
        assert!(listen.is_some());
    }

    #[test]
    fn net_policy_port_with_allow_list_sets_listen() {
        let (policy, listen) =
            parse_net_policy(false, &["example.com".into()], &[], &[PortSpec::One(8080)]).unwrap();
        assert!(matches!(policy, Some(NetworkPolicy::AllowList(_))));
        assert!(listen.is_some());
    }

    #[test]
    fn port_spec_parses_port_range_and_all() {
        assert_eq!("8080".parse::<PortSpec>().unwrap(), PortSpec::One(8080));
        assert_eq!(
            "8000-8010".parse::<PortSpec>().unwrap(),
            PortSpec::Range(8000, 8010)
        );
        assert_eq!("all".parse::<PortSpec>().unwrap(), PortSpec::All);
        assert_eq!("ALL".parse::<PortSpec>().unwrap(), PortSpec::All);
        assert!("8010-8000".parse::<PortSpec>().is_err());
        assert!("http".parse::<PortSpec>().is_err());
        assert!("70000".parse::<PortSpec>().is_err());
    }

    #[test]
    fn net_policy_port_all_and_ranges() {
        let (_, listen) = parse_net_policy(true, &[], &[], &[PortSpec::All]).unwrap();
        assert!(listen.unwrap().allows(12345));
        let (_, listen) = parse_net_policy(
            true,
            &[],
            &[],
            &[PortSpec::One(22), PortSpec::Range(8000, 8010)],
        )
        .unwrap();
        let listen = listen.unwrap();
        assert!(listen.allows(22));
        assert!(listen.allows(8005));
        assert!(!listen.allows(9000));
    }

    #[test]
    fn net_policy_port_without_net_grants_no_outbound() {
        // --port alone names no policy: the library then lets the guest
        // serve on the port and reach nothing (see GuestConfig::new).
        let (policy, listen) = parse_net_policy(false, &[], &[], &[PortSpec::One(8080)]).unwrap();
        assert!(policy.is_none());
        assert!(listen.unwrap().allows(8080));
    }

    /// The script `script_exec` gets for `path`, or its error's text.
    fn script(path: &Path) -> Result<String, String> {
        match script_exec(path) {
            Ok(Exec::Code(code)) => Ok(code),
            Ok(other) => panic!("a script ran as {other:?}"),
            Err(e) => Err(e.to_string()),
        }
    }

    #[test]
    fn a_script_runs_as_the_text_read() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("main.py");
        std::fs::write(&path, "print('hi')\n").unwrap();
        assert_eq!(script(&path).unwrap(), "print('hi')\n");
    }

    #[test]
    fn a_missing_script_does_not_exist() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("nope.py");
        let err = script(&path).unwrap_err();
        assert_eq!(err, format!("script {} does not exist", path.display()));
    }

    #[test]
    fn a_directory_is_not_a_script() {
        let dir = tempfile::tempdir().unwrap();
        let err = script(dir.path()).unwrap_err();
        assert_eq!(
            err,
            format!("script {} is a directory, not a file", dir.path().display())
        );
    }

    #[test]
    fn a_script_that_is_not_text_gets_the_hint_for_a_binary() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("app");
        std::fs::write(&path, b"\x7fELF\x02\x01\x01\x00\xff\xfe").unwrap();
        let err = script(&path).unwrap_err();
        assert!(err.contains("is a compiled binary"), "got: {err}");
        assert!(
            err.contains(&format!(
                "--mount {}:/mnt/bin --exec /mnt/bin/app",
                dir.path().display()
            )),
            "got: {err}"
        );
    }

    #[cfg(unix)]
    #[test]
    fn a_script_hluk_may_not_read_says_why() {
        use std::os::unix::fs::PermissionsExt;
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("main.py");
        std::fs::write(&path, "print('hi')\n").unwrap();
        std::fs::set_permissions(&path, std::fs::Permissions::from_mode(0o000)).unwrap();
        // Root reads it all the same.
        if std::fs::read(&path).is_ok() {
            return;
        }
        let err = script(&path).unwrap_err();
        assert!(
            err.starts_with(&format!("cannot read script {}: ", path.display())),
            "got: {err}"
        );
        assert!(err.contains("ermission denied"), "got: {err}");
        assert!(!err.contains("compiled binary"), "got: {err}");
    }

    /// A pipe, as `<(…)` gives, is read once, and its text is what runs.
    #[cfg(unix)]
    #[test]
    fn a_script_from_a_pipe_runs() {
        use std::io::Write;
        use std::os::fd::AsRawFd;
        let (reader, mut writer) = std::io::pipe().unwrap();
        writer.write_all(b"print('piped')\n").unwrap();
        drop(writer);
        let path = PathBuf::from(format!("/dev/fd/{}", reader.as_raw_fd()));
        assert_eq!(script(&path).unwrap(), "print('piped')\n");
    }

    #[test]
    fn a_script_too_large_for_a_call_is_refused_before_the_guest_runs() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("big.py");
        std::fs::write(&path, "#".repeat(CALL_PAYLOAD_MAX + 1)).unwrap();
        let err = script(&path).unwrap_err();
        assert!(
            err.contains(&format!("a call of {} bytes", CALL_PAYLOAD_MAX + 1)),
            "got: {err}"
        );
        assert!(err.contains("--mount"), "got: {err}");
        std::fs::write(&path, "#".repeat(CALL_PAYLOAD_MAX)).unwrap();
        assert!(script(&path).is_ok());
    }
}
