# The guest rootfs for {{name}}: the published node base plus the packages
# package.json names. `hluk build` builds it and exports it as
# .hluk/rootfs.cpio; `hluk run` boots it.
#
# The guest runs the script with cwd = /, so require() resolves from
# /node_modules (Node's search walks up from the module's directory).
FROM node:22-alpine@sha256:1314fb30ec37592d5845e5a160d522c0e680972aa534549940b8d73bde88481a AS deps
WORKDIR /nm
COPY package.json .
RUN npm install --omit=dev --no-audit --no-fund

FROM {{base}}
COPY --from=deps /nm/node_modules /node_modules
