# agent-framework-remote rootfs — extends python-shell with agent-framework-core.
#
# Runs a Microsoft Agent Framework agent that calls the GitHub Models API over
# the network. The API token is passed at run time, never baked in.
#
# Build:  just build-rootfs agent-fw-remote examples/agent-framework/remote.Dockerfile
# Run:    hluk run --initrd build-elfloader/agent-fw-remote-rootfs.cpio \
#             --scratch-mb 512 --net --env GITHUB_TOKEN="$GITHUB_TOKEN" \
#             examples/agent-framework/remote.py
FROM hluk-python-shell-rootfs:latest AS base

FROM python:3.12-slim-bookworm@sha256:34386ef0cb081344d7ec1c103ba398e6e9f64e9ab3a1509accc92a4e24a07258 AS installer
COPY --from=base / /rootfs/
# opentelemetry-api 1.46.0 changed get_logger(), and agent-framework-core
# (through 1.26.0) fails at import with it: drop the pin once it is fixed there.
RUN pip install --no-cache-dir --target /rootfs/usr/local/lib/python3.12/site-packages \
        agent-framework-core 'opentelemetry-api<1.46' \
    && find /rootfs/usr/local/lib/python3.12/site-packages \
        \( -type d -name tests -o -type d -name __pycache__ \) -prune -exec rm -rf {} + 2>/dev/null || true

FROM scratch
COPY --from=installer /rootfs/ /
