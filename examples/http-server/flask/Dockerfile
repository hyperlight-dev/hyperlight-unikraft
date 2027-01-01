# Flask HTTP server rootfs — extends the slim agent rootfs with Flask.
#
# Build:  just build-rootfs http-flask examples/http-server/flask/Dockerfile
# Run:    hluk run --initrd build-elfloader/http-flask-rootfs.cpio \
#             --scratch-mb 256 --port 8080 examples/http-server/flask/server.py
# -arm64 when `just build-rootfs` builds for another platform
# (HLUK_ROOTFS_PLATFORM), so the base is that platform's image too.
ARG ROOTFS_SUFFIX=
FROM hluk-python-shell-rootfs${ROOTFS_SUFFIX}:latest AS base

# pip runs in a real Linux stage, then the packages are copied into the rootfs.
FROM python:3.12-slim-bookworm@sha256:632b142d1919e68b62ff253ce73cec78dc0ea7ae7809f096f50e36311ac3d0b2 AS installer
COPY --from=base / /rootfs/
RUN pip install --no-cache-dir --target /rootfs/usr/local/lib/python3.12/site-packages \
        flask

FROM scratch
COPY --from=installer /rootfs/ /
