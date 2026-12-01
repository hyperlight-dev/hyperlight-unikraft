# Benchmarks

## Modes

| Mode | Description |
|------|-------------|
| `cold` | Fresh boot (evolve) + dispatch, no snapshot. Measures end-to-end startup. |
| `cold-snap` | Load snapshot from disk + restore + dispatch. Measures cold-start from snapshot. |
| `warm-restore` | Load snapshot once, loop (dispatch + restore). Measures steady-state with memory reset. |
| `warm-stateful` | Load snapshot once, loop dispatch only. Measures pure execution overhead. |
| `parallel` | N concurrent VMs from the same snapshot. Measures throughput under contention. |

## Workloads

- **hello.py** — Minimal (`print("ok")`). Measures pure dispatch overhead.
- **compute.py** — CPU-bound (fibonacci + prime sieve). Measures compute performance.
- **stdlib.py** — Stdlib-heavy (json, re, collections, hashlib). Measures real-world library usage.
- **mount.py** — Writes and reads back a file on a host mount. It runs with `--mount`, and the snapshot is saved without mounts, so in the snapshot modes it measures the mount the kernel builds on resume: the path an embedder takes to run a script over host directories from a warm image.

## Usage

```sh
just bench python              # all modes, all workloads
just bench python cold-snap    # one mode only
```

## Output

Produces a compact summary table at the end, plus a machine-readable `bench-results.json` at the repo root for CI consumption (format: `customSmallerIsBetter` for [github-action-benchmark]).

## CI gate

CI runs every mode on Linux and Windows and charts the results per host OS at <https://hyperlight-dev.github.io/hyperlight-unikraft> (`dev/bench/<os>/<runtime>`), with a current-versus-main table in each job's summary. Ratios against the previous run only warn: the hosted runners vary by 10-30% (Linux) to 2x (Windows) between runs of the same commit. The gate is `limits.json`: a ceiling per runtime, host OS and metric (`ms`, or `MiB` for `snapshot-size`), using the metric names from `bench-results.json`. A timing over its ceiling may be another job's load on a shared runner, so `gate.sh` measures that workload alone in its mode again, with 10 samples where the mode takes a count (`BENCH_WORKLOADS`, `BENCH_SAMPLES` and `BENCH_RESULTS` narrow `just bench` and send its results elsewhere) and fails the job only if the second run is over the ceiling too; a `snapshot-size` over its ceiling fails at once. The charts keep the first run. Metrics not named are charted but not gated. The initial ceilings are about 2x (Linux) and 3x (Windows) the values seen on the hosted runners. `arm64.yml` does the same on the self-hosted arm64 runners, charting its nightly runs and gating those and the `ci/arm64` pull requests' too, as host OS `linux-arm64`, `macos-arm64` and `windows-arm64`, with ceilings about 3x the values seen there and at least 10 ms (1 ms for `warm-stateful`), as a time of a few milliseconds varies more than that between runs on a shared runner.

## Notes

The opt-in Rust driving benchmarks cover synchronous calls, async fan-out,
timers and ready/delayed TCP/UDP peers:

```sh
cargo test --release --test driving_bench -- --ignored --nocapture --test-threads=1
```

`async_submission_baseline` measures unprofiled sync calls, immediately ready
async calls with 1/16/64 callers, and four 40-KiB calls. Boot and ten warmups
per workload are excluded; each row reports sample count, median and p95.
For before/after comparisons use identical harnesses and rootfs images,
separately built and preserved executables (the kernel is embedded), and
alternating runs.
`async_driving_baseline` also enables profiling to report VM-entry counts.

**RSS:** The CLI reports `RssAnon` from `/proc/self/status` on Linux and the private working set (`GetProcessMemoryInfo`) on Windows — private resident memory only. This is the density-relevant metric: it scales linearly with VM count. Guest memory is backed differently on the two (anonymous mmap on Linux, file mapping on Windows), so values are comparable within an OS, not across.

**Snapshot size:** Reported as total bytes on disk (recursive `stat` of the snapshot directory). Same value on all platforms.

## TODO

- [ ] Integrate [pyperformance](https://pyperformance.readthedocs.io/) for standardized Python benchmarks alongside custom workloads.
- [ ] Bench other runtimes.

[github-action-benchmark]: https://github.com/benchmark-action/github-action-benchmark
