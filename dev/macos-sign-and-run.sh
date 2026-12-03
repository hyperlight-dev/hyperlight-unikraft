#!/usr/bin/env bash
# Cargo runner on macOS: Hypervisor.framework only serves a process whose
# binary carries the com.apple.security.hypervisor entitlement, so sign
# (ad hoc) each test or binary before running it, and the hluk binary a
# test runs.  Cargo names that one in CARGO_BIN_EXE_hluk when it runs an
# integration test.  It is no longer found from the test's own path: since
# 1.100, a test is built under target/<profile>/build/<package>/<hash>/out/,
# not target/<profile>/deps/.  The path is kept for a cargo that does not
# set the variable at run time.
set -Eeuo pipefail

entitlements="$(dirname "$0")/macos-entitlements.plist"
codesign -f -s - --entitlements "$entitlements" "$1"
hluk="${CARGO_BIN_EXE_hluk:-}"
if [ -z "$hluk" ] && [ "$(basename "$(dirname "$1")")" = deps ]; then
    hluk="$(dirname "$1")/../hluk"
fi
if [ -n "$hluk" ] && [ -f "$hluk" ] && [ ! "$hluk" -ef "$1" ]; then
    codesign -f -s - --entitlements "$entitlements" "$hluk"
fi
# Hypervisor.framework runs one sandbox of a process at a time, so tests on
# parallel threads gain nothing and one test's guest timers run out while
# another's sandbox holds the hypervisor.  Override with RUST_TEST_THREADS.
export RUST_TEST_THREADS="${RUST_TEST_THREADS:-1}"
exec "$@"
