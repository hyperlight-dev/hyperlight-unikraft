// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 The Hyperlight Authors.

//! Concurrent commands, parking, snapshots, and descendant cleanup in one sandbox.
//! For a minimal single-command example, see `basic_command.rs`.
//!
//! From the repository root on Linux, with Docker, just, GCC, Rust, and KVM:
//!
//! ```sh
//! just build-rootfs c
//! mkdir -p build-elfloader/bins/c
//! gcc -O2 -Wall -static-pie -fPIE -pthread -o build-elfloader/bins/c/command examples/c/command.c
//! cargo run --features command --example sandbox_commands
//! ```
//!
//! This reuses the C command fixture; `just build-test-bins` also builds it.
//! Each wait drives its own process tree. There is no sandbox-wide run loop.

use std::{error::Error, io, io::Write, path::Path};

use futures::io::{AsyncBufReadExt, AsyncRead, BufReader};
use hyperlight_unikraft::{
    Mount, SandboxBuilder,
    command::{Child, ExitStatus, Stdio},
};

async fn report(name: &str, mut child: Child) -> Result<(), Box<dyn Error>> {
    let stdout = child.stdout.take();
    let stderr = child.stderr.take();
    let (status, (), ()) = futures::try_join!(
        child.wait(),
        async {
            report_lines(name, stdout, &mut io::stdout())
                .await
                .map_err(hyperlight_unikraft::Error::Wait)
        },
        async {
            report_lines(name, stderr, &mut io::stderr())
                .await
                .map_err(hyperlight_unikraft::Error::Wait)
        },
    )?;
    report_status(name, status);
    if !status.success() {
        return Err(io::Error::other(format!("{name} failed: {status:?}")).into());
    }
    Ok(())
}

fn report_status(name: &str, status: ExitStatus) {
    let color = if status.success() {
        "\x1b[1;32m"
    } else {
        "\x1b[1;31m"
    };
    match status.code() {
        Some(code) => {
            let message = if status.success() {
                "success"
            } else {
                "non-zero exit status"
            };
            println!("{color}[{name} exit code {code}: {message}]\x1b[0m");
        }
        None => println!(
            "{color}[{name} exit code unavailable: terminated by signal {}]\x1b[0m",
            status.signal().expect("exit status has a signal")
        ),
    }
}

async fn report_lines(
    name: &str,
    reader: Option<impl AsyncRead + Unpin>,
    writer: &mut impl Write,
) -> io::Result<()> {
    let Some(reader) = reader else {
        return Ok(());
    };
    let mut reader = BufReader::new(reader);
    let mut line = Vec::new();
    while reader.read_until(b'\n', &mut line).await? != 0 {
        write!(writer, "\x1b[1m[{name}]\x1b[0m ")?;
        writer.write_all(&line)?;
        if !line.ends_with(b"\n") {
            writeln!(writer)?;
        }
        writer.flush()?;
        line.clear();
    }
    Ok(())
}

#[tokio::main(flavor = "current_thread")]
async fn main() -> Result<(), Box<dyn Error>> {
    let root = Path::new(env!("CARGO_MANIFEST_DIR"));
    let sandbox = SandboxBuilder::from_initrd(root.join("build-elfloader/c-rootfs.cpio"))
        .mount(Mount::ro(root.join("build-elfloader/bins/c"), "/mnt/bin"))
        .scratch_mb(128)
        .echo_output(false)
        .boot_commands()?;

    let first = sandbox
        .command("/mnt/bin/command")
        .name("first")
        .args(["sleep", "150", "hello from the first command"])
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await?;
    let first_id = first.execution_id();
    // Snapshotting preserves this handle and its pending timer.
    let checkpoint = sandbox.snapshot().await?;
    first.park();
    let children = sandbox.children();
    for child in &children {
        println!(
            "\x1b[1m[execution {:?}]\x1b[0m pid={:?}, parked={}, completed={}",
            child.execution_id,
            child.pid,
            child.parked(),
            child.completed()
        );
        println!(
            "  name={:?}, program={:?}, args={:?}, cwd={:?}, stdio={:?}, env keys={:?}",
            child.name,
            child.program,
            child.args,
            child.cwd,
            child.stdio,
            child.env.keys().collect::<Vec<_>>()
        );
    }
    let first = sandbox
        .children()
        .by_id(first_id)
        .expect("the parked child is listed")
        .restore()
        .await?;
    let second = sandbox
        .command("/mnt/bin/command")
        .args(["sleep", "25", "hello from the second command"])
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .await?;

    // Both waits are polled concurrently, including their output drains.
    futures::try_join!(report("first", first), report("second", second))?;

    sandbox.restore(&checkpoint).await?;
    let first = sandbox
        .children()
        .by_name("first")
        .expect("the snapshot retains the named child")
        .restore()
        .await?;
    report("restored", first).await?;

    let mut tree = sandbox
        .command("/mnt/bin/command")
        .arg("tree")
        .stdout(Stdio::piped())
        .spawn()
        .await?;
    let stdout = tree.stdout.take().expect("stdout was configured as piped");
    // The root exits with 7; its sleeping descendant is automatically killed.
    let (status, ()) = futures::try_join!(tree.wait(), async {
        report_lines("tree", Some(stdout), &mut io::stdout())
            .await
            .map_err(hyperlight_unikraft::Error::Wait)
    },)?;
    report_status("tree root", status);
    println!("root exited; all remaining descendants were terminated");
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use futures::{FutureExt, StreamExt, TryStreamExt};

    #[tokio::test]
    async fn prefixes_each_line_and_terminates_partial_lines() {
        let mut output = Vec::new();
        report_lines("worker", Some(&b"first\n\nlast\xff"[..]), &mut output)
            .await
            .unwrap();
        assert_eq!(
            output,
            b"\x1b[1m[worker]\x1b[0m first\n\x1b[1m[worker]\x1b[0m \n\x1b[1m[worker]\x1b[0m last\xff\n"
        );
    }

    #[tokio::test]
    async fn empty_output_has_no_prefixed_line() {
        let mut output = Vec::new();
        report_lines("worker", Some(&b""[..]), &mut output)
            .await
            .unwrap();
        assert!(output.is_empty());
    }

    #[test]
    fn reports_complete_lines_before_eof() {
        let reader = futures::stream::iter([Ok::<_, io::Error>(b"early\npartial".to_vec())])
            .chain(futures::stream::pending())
            .into_async_read();
        let mut output = Vec::new();
        assert!(
            report_lines("worker", Some(reader), &mut output)
                .now_or_never()
                .is_none()
        );
        assert_eq!(output, b"\x1b[1m[worker]\x1b[0m early\n");
    }
}
