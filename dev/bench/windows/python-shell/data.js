window.BENCHMARK_DATA = {
  "lastUpdate": 1797631281237,
  "repoUrl": "https://github.com/hyperlight-dev/hyperlight-unikraft",
  "entries": {
    "python-shell benchmarks": [
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "4cdb5dbeff65ff2884edcb481a447af4f2cff762",
          "message": "Replace with hyperlight-unikraft 0.13.0 (from hl-uk-mini); prior 0.12.x history preserved",
          "timestamp": "2026-09-12T18:48:12Z",
          "tree_id": "9902f340cc8a8a76ee16123c29e3ec3c981c5ded",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/4cdb5dbeff65ff2884edcb481a447af4f2cff762"
        },
        "date": 1789239880236,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1965.631,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1948.835,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1959.873,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 69.508,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 41.531,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 117.474,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 26.403,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 13.114,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 44.181,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.044,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 6.79,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 7.16,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.574,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.416,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.332,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.509,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 15.849,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 61.201,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "cb6b6e1eb13f0ad346a93e6ca28a0f1dd042df4c",
          "message": "kernel: source the Unikraft platform from upstream unikraft/unikraft@plat-hyperlight-v2\n\nThe kernel/unikraft submodule now points at the canonical\nunikraft/unikraft plat-hyperlight-v2 branch instead of the danbugs fork.\nSame commit (9eca1f0b), so the embedded kernel binary is unchanged.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-12T19:42:24Z",
          "tree_id": "c408dbd54aff44e0e30a89eeb097bf40aadf0f80",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/cb6b6e1eb13f0ad346a93e6ca28a0f1dd042df4c"
        },
        "date": 1789242480558,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1674.65,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1677.863,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1674.857,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 59.684,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 37.229,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 99.999,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 22.731,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 11.005,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 39.93,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.786,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.696,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.842,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.845,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.383,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.677,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 36.213,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 16.788,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 67.473,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "9502e7de06b5dd96cd87e944ede85dbafb2f5c7c",
          "message": "demos/urunc: build the python rootfs base before staging the urunc image\n\npublish-urunc's rootfs.Dockerfile is FROM hluk-python-rootfs:latest — a\nlocal build stage, not a registry image. The publish job never built it, so\nDocker tried to pull it from Docker Hub and failed. Build it first in stage.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-12T20:15:17Z",
          "tree_id": "62cee22f1881f7340cf5f2bdb2d37966edd7c7aa",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/9502e7de06b5dd96cd87e944ede85dbafb2f5c7c"
        },
        "date": 1789244391411,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1997.914,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 2005.416,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 2037.906,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 70.59,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 43.981,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 121.491,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 26.83,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 13.361,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 46.295,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.319,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.089,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 7.623,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.415,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.382,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.691,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 32.296,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 15.988,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 60.111,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "d41b90a58bb73653a019f8bfa3357ad0ef93ea15",
          "message": "demos/urunc: call _push from the repo root\n\nThe publish-urunc recipe cd'd into demos/urunc and then called `just _push`,\nwhich resolved to demos/urunc/Justfile (no _push there). Run the staging +\ndocker build in a subshell so _push runs against the root justfile.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-12T20:23:33Z",
          "tree_id": "4b667d4b38a0253453f3cf9cafc6f4477fce31ea",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/d41b90a58bb73653a019f8bfa3357ad0ef93ea15"
        },
        "date": 1789244855555,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1244.364,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1258.182,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1272.299,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 44.781,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 28.034,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 75.547,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.25,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 8.078,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.025,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.641,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.403,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 7.884,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.144,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.259,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.003,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 25.114,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 12.077,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 47.851,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "b36bb983867a5f5c9a8ca351f1e3ca339d9978ef",
          "message": "ci: pin crates-io-auth-action to a SHA (v1.0.5); drop stale git-deps note\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-12T21:02:16Z",
          "tree_id": "792a30b74831261ef4269f4aecbb46dcd993d811",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/b36bb983867a5f5c9a8ca351f1e3ca339d9978ef"
        },
        "date": 1789247202427,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1729.24,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1707.697,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1728.675,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.347,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 38.208,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 104.002,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 23.778,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 11.532,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.115,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.976,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.748,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.096,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.916,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.403,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.779,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 37.424,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 17.443,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 68.258,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "15a18a414bf59270698af375e24e5f942c365216",
          "message": "cargo: add required crates.io metadata (description, license, repository, readme)\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-12T21:10:44Z",
          "tree_id": "4092aa4c6bedbd45a68c5b62f3aedab79635ab16",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/15a18a414bf59270698af375e24e5f942c365216"
        },
        "date": 1789247711898,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1242.108,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1236.793,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1247.51,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 45.241,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 27.9,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 74.427,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.292,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 8.293,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 29.97,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.615,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.295,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 7.607,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.17,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.255,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.985,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 25.868,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 11.923,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 46.151,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36b94063b559dc15d8111264903d463d0039ca95",
          "message": "Merge pull request #114 from hyperlight-dev/coop-pause-vm-v0.14.0\n\nv0.14.0: cooperative step model for long-running guests",
          "timestamp": "2026-09-20T15:50:40-07:00",
          "tree_id": "ef82580ea34504b16e6480392c408ffc6e3644bb",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/36b94063b559dc15d8111264903d463d0039ca95"
        },
        "date": 1789945522620,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1708.354,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1866.129,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1719.762,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 65.344,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 39.51,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 100.88,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 23.96,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.801,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.705,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 18.23,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 14.797,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 15.096,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.902,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.487,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.624,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 38.575,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.95,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 56.514,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f54d18ca2245c5c776660a0b0b44196b67d0f437",
          "message": "Merge pull request #115 from hyperlight-dev/ci-bench-hardening\n\nci, bench: report a hung benchmark as itself, and show how far it got",
          "timestamp": "2026-09-22T10:58:32-07:00",
          "tree_id": "7698416ca212eb8142169d86ac58bfe176aa601f",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/f54d18ca2245c5c776660a0b0b44196b67d0f437"
        },
        "date": 1790100164742,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1677.862,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1666.482,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1692.315,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 61.768,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 38.704,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 97.954,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.63,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.802,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 34.011,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 15.258,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 14.924,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 15.399,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.154,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.513,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.731,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 25.42,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.928,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 50.291,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb62e312716e874ca205079533bb0caad699cf33",
          "message": "Merge pull request #116 from hyperlight-dev/v0.14.1-urunc-fixes\n\nFixes and additions from the urunc port: AF_UNSPEC disconnect, --port all, --resolv-conf",
          "timestamp": "2026-09-22T16:00:42-07:00",
          "tree_id": "f5acc639381de1da38f8591283ce7421427365e3",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/fb62e312716e874ca205079533bb0caad699cf33"
        },
        "date": 1790118277689,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1675.826,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1664.102,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1677.639,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 63.991,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 39.735,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 100.003,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.534,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.883,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.526,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 15.112,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 15.076,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 15.435,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.939,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.52,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.695,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.203,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.662,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 54.437,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "d67e68d6cf0b9852ba5e48f4d5d3981bb4f9bf98",
          "message": "demos: declare the urunc demo image's command\n\nAn OCI image says what it runs; Docker refuses to start one that says\nnothing, and the urunc demo image said nothing, so the README's own\n`docker run` line never worked. It ran everywhere else only because the\ndriver fell back to /entrypoint.py, a path that is the driver's business\nand should not be part of an image's contract.\n\nBake the workload at /app/hello.py and declare it as the image's CMD,\nwhich urunc passes to hluk as the guest command, and name Hyperlight in\nthe greeting. Refresh the README, which still described the urunc side\nas pending.\n\nVerified with the rebuilt image through hluk directly, `docker run` and\n`ctr run` with nothing after the image name.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-22T23:56:16Z",
          "tree_id": "685261fd60cbc7a91c107d588c6e04ffebbeb35b",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/d67e68d6cf0b9852ba5e48f4d5d3981bb4f9bf98"
        },
        "date": 1790121606016,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1663.657,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1653.71,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1669.147,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.924,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 39.426,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 100.294,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.428,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.723,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.814,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 15.01,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 14.859,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 15.229,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.899,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.541,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.722,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.429,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.74,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 53.679,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b4790d1626e2645dd1f00469311424be8cb2f94",
          "message": "Merge pull request #117 from hyperlight-dev/hostfs-mounts-on-resume\n\nv0.14.1: Restore a snapshot with any mounts",
          "timestamp": "2026-09-22T21:30:13-07:00",
          "tree_id": "9e7c5f5de22880c141cdcdd15811ec44d0aee070",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/2b4790d1626e2645dd1f00469311424be8cb2f94"
        },
        "date": 1790138078045,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1648.726,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1658.694,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1681.222,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1699.038,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 61.882,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 39.327,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 56.368,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 97.756,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.557,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.777,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 11.721,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.339,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 15.374,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 15.087,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 16.68,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 15.53,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.974,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.559,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.701,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.688,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 26.845,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.752,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 18.168,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 48.913,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93430ffb18831a6090b6c66d9c795aef2022da55",
          "message": "Merge pull request #118 from hyperlight-dev/hluk-init\n\nv0.14.2: projects, templates, a registry-pulled rootfs and warm snapshots",
          "timestamp": "2026-09-24T00:44:06-07:00",
          "tree_id": "1a8de55a9d9aad839d67227138cfc319403a8419",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/93430ffb18831a6090b6c66d9c795aef2022da55"
        },
        "date": 1790236200733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1657.866,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1666.871,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1685.03,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1703.317,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 63.363,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 39.37,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 58.186,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 102.898,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.438,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.839,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.455,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.511,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 15.339,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 15.158,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 17.056,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 15.63,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.924,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.541,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.167,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.838,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 26.542,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.51,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 19.193,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 50.01,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "a69e8856a5c1c315f5c392ae00e305010bf2fb63",
          "message": "release: v0.15.0\n\nBump the crate to 0.15.0 and move the changelog's Unreleased entries under [v0.15.0], keeping an empty Unreleased section. 0.15.0 rather than 0.14.3: Exec gains a variant.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-25T12:51:08-07:00",
          "tree_id": "34e87bd3c3bf6077f93c657ae90623f00de82235",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/a69e8856a5c1c315f5c392ae00e305010bf2fb63"
        },
        "date": 1790367105619,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1769.952,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1759.158,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1765.326,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1780.774,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 64.411,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 41.301,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 59.217,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 104.456,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.893,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.192,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.529,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 34.468,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 15.813,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 15.686,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 17.386,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 16.197,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.981,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.57,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.54,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.803,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.975,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.389,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 20.973,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 50.469,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 111.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 111.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 111.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 111.4,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "273ca74eda3ec0c3fad29b174768d1dcc9144b77",
          "message": "release: v0.16.0\n\nBump the crate to 0.16.0 and add the changelog's entries under\n[v0.16.0], keeping an empty Unreleased section.  0.16.0 rather than\n0.15.1: snapshots saved by 0.15 are refused, the host functions changed.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-26T14:45:37-07:00",
          "tree_id": "34908bd2c306a6bda57ad916877458945fd2fa55",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/273ca74eda3ec0c3fad29b174768d1dcc9144b77"
        },
        "date": 1790459362966,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 934.854,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 944.709,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 942.846,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 955.101,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 57.675,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 35.9,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 54.203,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 94.764,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.923,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.269,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.999,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.813,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.578,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.394,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.948,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.786,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.765,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.434,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.827,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.065,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.534,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.418,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 21.647,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 49.36,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 14,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "8f636e00cdf29e6c33ba0f578482c595d7827cf6",
          "message": "release: v0.17.0\n\nBump the crate to 0.17.0 and add the changelog's entries under\n[v0.17.0], keeping an empty Unreleased section.  0.17.0 rather than\n0.16.1: arm64 and macOS hosts are new, and guests see new behavior\n(Linux's siginfo for CPU-raised signals, SIGILL for SVE and SME).\nBump the snapshot contract for the new GetRandomBytes host function.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-09-28T23:29:16-07:00",
          "tree_id": "d3290c971a7d6c5468d1f0b4eb5961f43b18942b",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/8f636e00cdf29e6c33ba0f578482c595d7827cf6"
        },
        "date": 1790664486694,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 898.827,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 896.172,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 894.325,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 903.203,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 55.303,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 33.546,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 50.121,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 90.551,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.008,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.874,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 11.725,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.848,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 11.944,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 11.789,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.143,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.114,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.973,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.359,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.293,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.457,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 24.563,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.952,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 15.923,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 45.678,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 14,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "44ee170f171ed387cbeb530775edb913bbf687aa",
          "message": "examples, tests: check musl condition variables and futex requeues\n\nTwo C programs, built with musl in Alpine (glibc's condition variables\ndo not requeue): condvar broadcasts to four waiters fifty times and\nexpects every one to wake, and futex_requeue checks FUTEX_REQUEUE and\nFUTEX_CMP_REQUEUE against Linux's semantics, which it passes on Linux\ntoo.  Every wait has a deadline, so a kernel that loses a waiter fails\nthe test rather than hanging it, and the tests print which check failed.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-02T14:23:19Z",
          "tree_id": "c75fe4aa7f972e6f548fa3f3b9fb7a0e6026d448",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/44ee170f171ed387cbeb530775edb913bbf687aa"
        },
        "date": 1790954059136,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 928.817,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 923.006,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 925.879,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 934.101,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 57.571,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 35.086,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 52.517,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 95.798,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.571,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.217,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.483,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.131,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.225,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.139,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.607,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.302,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.698,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.439,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.545,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.544,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.506,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.185,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 19.27,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 49.459,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "57a491cd8c38c154e46fb7c78713a4bd9cf31a0c",
          "message": "ci: publish main's builds as the dev pre-release\n\nEach push to main whose CI passes publishes that commit's images, builds hluk for the four release targets pinned to them, moves the dev tag and replaces the dev pre-release, then deletes the dev images of all but this build and the one before.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-02T15:35:52Z",
          "tree_id": "9225836f73e02859f996924c72fa772985e99809",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/57a491cd8c38c154e46fb7c78713a4bd9cf31a0c"
        },
        "date": 1790955583877,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 945.93,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 935.309,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 940.398,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 954.839,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 58.478,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 36.33,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 53.456,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 97.493,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.821,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.176,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.537,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 34.52,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.382,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.222,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.587,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.587,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.841,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.42,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.604,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.818,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.116,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.208,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 20.309,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 50.054,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "66d6f70039271bdfb443f9273dc0f285a341563c",
          "message": "README: say how hluk is pronounced\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-02T17:16:20Z",
          "tree_id": "989ffe030b778bd802adae626678a846769c2384",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/66d6f70039271bdfb443f9273dc0f285a341563c"
        },
        "date": 1790961629240,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 928.255,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 927.66,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 944.196,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 950.178,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 57.328,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 35.363,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 52.691,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 96.34,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.729,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.27,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.31,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.788,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.367,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.216,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.529,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.57,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.926,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.51,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.527,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.931,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.563,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.278,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 19.797,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 50.183,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "146c71d599ce601df254149340486f5f532bb563",
          "message": "site: match hyperlight.org\n\nThe site now reads as part of hyperlight.org: its colors (Starlight's\nblue-gray neutrals and blue accent, in light and dark), a header like\nits nav bar that links back to it, and the Hyperlight logo for the mark\nand the favicon in place of a project-specific one. hyperlight.org takes\nthis site's fonts in turn, so the two match both ways.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-02T23:27:04Z",
          "tree_id": "03011ad5ad3b3f629476eda7584e89ce79c692a2",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/146c71d599ce601df254149340486f5f532bb563"
        },
        "date": 1790983833131,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 588.704,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 594.741,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 598.584,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 604.179,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 39.185,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 22.445,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 33.536,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 61.985,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.242,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.058,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.062,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 21.643,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 6.722,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 6.776,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 7.788,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 7.016,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.641,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.207,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.29,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.695,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 15.354,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.431,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.658,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.527,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 14,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "3df47f64f99229e3cebef07b22ba948c69e1398c",
          "message": "site: stop narrow phones from scrolling sideways\n\nAt 375px the template picker made the page 4px wider than the screen,\nand at 320px the platform table did, by 11px. The template grid's one\ncolumn can now shrink below its content, and below 340px the table\nbreaks \"Hypervisor.framework\" rather than widening the page.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-02T23:41:32Z",
          "tree_id": "07515b9b26e279dec1882c4b82f82d6b214986af",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/3df47f64f99229e3cebef07b22ba948c69e1398c"
        },
        "date": 1790984722499,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 945.301,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 936.086,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 949.445,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 966.934,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 59.02,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 35.892,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 54.129,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 98.373,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.948,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.347,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.91,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 34.545,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.509,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.453,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.907,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.76,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.881,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.391,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.514,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.941,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.302,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.314,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 19.918,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 50.072,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 14,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "94942a874aef08d441b8a738e5d2a47f97f72cb4",
          "message": "docs: static Linux release binaries\n\nRELEASE.md names the musl targets, and the changelog records the change\nand why, for the release notes.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-14T12:30:04-07:00",
          "tree_id": "ad5bb11a764997b5e38ec138f1dea2671988a457",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/94942a874aef08d441b8a738e5d2a47f97f72cb4"
        },
        "date": 1792006432329,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 918.974,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 912.143,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 924.457,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 933.214,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 58.137,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 34.5,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 51.615,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 94.416,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.326,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.146,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.22,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.117,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.156,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.048,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.493,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.289,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.87,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.384,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.337,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.531,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.47,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.304,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 20.22,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 48.903,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "a85c89b2ac6119a3449948cd44db95de40222b22",
          "message": "CHANGELOG: the review fixes for guest output and vfork\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-14T13:57:10-07:00",
          "tree_id": "71dcbfc8af1e5a883b501a7afe0de9b6f1def86c",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/a85c89b2ac6119a3449948cd44db95de40222b22"
        },
        "date": 1792012587365,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 921.01,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 912.412,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 920.198,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 949.338,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 58.055,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 33.819,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 51.541,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 96.269,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.128,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.735,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 11.42,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.215,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.181,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.04,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.452,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.467,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.901,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.294,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.415,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.492,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.033,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.658,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 17.931,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 49.61,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 14,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "cf458a07ed847f06d78284998a5beb13dc9fb426",
          "message": "hluk: keep no guest output in the CLI\n\nhluk run, hluk snapshot and hluk bench echo the guest's output as it is\nwritten and never drain it, yet kept all of it: a long-running guest\nthat kept printing grew the process without end (200 MiB of output\npeaked at 288 MB RSS, 80 MB now).  Every CLI boot now goes through one\nhelper that sets output_limit(0); the output still reaches the terminal.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-14T20:59:52Z",
          "tree_id": "1d4e4ff87b2a7f7b79fefdd62bc0c1efd249c12b",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/cf458a07ed847f06d78284998a5beb13dc9fb426"
        },
        "date": 1792014058317,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 628.252,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 624.999,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 674.557,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 652.486,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 40.566,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 24.494,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 38.561,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 65.159,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.867,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.182,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.655,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 23.389,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.197,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.349,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 8.597,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 7.582,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.614,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.135,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.404,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.937,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 15.688,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.419,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.665,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 30.77,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 14,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "5624423bf19e44e31acd2787a9627cfff0f8e72d",
          "message": "README: a shell script and a shell REPL in python-shell\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-15T16:58:11Z",
          "tree_id": "9a8ca7da9cfb0ed6263af8129450f9cb85ab968a",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/5624423bf19e44e31acd2787a9627cfff0f8e72d"
        },
        "date": 1792083945364,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 924.242,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 890.199,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 887.218,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 896.496,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 55.604,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 34.473,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 49.318,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 90.511,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 16.988,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.96,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 11.549,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.683,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 11.857,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 11.715,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 12.917,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 11.891,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.772,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.297,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.137,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.223,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 25.268,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.377,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 16.054,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.843,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.5,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 14,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "50a2e4593f3a9d2062fc0da091896f88a713f292",
          "message": "ci: enable Dependabot version updates\n\nMonthly grouped updates for cargo, GitHub Actions and the Dockerfiles'\nbase images. Docker gets digest refreshes and patch releases only; rust\nand powershell images, Hyperlight minors and majors, and the local hluk-*\nrootfs images are left to be bumped by hand. Majors outside the wasmtime\ngroup and typos come as their own pull requests.\n\nFixes #135\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-15T17:09:56Z",
          "tree_id": "f5920b16c41cd2490c0da38cd837c961e3430f19",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/50a2e4593f3a9d2062fc0da091896f88a713f292"
        },
        "date": 1792085392974,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 957.791,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 949.449,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 948.163,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 951.055,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 59.823,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 37.165,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 55.785,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 97.544,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.282,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.43,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.999,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 34.184,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.739,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.51,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.216,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.89,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.966,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.388,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.535,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.71,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.401,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.464,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 21.27,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 49.483,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "e5aaa2fbf54c8bad953ab97ecc36e5dcdd51e27a",
          "message": "CHANGELOG: Rust 1.99, the static arm64 wasmtime image\n\nFixes #129\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-15T17:38:20Z",
          "tree_id": "d00bd1550d12b4b9f20b74cf8c28c62671bec5d8",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/e5aaa2fbf54c8bad953ab97ecc36e5dcdd51e27a"
        },
        "date": 1792087221910,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 640.317,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 624.331,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 655.036,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 666.44,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 41.188,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 24.671,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 39.421,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 71.718,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 12.143,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.399,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.058,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 24.411,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.218,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.221,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 8.696,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.001,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.67,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.176,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.393,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.564,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.284,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.875,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.227,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 33.403,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 12,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "39a850213d054eff389dbc1fae173accf8c86021",
          "message": "Merge pull request #149 from hyperlight-dev/dependabot/github_actions/dtolnay/rust-toolchain-e2a55d2ffb04f378e9626c28d38b36d230d1e12f\n\nbuild(deps): bump dtolnay/rust-toolchain from 02cb101ec7c40f2c49e1d9714d64511d8e1b74de to e2a55d2ffb04f378e9626c28d38b36d230d1e12f",
          "timestamp": "2026-10-15T11:48:52-07:00",
          "tree_id": "bde23d89676bc7c70bbba15443e128be8ada7032",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/39a850213d054eff389dbc1fae173accf8c86021"
        },
        "date": 1792091321260,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 945.342,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 950.206,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 955.541,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 972.441,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 66.421,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 37.824,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 67.069,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 102.362,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.955,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.939,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 15.592,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.365,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.514,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.316,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 12.945,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.784,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.969,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.319,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.62,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.875,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 22.708,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.292,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 16.742,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 39.951,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.6,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 19,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "f74bf3de6eff6a68244957dc244e19cc06a28bdb",
          "message": "kernel: fix starting, waiting for and stopping processes\n\nBump the kernel to the unikraft process and signal fixes\n(plat-hyperlight-v2 3c363e9d -> 51d0bd8a), each reproduced in a guest\nand, the generic ones, on stock QEMU/KVM:\n\n- wait() for a still-running child never woke unless it waited for any\n  child, and the guest deadlocked; with several waiting threads, or a\n  child gone some other way, waiters could sleep for good.  A parent\n  paused in sigsuspend() never woke for a child's SIGCHLD, so a shell's\n  `cmd & wait` hung; sigsuspend() never ran the handler of the signal\n  it unblocked, and pause() and sigsuspend() returned for signals they\n  do not take.\n- A killed process lived until its threads next left a system call: a\n  timeout's kill waited out a sleep and never ended a reader of a pipe.\n  Its blocked calls are now interrupted and unwind, releasing what they\n  hold.  A vfork parent resumed under its running child when another\n  thread or child of its exited, and a process could end under one.\n- One process group and session: setsid() failed, and killpg() and\n  kill(0) signalled every process, the caller's supervisor and init\n  included.  execve kept the old image's signal handlers.\n- execve of a missing file failed with EINVAL, not ENOENT; kill() of a\n  pid past the table and pthread_kill(t, 0) crashed the kernel; a full\n  signal queue refused SIGKILL and SIGTERM, and crashed the kernel on a\n  child's exit.\n- A program out of memory crashed the kernel rather than being killed;\n  it is killed now, though a child out of memory with others running\n  still crashes the kernel as its memory is freed.\n- select() called a new listener, a drained listener and a drained\n  connection readable, so a socketserver's shutdown() never returned.\n\nprocess_demo.py (20 steps), server_shutdown.py, the sigsuspend and\nvfork_wake C checks, and the tests that run them and an out-of-memory\nguest, crash, hang or fail on the old kernel.  Five CPython conformance\nmodules that crashed or hung pass now (test_docxmlrpc, test_dtrace,\ntest_httpservers, test_imaplib, test_robotparser) and leave the known\nfailures, with nine that pass on the old kernel too; test_fcntl and\ntest_wait3 fail rather than crash.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-15T12:35:58-07:00",
          "tree_id": "d934322a1fc8d822ddeab6dc2554bc43bcb06e02",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/f74bf3de6eff6a68244957dc244e19cc06a28bdb"
        },
        "date": 1792094046951,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1210.05,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1211.942,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1217.939,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1227.36,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 82.279,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 48.405,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 73.645,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 114.739,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 23.935,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 8.476,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 16.729,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 39.516,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.221,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 11.986,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.367,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.527,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.842,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.344,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.721,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.983,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.654,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.089,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 23.366,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 47.502,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "0414e5a04fdc200302c3031977cf48903e620507",
          "message": "conformance: skip test_gc until a sleeping thread wakes on time (#157)\n\ntest_trashcan_threads sleeps 1 s in its main thread while two threads allocate in a loop of short sleeps.  The main thread wakes late or not at all, and the guest runs out of memory: intermittent on main (Windows), every time with this branch's kernel, whose change shifts the timing without touching sleeping or scheduling.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-15T22:19:47Z",
          "tree_id": "22a21e9b722c6abe7e20755744c3a51e7f634f2b",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/0414e5a04fdc200302c3031977cf48903e620507"
        },
        "date": 1792106060863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 967.798,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 969.639,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 966.824,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 988.654,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.599,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 38.336,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 57.754,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 91.193,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.85,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.463,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.644,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.967,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.773,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.511,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.365,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.89,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.386,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.454,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.631,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.601,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 29.236,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.579,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 22.877,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 46.504,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "7ed4eb137c6285f8c478ff87d55441969a797490",
          "message": "tests: retry the HTTP GET examples when the server fails\n\ndotnet_jit_http_get, java_http_get, node_http_get and python_http_get\nfetch httpbin.org, which answers 502 often enough to fail CI on pull\nrequests that have nothing to do with networking.  A 5xx is the\nservice's failure, not the guest's, so the example now runs again, up\nto three times, 2 s then 5 s apart, each time in a fresh sandbox (a\nreused one keeps the failed attempt's sockets).  A run that fails any\nother way, or gets any other status, still fails the test at once: a\nDNS or connection error exercises the guest's resolver and network\nstack, which an outside request is there to test.  The output keeps\nevery attempt, and a retry is a CI warning, so retries that become the\nrule are seen.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-15T23:33:56Z",
          "tree_id": "f8e915338b960b068abc60350203c611e711ceec",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/7ed4eb137c6285f8c478ff87d55441969a797490"
        },
        "date": 1792108036792,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 970.736,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 974.663,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 986.722,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 987.873,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.689,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 39.301,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 58.028,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 89.464,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.661,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.444,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.205,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.441,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.674,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.587,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.265,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.863,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.097,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.41,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.575,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.765,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 30.075,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.767,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 22.633,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 47.308,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "78e0b8e182040f5ba7eaa51342ce0e2508d424e1",
          "message": "CHANGELOG: Dependabot version updates, ci-passed waiting for arm64\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-15T23:43:36Z",
          "tree_id": "1a20c20e1116abff820839863e1572fac775de9c",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/78e0b8e182040f5ba7eaa51342ce0e2508d424e1"
        },
        "date": 1792108849645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 964.491,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 963.697,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 956.182,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 998.198,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.434,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 38.829,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 58.924,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 88.967,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.906,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.543,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 14.08,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.413,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.878,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.758,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.65,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.05,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.098,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.398,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.679,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.037,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.542,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.303,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 23.695,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 47,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "965ab21cce2cd6b964bd1baf2693aaafbfcddd6a",
          "message": "Merge pull request #160 from hyperlight-dev/dependabot/cargo/demos/pptx-gen/cargo-8681492501\n\nbuild(deps): bump rustls from 0.23.43 to 0.23.46 in /demos/pptx-gen in the cargo group across 1 directory",
          "timestamp": "2026-10-15T17:18:46-07:00",
          "tree_id": "d67a478738c1505c7a8e7d4ea172fd156040381e",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/965ab21cce2cd6b964bd1baf2693aaafbfcddd6a"
        },
        "date": 1792110153686,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 954.873,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 957.018,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 966.476,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1010.459,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 63.32,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 38.155,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 58.805,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 92.818,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.833,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.293,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 14.805,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.932,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.851,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.407,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.785,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.157,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.183,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.392,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.61,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.506,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 29.11,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.467,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 24.289,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 47.031,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 17,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75f065e006970a3a21e49a0576e0e6134abdcaea",
          "message": "Merge pull request #161 from hyperlight-dev/dependabot/cargo/drivers/wasmtime/driver/wasmtime-e909ad153e\n\nbuild(deps): bump wasmparser from 0.259.0 to 0.261.0 in /drivers/wasmtime/driver in the wasmtime group across 1 directory",
          "timestamp": "2026-10-15T17:22:38-07:00",
          "tree_id": "cfcc3acee37fd110882e74bbe37b8fca3db55260",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/75f065e006970a3a21e49a0576e0e6134abdcaea"
        },
        "date": 1792111360750,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 950.536,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 946.558,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 975.988,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1005.08,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 61.63,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 37.983,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 57.976,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 88.442,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.407,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.585,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 14.554,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.693,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.809,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.745,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.912,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.831,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.89,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.399,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.136,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.799,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.297,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.695,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 24.682,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 46.326,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "a2ad7ab464bbd46b49798452281b848e47f3cea5",
          "message": "release: v0.18.0\n\nBump the crate to 0.18.0 and add the changelog's entries under\n[v0.18.0], keeping an empty Unreleased section.  0.18.0 rather than\n0.17.1: the host transport moves to Hyperlight 0.18's virtqueues, the\nhost functions changed (HostWrite, HostWriteErr), and snapshots and\nnative kernels built for 0.17 are refused.  The snapshot contract was\nalready bumped with those changes; the kernel moved too, which rolls\nthe snapshot key by itself.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-16T00:22:52Z",
          "tree_id": "3a351f900d4e88ce267f6dd00a34cd41f2385049",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/a2ad7ab464bbd46b49798452281b848e47f3cea5"
        },
        "date": 1792112309396,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 696.822,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 717.507,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 741.995,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 701.831,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 44.719,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 28.006,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 41.54,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 62.31,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 13.377,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.725,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.763,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 22.86,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.325,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.338,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.609,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.289,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.151,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.291,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.801,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.856,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 19.75,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.584,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 15.552,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 31.698,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 17,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8f5a055c47b9c60ec3a50eeb83fc836e8217d08",
          "message": "Merge pull request #163 from hyperlight-dev/smolagents-integration\n\nAdd smolagents-hyperlight, a smolagents executor in a micro-VM",
          "timestamp": "2026-10-19T00:37:27-07:00",
          "tree_id": "3bc95c35b2f14ffb9bb7f2329897ba862f85be4a",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/d8f5a055c47b9c60ec3a50eeb83fc836e8217d08"
        },
        "date": 1792395670070,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 946.52,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 953.375,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 962.339,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 973.399,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.398,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 38.381,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 56.36,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 88.574,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.906,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.393,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.517,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.53,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.669,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.411,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.304,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.766,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.987,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.408,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.665,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.935,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 29.767,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.733,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 21.273,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 45.242,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "e1aa358ed7a3ddf787b46d9b676277000c75fcf1",
          "message": "integrations/smolagents: release 0.1.1\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-19T13:13:38Z",
          "tree_id": "bce20460e72585f23122a2282bddaca743187a36",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/e1aa358ed7a3ddf787b46d9b676277000c75fcf1"
        },
        "date": 1792415845157,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 958.225,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 987.053,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1009.282,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 983.827,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.527,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 39.879,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 57.697,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 89.64,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.711,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.937,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.294,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.066,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.636,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.712,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.261,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.75,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.967,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.417,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.659,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.584,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.656,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.019,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 23.771,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 46.384,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "c962ba0ae148a858d9f2ee79ec6bbaa4b90d9597",
          "message": "README, CHANGELOG, docs/RELEASE.md: mcp-server-hyperlight\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-20T06:56:43Z",
          "tree_id": "d76923ae19bdf0b4c4b4bd38aec58c5340d50e04",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/c962ba0ae148a858d9f2ee79ec6bbaa4b90d9597"
        },
        "date": 1792480359488,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 938.406,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 939.203,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 945.083,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 946.32,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 61.231,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 37.598,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 54.962,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 87.379,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.117,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.161,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.848,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.03,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.645,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.337,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.076,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.616,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.007,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.383,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.531,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.551,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.381,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.052,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 22.641,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.931,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "dcb8b5010494132b990c75525c5dd4c6a29bbe01",
          "message": "CHANGELOG: Windows arm64 CI\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-20T08:13:51Z",
          "tree_id": "4c13bd809aac1b0ac04baedecd9575615c8eb1eb",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/dcb8b5010494132b990c75525c5dd4c6a29bbe01"
        },
        "date": 1792485319720,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 716.688,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 715.343,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 721.176,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 731.522,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 46.393,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 28.442,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 43.175,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 66.173,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 14.191,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.03,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.988,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 23.866,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.675,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.439,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.623,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.588,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.227,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.325,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.931,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.874,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 20.299,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.795,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 14.667,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 32.739,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "69c1d8ccb57090793642dd64bcb5d6456c76aff2",
          "message": "Merge pull request #168 from hyperlight-dev/fix-py-flush\n\ndrivers: flush Python's stdout and stderr when a call ends",
          "timestamp": "2026-10-20T20:47:31-07:00",
          "tree_id": "fdf5c27204ba52f7bc2ffa80733cdd37b2fa8eb8",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/69c1d8ccb57090793642dd64bcb5d6456c76aff2"
        },
        "date": 1792555517968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 699.003,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 690.177,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 696.949,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 706.515,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 44.789,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 27.623,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 40.574,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 62.867,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 13.61,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.609,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.979,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 22.5,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 8.14,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.728,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 9.014,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.154,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.861,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.315,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.517,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.588,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.523,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.24,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 13.339,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 31.046,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a7fb4a0d785960dcd128e3d3d0fd69599fce5293",
          "message": "Merge pull request #167 from hyperlight-dev/clickhouse-udf\n\nintegrations/clickhouse: untrusted Python UDFs for ClickHouse in micro-VMs",
          "timestamp": "2026-10-20T21:16:07-07:00",
          "tree_id": "06b079ed25f8283740ae2c14d6f7717373c5159d",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/a7fb4a0d785960dcd128e3d3d0fd69599fce5293"
        },
        "date": 1792556503697,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 968.38,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1051.064,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1042.605,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 959.462,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 69.172,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 43.439,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 56.967,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 90.278,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 20.942,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.604,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.46,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 35.135,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.743,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 14.323,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.101,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 14.983,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 4.38,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.596,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.851,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.01,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.41,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.824,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 22.015,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 46.101,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5efba5f4f34cfb410a130c3e3e0e8aea7334bfaa",
          "message": "Merge pull request #169 from hyperlight-dev/windows-arm64-guests\n\nWindows arm64 guests: shareable arm64 pages, initrd clear of WHP's GIC",
          "timestamp": "2026-10-20T23:03:22-07:00",
          "tree_id": "4389426a93fa5c7703812621980a540796254f93",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/5efba5f4f34cfb410a130c3e3e0e8aea7334bfaa"
        },
        "date": 1792562782407,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 708.225,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 704.124,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 707.404,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 735.885,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 45.376,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 27.709,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 41.615,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 63.507,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 13.68,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.822,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 10.287,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 22.863,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 8.127,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 8.029,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 9.138,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.248,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.879,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.258,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.69,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.791,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.78,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.247,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 16.354,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 30.828,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "f5bcafc73642f096bec5468a9c73f1298de89926",
          "message": "CHANGELOG, docs/RELEASE.md: MCP Registry and Desktop Extension releases\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-21T06:06:16Z",
          "tree_id": "63d8957dc45c01ebfdc0e04feb8dec8ab2489ed8",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/f5bcafc73642f096bec5468a9c73f1298de89926"
        },
        "date": 1792563773143,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 946.172,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 946.423,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 960.862,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1011.248,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.489,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 37.767,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 61.229,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 86.615,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.777,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.279,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.717,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.274,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.511,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.468,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.222,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.683,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.046,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.446,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.99,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.535,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 29.317,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.296,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 22.381,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 45.084,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "290ab8c812127f57f11306401f31436b609ff36f",
          "message": "Merge pull request #174 from hyperlight-dev/arm64-parity\n\narm64: CI parity with x86 on Linux, macOS and Windows",
          "timestamp": "2026-10-21T11:37:21-07:00",
          "tree_id": "e226581d7a42a090dbb0789dfdd0f8502b6cd919",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/290ab8c812127f57f11306401f31436b609ff36f"
        },
        "date": 1792608092611,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 910.417,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 904.615,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 917.919,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 923.124,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 58.539,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 35.912,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 53.33,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 82.416,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 17.793,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.861,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.894,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 30.341,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.193,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.027,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 13.547,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.344,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.028,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.368,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.381,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.335,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 25.47,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.197,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 18.815,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 41.519,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 17,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba9e757928837e5a6b6373b7c9f5e234e65da8d2",
          "message": "Merge pull request #176 from hyperlight-dev/dependabot-composite-actions\n\ndependabot.yml: update the composite actions' pins too",
          "timestamp": "2026-10-21T12:13:35-07:00",
          "tree_id": "83d2dfeb82e93e1f29f0cda955a23a4a33cc9a37",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/ba9e757928837e5a6b6373b7c9f5e234e65da8d2"
        },
        "date": 1792610253167,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1130.818,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1107.404,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1117.251,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1117.827,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 76.565,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 46.457,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 70.836,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 105.942,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 22.653,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 7.742,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 16.112,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 35.161,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.738,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 10.407,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 12.53,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.905,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.759,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.396,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.405,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.589,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 26.515,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.827,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 21.608,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 42.652,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7ac0437956f8b3d15a94189d3db510db7ab1b535",
          "message": "Merge pull request #179 from hyperlight-dev/net-filter\n\nnet_policy: NetworkPolicy::Filter, a destination filter the embedder decides with",
          "timestamp": "2026-10-21T15:45:26-07:00",
          "tree_id": "e99e2cd943d345907926f62ec45bde996ed8f2e1",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/7ac0437956f8b3d15a94189d3db510db7ab1b535"
        },
        "date": 1792623877014,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 692.493,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 691.054,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 698.998,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 703.84,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 44.482,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 27.038,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 40.677,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 64.479,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 13.438,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.398,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.777,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 23.343,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.19,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.075,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.283,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.33,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.281,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.32,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.832,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.021,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 19.75,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.267,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 15.03,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 32.462,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a7facb316caae77e6a277a03873cad6481c9035e",
          "message": "Merge pull request #177 from hyperlight-dev/dependabot/github_actions/dot-github/actions/arm64-host/actions-a055b02c66\n\nbuild(deps): bump astral-sh/setup-uv from 10.2.0 to 10.3.0 in /.github/actions/arm64-host in the actions group across 1 directory",
          "timestamp": "2026-10-21T16:13:59-07:00",
          "tree_id": "3b7d6b6c8ee5c3e379bb2272d1dc7f9e43412178",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/a7facb316caae77e6a277a03873cad6481c9035e"
        },
        "date": 1792624690763,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 958.885,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 971.007,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 979.827,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 984.307,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 64.315,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 38.471,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 58.002,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 89.969,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 19.063,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.489,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.998,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.698,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.757,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.609,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.463,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.125,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.062,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.443,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.562,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.134,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 29.341,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.349,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 21.567,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 46.583,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 17,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47bc9e250df9f76c9294639421c0f37533c0817d",
          "message": "Merge pull request #181 from hyperlight-dev/fs-backend\n\nhostfs: FsBackend, mounts served by the embedder",
          "timestamp": "2026-10-21T16:42:55-07:00",
          "tree_id": "f2a5ebd44efd1940857eac717abaa36be33cc8a1",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/47bc9e250df9f76c9294639421c0f37533c0817d"
        },
        "date": 1792627377625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 935.865,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 949.721,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 969.463,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 952.834,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 61.778,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 39.23,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 57.734,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 84.916,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.247,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.438,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.831,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 30.586,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.608,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.531,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.21,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.789,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.093,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.508,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.621,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.594,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 29.043,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.693,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 23.353,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.838,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 17,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "b11c33e8d180dd06ce5087a575a77100c029fef4",
          "message": "arm64-host: a job-scoped hluk cache\n\nPoint HLUK_CACHE_DIR at the job's temp directory on the self-hosted\nhosts, which the runner empties when the job ends, cancelled or not, so\nthe images a job pulls and the warm snapshots it saves go with it,\ninstead of staying in the runner user's home for later jobs, and\nhyperlight's, to find the disk full.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-22T00:42:05Z",
          "tree_id": "fb01edfe62fe98b17eeca80462299a1a01013e18",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/b11c33e8d180dd06ce5087a575a77100c029fef4"
        },
        "date": 1792630953086,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 705.384,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 720.001,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 748.558,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 719.346,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 45.69,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 29.49,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 48.279,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 64.999,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 13.819,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.87,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 10.119,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 24.79,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.567,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.417,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.824,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.744,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.277,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.304,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.064,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.958,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 19.57,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.909,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 13.198,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 47.341,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 17,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "51a085f8446713530991febc02ef2f5113fa5d69",
          "message": "CHANGELOG: guest file, console, call and kernel log fixes\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-22T00:59:05Z",
          "tree_id": "58b3c77c5413a3c798b4f42a9f0ba0be2e5b44f6",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/51a085f8446713530991febc02ef2f5113fa5d69"
        },
        "date": 1792685329569,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 684.834,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 680.822,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 677.539,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 689.801,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 45.722,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 27.737,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 41.477,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 63.52,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 13.405,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.684,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.699,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 22.461,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 8.1,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.89,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 9.113,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.017,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.774,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.343,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.569,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.603,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.05,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.217,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 13.104,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 30.472,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc59be94cc731a588e0f7fee30c9334e7a31e0a6",
          "message": "Merge pull request #183 from hyperlight-dev/ci-flakes\n\nCI flakes: re-measure benchmark breaches, MCP and smolagents test races, Dependabot majors",
          "timestamp": "2026-10-22T11:09:15-07:00",
          "tree_id": "f18d079483036e4b2c4cdc57f2d5654cda3ca55a",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/bc59be94cc731a588e0f7fee30c9334e7a31e0a6"
        },
        "date": 1792692783964,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 931.939,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 945.347,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 947.392,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 952.17,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 60.903,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 37.863,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 55.652,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 87.817,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.245,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.442,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 12.95,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 30.431,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.732,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.62,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.042,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.744,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.828,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.609,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.671,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.871,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.762,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.687,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 22.429,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 45.47,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "342cd051800ee07412ea58e00857a9fcff7e065c",
          "message": "Merge pull request #184 from hyperlight-dev/bind-gate\n\nhostnet: refuse a bind on a port no one listed",
          "timestamp": "2026-10-22T13:16:36-07:00",
          "tree_id": "4cfb31f78c5ccfd710065f136e9d5c1fdab1fce5",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/342cd051800ee07412ea58e00857a9fcff7e065c"
        },
        "date": 1792701390509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 641.369,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 632.162,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 629.642,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 643.744,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 43.168,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 25.245,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 37.577,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 58.953,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 12.743,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.282,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.592,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 21.512,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.616,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.29,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 8.303,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 7.736,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.795,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.335,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.35,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.327,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 16.677,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.666,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.054,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.711,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d462556852c86c1d66a54548767daeb642e1d0d1",
          "message": "Merge pull request #186 from hyperlight-dev/dependabot/docker/drivers/dotnet-jit/images-0ccb09127f\n\nbuild(deps): bump the images group across 3 directories with 1 update",
          "timestamp": "2026-10-22T14:02:35-07:00",
          "tree_id": "c440f18c19dbcd0d50bcfbfec1b7477a7581194a",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/d462556852c86c1d66a54548767daeb642e1d0d1"
        },
        "date": 1792704178485,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1182.038,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1220.006,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1221.702,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1181.044,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 80.365,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 48.484,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 71.329,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 109.896,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 23.376,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 8.974,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 16.526,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 38.053,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.555,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.402,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.282,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.702,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.823,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.771,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.399,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.582,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.565,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 11.058,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 22.107,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 56.784,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee0ef9d18bee96b4f91905cf5387b19fcaf71dbc",
          "message": "Merge pull request #188 from hyperlight-dev/verl-integration\n\nintegrations/verl: verl-hyperlight, run verl's code-reward test cases in micro-VMs",
          "timestamp": "2026-10-22T14:24:10-07:00",
          "tree_id": "72ff363b43e77a5a6056925cf393df9100c8a357",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/ee0ef9d18bee96b4f91905cf5387b19fcaf71dbc"
        },
        "date": 1792704484503,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 679.35,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 669.217,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 673.059,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 676.238,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 44.982,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 26.711,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 40.464,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 62.808,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 13.567,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.52,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.6,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 22.704,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 8.2,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.619,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 9.031,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.236,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.814,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.342,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.668,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.516,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.515,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.983,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 13.202,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.417,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02fd27911eeeed87db7ef9ac768500f7ef4d796b",
          "message": "Merge pull request #190 from hyperlight-dev/release-v0.19.0\n\nRelease v0.19.0",
          "timestamp": "2026-10-22T18:21:05-07:00",
          "tree_id": "abdbcdf3b28152a092bda7d3a8e947b57c46c352",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/02fd27911eeeed87db7ef9ac768500f7ef4d796b"
        },
        "date": 1792718697670,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1081.239,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1066.201,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1068.817,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1086.064,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 72.664,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 42.443,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 64.5,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 102.03,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 20.891,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 7.354,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 14.867,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 34.221,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.768,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 10.407,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 12.597,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 11.231,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.479,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.544,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.156,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.74,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 25.945,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.555,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 17.933,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 41.945,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4a8234ed2a775ef8647f1302614f46356c9e611",
          "message": "Merge pull request #191 from hyperlight-dev/ci-tiers\n\nCI tiers: path-filtered x86 on every PR, macOS/Windows arm64 on ci/arm64, Linux arm64 nightly",
          "timestamp": "2026-10-22T19:24:43-07:00",
          "tree_id": "1c30f9ba4d00180e4b21f515555227d33d1a8948",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/f4a8234ed2a775ef8647f1302614f46356c9e611"
        },
        "date": 1792723188283,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 700.064,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 698.942,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 705.935,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 713.441,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 44.324,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 27.975,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 40.284,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 64.115,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 13.387,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.672,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.572,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 23.423,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.456,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.412,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.53,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.653,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.317,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.426,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.961,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.036,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 19.898,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.514,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 14.894,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 31.766,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31fde20972f3ee4e0d8f7d34a842f5f096957c40",
          "message": "Merge pull request #192 from hyperlight-dev/conformance-skip-race\n\njustfile: a module the conformance skip list names is always skipped",
          "timestamp": "2026-10-22T20:15:29-07:00",
          "tree_id": "e1015fa35b945892524db27d1c6a012d38cba9ad",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/31fde20972f3ee4e0d8f7d34a842f5f096957c40"
        },
        "date": 1792725562276,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 971.131,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 960.481,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 974.846,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 987.335,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 62.703,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 38.819,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 57.466,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 89.499,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 18.87,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.625,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 13.776,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.316,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.977,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.831,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.452,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.182,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.037,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.588,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.751,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.922,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 29.315,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.702,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 21.783,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 45.728,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 13,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 15,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 18,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8354ed2d64885db20725d8ab06f5f13897120acb",
          "message": "Merge pull request #195 from hyperlight-dev/snapshot-fixes\n\nReseed userspace RNGs after snapshot restore, plus kernel fixes",
          "timestamp": "2026-10-23T14:00:32-07:00",
          "tree_id": "fb91fc70b42848eb9e3c92df43999f6b9693fa96",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/8354ed2d64885db20725d8ab06f5f13897120acb"
        },
        "date": 1792790293986,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 952.604,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 947.652,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 956.093,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 973.397,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.059,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.355,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 90.049,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 114.716,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.701,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.95,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.991,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 43.593,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.038,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.913,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.607,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.256,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.959,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.437,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.5,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.859,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.337,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.861,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.27,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 64.428,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "236f429c3bb2348569f4b87aa9e2e3d277a54540",
          "message": "Merge pull request #197 from hyperlight-dev/php-driver\n\nAdd a PHP runtime (tier 2)",
          "timestamp": "2026-10-23T23:29:31Z",
          "tree_id": "82e7a3a457a996889fa73cbe6b4ff968475c432d",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/236f429c3bb2348569f4b87aa9e2e3d277a54540"
        },
        "date": 1792799527777,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 650.108,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 638.084,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 635.368,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 631.721,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 64.666,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 49.858,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 61.589,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 76.521,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 20.768,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.449,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.088,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 28.93,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.952,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.701,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 8.82,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 7.84,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.765,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.186,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.379,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.167,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.799,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 23.868,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 26.356,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 37.483,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74541cf8063692a558a6b9029ec147d913871bd1",
          "message": "Merge pull request #199 from hyperlight-dev/php2shell-demo\n\nAdd a PHP RCE containment demo",
          "timestamp": "2026-10-24T00:17:17Z",
          "tree_id": "9153126bad07e53801c9251cf216abbd034a4bb2",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/74541cf8063692a558a6b9029ec147d913871bd1"
        },
        "date": 1792801410052,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1273.923,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1285.677,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1277.622,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1317.512,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 128.277,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 105.766,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 132.579,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 165.111,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 42.281,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 31.234,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 38.068,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 57.161,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.947,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.566,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.882,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.862,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.05,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.481,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.67,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 18.507,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 54.069,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 41.805,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 65.653,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 108.71,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f14d1e73039f2cfb4928766586cfe75a87301ad",
          "message": "Merge pull request #201 from hyperlight-dev/release-v0.19.1\n\nRelease v0.19.1",
          "timestamp": "2026-10-23T17:30:03-07:00",
          "tree_id": "762317564015fd9b5c785d8dc374ab629146a7d0",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/5f14d1e73039f2cfb4928766586cfe75a87301ad"
        },
        "date": 1792802108171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1158.811,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1161.108,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1165.034,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1174.774,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 116.739,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 94.206,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 113.924,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 141.206,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 37.046,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 26.894,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 33.627,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 51.355,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.629,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.546,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.454,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.711,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.766,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.35,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.312,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.441,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.243,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.741,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.859,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.292,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "194db1ca2e5272de24fd1aed9d6ba82edfd1f9e3",
          "message": "Merge pull request #208 from hyperlight-dev/nightly-arm64-fixes\n\nClear the arm64 nightly failures from v0.19.1",
          "timestamp": "2026-10-25T23:13:01-07:00",
          "tree_id": "8a03322175db8a9bde0819822d787074476aac14",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/194db1ca2e5272de24fd1aed9d6ba82edfd1f9e3"
        },
        "date": 1792995422789,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 964.48,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 964.037,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 975.037,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 971.264,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.155,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 76.878,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 92.678,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 115.92,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.811,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 21.271,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.389,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.481,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.068,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.049,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.661,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.198,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.928,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.437,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.665,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.984,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.188,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.772,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.636,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.106,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.8,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d4480c22178f65feac93fe9767b7737303f686f",
          "message": "Merge pull request #209 from hyperlight-dev/memory-lifetimes\n\nRelease a process's memory when it ends, and support mremap()",
          "timestamp": "2026-10-27T10:54:11-07:00",
          "tree_id": "67c1141503748d135cf7f95906ba35fe5865f18b",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/9d4480c22178f65feac93fe9767b7737303f686f"
        },
        "date": 1793125205052,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 729.958,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 725.065,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 729.81,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 732.461,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 68.002,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.675,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 66.852,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 86.044,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 22.101,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.147,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 19.879,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 33.139,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.186,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 10.019,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.202,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.289,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.299,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.271,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.795,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.096,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 32.744,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 22.03,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 29.455,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 45.032,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "01084329ca87b71485bac6406347b1476099fea4",
          "message": "docs: list openai-agents-hyperlight\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-27T21:57:23Z",
          "tree_id": "9911ec08023672e5c453e90b3b8903923870cfe4",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/01084329ca87b71485bac6406347b1476099fea4"
        },
        "date": 1793139129405,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 975.698,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 995.987,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 957.779,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 958.104,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 97.601,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.112,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 90.595,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 113.377,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.245,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 19.884,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.185,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.218,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.949,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.795,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.444,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.973,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.032,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.442,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.459,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.549,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 50.478,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 33.416,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 46.117,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.911,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "3edd6887f972a30599f0e456b866764b5732b473",
          "message": "benchmarks: raise the linux agent cold-snap ceilings for slower runners\n\nMain's agent bench measured cold-snap/hello at 42 ms on one runner and\n35 ms on another, with the same kernel. Raise cold-snap/hello 30 -> 50,\ncold-snap/mount 38 -> 55 and restore-cost/hello 4 -> 5.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-27T22:13:45Z",
          "tree_id": "19370f35ea086a7a30d9dfd7d5e92837e00ebc21",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/3edd6887f972a30599f0e456b866764b5732b473"
        },
        "date": 1793139572648,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 986.266,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 981.972,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1018.448,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 995.559,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 93.593,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 84.574,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 92.383,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 120.882,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.988,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 21.96,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.142,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 44.455,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.406,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.833,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.353,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.934,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.144,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.48,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.84,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.907,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.009,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 42.045,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 45.303,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 65.833,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "8daaaf0c9c53313eac54b2c677f5c3365138655f",
          "message": "dependabot.yml: widen the Python integrations' ranges with auto\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-27T22:29:28Z",
          "tree_id": "29eb2f7c622d9020504f3bffbf72361f3cbc13bd",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/8daaaf0c9c53313eac54b2c677f5c3365138655f"
        },
        "date": 1793142012919,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 944.371,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 945.009,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 960.909,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 943.227,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 91.205,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.205,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 93.297,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 113.552,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 28.955,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.368,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.887,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.768,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.938,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.92,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.707,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.272,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.878,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.387,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.863,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.642,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.652,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 33.073,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.435,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 65.031,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b6ff697b57a2bec969925344a51148fedee3917c",
          "message": "build(deps): bump the images group across 3 directories with 1 update (#214)\n\n> [!WARNING]\n> Cooldown could not be applied because no publication date was\navailable from the registry.\n>\n\nBumps the images group with 1 update in the /drivers/dotnet-jit\ndirectory: dotnet/sdk.\nBumps the images group with 1 update in the\n/examples/http-server/kestrel directory: dotnet/sdk.\nBumps the images group with 1 update in the /templates/http-dotnet\ndirectory: dotnet/sdk.\n\nUpdates `dotnet/sdk` from `a4ef339` to `5c27d49`\n\nUpdates `dotnet/sdk` from `a4ef339` to `5c27d49`\n\nUpdates `dotnet/sdk` from `a4ef339` to `5c27d49`\n\n\nDependabot will resolve any conflicts with this PR as long as you don't\nalter it yourself. You can also trigger a rebase manually by commenting\n`@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits\nthat have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all\nof the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's major version (unless you unignore this specific\ndependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's minor version (unless you unignore this specific\ndependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR\nand stop Dependabot creating any more for the specific dependency\n(unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore\nconditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will\nremove the ignore condition of the specified dependency and ignore\nconditions\n\n\n</details>\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T16:42:46-07:00",
          "tree_id": "cc1e73d1e7153a5c702021d86b977a4d69323ae1",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/b6ff697b57a2bec969925344a51148fedee3917c"
        },
        "date": 1793146344041,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 959.104,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 957.39,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 957.149,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 977.255,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.24,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.55,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 87.918,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 119.7,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.267,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.226,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.172,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 46.821,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.011,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.01,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.523,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 14.044,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.969,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.416,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.468,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.032,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.848,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 33.518,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.235,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 88.904,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 18,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "67f960bfa87ce259e4e9ac5921260082109c77e2",
          "message": "build(deps): bump libc from 0.2.190 to 0.2.191 in the cargo group across 1 directory (#215)\n\nBumps the cargo group with 1 update in the /drivers/wasmtime/driver\ndirectory: [libc](https://github.com/rust-lang/libc).\n\nUpdates `libc` from 0.2.190 to 0.2.191\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/rust-lang/libc/releases\">libc's\nreleases</a>.</em></p>\n<blockquote>\n<h2>0.2.191</h2>\n<h3>Support</h3>\n<ul>\n<li>Emscripten: Support v4.0.12 to v6.0.11 (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5610\">#5610</a>)</li>\n</ul>\n<h3>Added</h3>\n<ul>\n<li>Apple: Add <code>F_SETNOSIGPIPE</code> and\n<code>F_GETNOSIGPIPE</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5609\">#5609</a>)</li>\n<li>Apple: add <code>ifaliasreq</code> and <code>in6_aliasreq</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5557\">#5557</a>)</li>\n<li>FreeBSD: Add <code>PT_*</code> constants (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5625\">#5625</a>)</li>\n<li>Haiku: Add <code>AI_*</code> and <code>NI_*</code> constants from\nnetdb.h (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5585\">#5585</a>)</li>\n<li>Hurd: Add <code>POSIX_SPAWN_*</code> flags (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5578\">#5578</a>)</li>\n<li>NuttX: Add <code>AT_SYMLINK_NOFOLLOW</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5614\">#5614</a>)</li>\n<li>OpenBSD: Add <code>sensordev</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5534\">#5534</a>)</li>\n<li>QuRT: Add <code>isatty</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5618\">#5618</a>)</li>\n<li>WASI: Add <code>pthread_condattr_{get,set}clock</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5626\">#5626</a>)</li>\n</ul>\n<h3>Fixed</h3>\n<ul>\n<li>FreeBSD-aarch64: Fix <code>gpregs</code> and <code>fpregs</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5603\">#5603</a>)</li>\n</ul>\n<h3>Changed</h3>\n<ul>\n<li>AIX: Restore 'c_ulong' as the type of 'statvfs.f_fsid'. (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5616\">#5616</a>)</li>\n<li>Android: Make <code>prop_info</code> an extern type (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5561\">#5561</a>)</li>\n<li>Apple: Mach API is now available on non-MacOS targets again. This\nshould resolve some issues building ecosystem crates. (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pulls/5612\">#5612</a>),\n(<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5636\">#5636</a>)</li>\n<li>FreeBSD: Add back <code>NOTE_PCTRLMASK</code> with a deprecation\nwarning (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5600\">#5600</a>)</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/rust-lang/libc/blob/0.2.191/CHANGELOG.md\">libc's\nchangelog</a>.</em></p>\n<blockquote>\n<h2><a\nhref=\"https://github.com/rust-lang/libc/compare/0.2.190...0.2.191\">0.2.191</a>\n- 2026-10-16</h2>\n<h3>Support</h3>\n<ul>\n<li>Emscripten: Support v4.0.12 to v6.0.11 (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5610\">#5610</a>)</li>\n</ul>\n<h3>Added</h3>\n<ul>\n<li>Apple: Add <code>F_SETNOSIGPIPE</code> and\n<code>F_GETNOSIGPIPE</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5609\">#5609</a>)</li>\n<li>Apple: add <code>ifaliasreq</code> and <code>in6_aliasreq</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5557\">#5557</a>)</li>\n<li>FreeBSD: Add <code>PT_*</code> constants (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5625\">#5625</a>)</li>\n<li>Haiku: Add <code>AI_*</code> and <code>NI_*</code> constants from\nnetdb.h (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5585\">#5585</a>)</li>\n<li>Hurd: Add <code>POSIX_SPAWN_*</code> flags (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5578\">#5578</a>)</li>\n<li>NuttX: Add <code>AT_SYMLINK_NOFOLLOW</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5614\">#5614</a>)</li>\n<li>OpenBSD: Add <code>sensordev</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5534\">#5534</a>)</li>\n<li>QuRT: Add <code>isatty</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5618\">#5618</a>)</li>\n<li>WASI: Add <code>pthread_condattr_{get,set}clock</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5626\">#5626</a>)</li>\n</ul>\n<h3>Fixed</h3>\n<ul>\n<li>FreeBSD-aarch64: Fix <code>gpregs</code> and <code>fpregs</code> (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5603\">#5603</a>)</li>\n</ul>\n<h3>Changed</h3>\n<ul>\n<li>AIX: Restore 'c_ulong' as the type of 'statvfs.f_fsid'. (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5616\">#5616</a>)</li>\n<li>Android: Make <code>prop_info</code> an extern type (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5561\">#5561</a>)</li>\n<li>Apple: Mach API is now available on non-MacOS targets again. This\nshould resolve some issues building ecosystem crates. (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pulls/5612\">#5612</a>),\n(<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5636\">#5636</a>)</li>\n<li>FreeBSD: Add back <code>NOTE_PCTRLMASK</code> with a deprecation\nwarning (<a\nhref=\"https://redirect.github.com/rust-lang/libc/pull/5600\">#5600</a>)</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/ccc2ff4aaab962f7fde7b8edda7379c045b1ca12\"><code>ccc2ff4</code></a>\nlibc: Release 0.2.191</li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/bce6efbe0a9d77770b579b933af5cbbe0b5a916d\"><code>bce6efb</code></a>\napple: Add <code>mach_task_self</code> and <code>mach_task_self_</code>\nto semver checks</li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/ecf4fd4d0febb45e5199d8f82b956ab45817423f\"><code>ecf4fd4</code></a>\napple: Re-restrict <code>mach_vm_map</code> to MacOS-only</li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/b0e042335159940bff94be6693107f76d43dc4ea\"><code>b0e0423</code></a>\nRevert &quot;apple: Disable <code>mach.h</code> API on Apple mobile\nOSs&quot;</li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/9c7f568d7a00751d7d32cb0014f4edbff68bff0b\"><code>9c7f568</code></a>\napple: add <code>ifaliasreq</code> and <code>in6_aliasreq</code></li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/018c7e9d0d1f84601180ea83d9240c5812909570\"><code>018c7e9</code></a>\nwasi: Add pthread_condattr_{get,set}clock</li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/2c7718527e806c3b40dff13268f8119276100672\"><code>2c77185</code></a>\nopenbsd: add sensordev structure</li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/e10813cff2a5cfb6ea654f9ead821572de2f278f\"><code>e10813c</code></a>\nhurd: Add missing <code>POSIX_SPAWN_*</code> flags</li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/2ea4bc1d8d8ee12b8b12237ee9fdc64bcdb4acac\"><code>2ea4bc1</code></a>\nFix FreeBSD/aarch64</li>\n<li><a\nhref=\"https://github.com/rust-lang/libc/commit/6d666fdfdee785cec793de163fdcbd0ad83f5567\"><code>6d666fd</code></a>\ndragonfly: Parse version from headers rather than CLI</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/rust-lang/libc/compare/0.2.190...0.2.191\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T17:24:09-07:00",
          "tree_id": "e6fb6acf48a86fb881d9c41e4114848c2db00a58",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/67f960bfa87ce259e4e9ac5921260082109c77e2"
        },
        "date": 1793148543733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 968.877,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 951.121,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 974.383,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 996.241,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.649,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.21,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 91.479,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 118.002,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 30.174,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.496,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.099,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 44.415,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.266,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.26,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.997,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.839,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.923,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.436,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.814,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.78,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.835,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 33.952,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.92,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 64.684,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 18,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "6f310ffe652c5f8a3cd926709a653afb1adca613",
          "message": "docs(changelog): one-line cpio entry with the feature and /etc files\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-28T02:03:45Z",
          "tree_id": "0ba36047e3c580e1ed9e8c3d3467855d31f69d62",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/6f310ffe652c5f8a3cd926709a653afb1adca613"
        },
        "date": 1793161667868,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1044.842,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1045.334,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1148.776,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 953.857,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 100.455,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 99.677,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 98.928,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 114.08,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 30.6,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 25.584,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 31.244,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 48.489,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.385,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 19.302,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.361,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 14.83,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 5.642,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.415,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.511,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.82,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 56.672,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 54.294,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 57.458,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 78.934,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 102.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 18,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e80619609bd918bf0c7a09756ddb82a41080eb3",
          "message": "Merge pull request #222 from hyperlight-dev/mem-reclaim\n\nkernel: give guest memory back, and fail commands instead of the guest when it runs out",
          "timestamp": "2026-10-28T07:55:13-07:00",
          "tree_id": "4dfeda70765d593cbf653799b17659db092064d0",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/8e80619609bd918bf0c7a09756ddb82a41080eb3"
        },
        "date": 1793200890081,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1028.35,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1016.421,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1014.526,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1039.606,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 94.645,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 76.969,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 95.566,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 122.996,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 30.998,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 21.459,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 28.038,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.861,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.37,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.204,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 16.369,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.331,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.99,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.447,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.788,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.152,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 47.663,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.647,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 46.518,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.654,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d55b4fc7e90bf5fa2f96f83fbc99c1a0a5b0f345",
          "message": "Merge pull request #223 from hyperlight-dev/ci-arm64-fresh-cache\n\nintegrations/openai-agents: give micro-VM starts room on the arm64 runner",
          "timestamp": "2026-10-28T10:51:15-07:00",
          "tree_id": "c7287712c1a9ac9b7865526b7156b0866714637f",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/d55b4fc7e90bf5fa2f96f83fbc99c1a0a5b0f345"
        },
        "date": 1793210119405,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 977.199,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 974.971,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 976.879,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1001.086,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 91.595,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 74.62,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 91.86,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 123.893,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.455,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.901,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.953,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 47.441,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.917,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.791,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.956,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 14.233,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.924,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.423,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.579,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.056,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.345,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.398,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.482,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 68.177,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3c2abdb18ca467dc145ee80c54394180d322aa63",
          "message": "Merge pull request #224 from hyperlight-dev/cgroup-scratch\n\nSize the guest by the memory limit hluk runs under with --scratch-mb max",
          "timestamp": "2026-10-28T22:33:24-07:00",
          "tree_id": "92886adaa8f3aabdbaf3bbe6b6d96334e4dc7858",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/3c2abdb18ca467dc145ee80c54394180d322aa63"
        },
        "date": 1793253474762,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 961.85,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 957.734,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 999.967,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 982.194,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 90.694,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 74.221,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 131.214,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 112.107,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.03,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.458,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.798,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.31,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.742,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.62,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 16.039,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.741,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.898,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.401,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.57,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.642,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.212,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.407,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.076,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.589,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "122ace36562624781e15308692974fa8feab8e5c",
          "message": "Merge pull request #225 from hyperlight-dev/release-v0.20.0\n\nRelease v0.20.0",
          "timestamp": "2026-10-29T00:29:24-07:00",
          "tree_id": "37137e8007ddb30744c09c9ee998dbfd3b356df3",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/122ace36562624781e15308692974fa8feab8e5c"
        },
        "date": 1793259164271,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 658.827,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 685.443,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 688.72,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 675.77,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 64.086,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 52.577,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 63.633,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 80.096,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 20.172,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.771,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 17.446,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 29.908,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 7.628,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.745,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 9.578,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.17,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.706,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.233,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.464,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.372,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.758,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 24.041,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 26.871,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 40.296,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a8e8dfb07eb9691ff97486c94e735228247fc71",
          "message": "Merge pull request #228 from hyperlight-dev/ramfs-growth\n\nkernel: grow a written file by half at least, not to its exact size",
          "timestamp": "2026-10-29T15:44:08-07:00",
          "tree_id": "9fa0e11733b4ccafa0a3873723ea747bee7e3e14",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/7a8e8dfb07eb9691ff97486c94e735228247fc71"
        },
        "date": 1793314086224,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 726.529,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 730.139,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 740.769,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 733.173,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 67.203,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 55.606,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 66.723,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 84.306,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 22.192,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.69,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 19.511,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.748,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.995,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.945,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.6,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.949,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.25,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.292,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.735,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.866,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.727,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 23.534,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 32.467,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.374,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df5ba045260063ce14a63c1a713efb34ecf7a5bf",
          "message": "Merge pull request #232 from hyperlight-dev/release-v0.20.1\n\nRelease v0.20.1",
          "timestamp": "2026-10-29T16:27:22-07:00",
          "tree_id": "7c150a8ce38c90359f1122ccfc9ef0140f4e0ea3",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/df5ba045260063ce14a63c1a713efb34ecf7a5bf"
        },
        "date": 1793316659376,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 738.444,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 736.298,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 733.068,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 743.762,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 67.856,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.942,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 68.192,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 85.119,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 22.279,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.619,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 19.6,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.416,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.097,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.851,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.791,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.152,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.399,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.347,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.878,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.841,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.979,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 22.334,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 28.84,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.77,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "85bd90b3fe158775f9d2753cc7e2008a20db0875",
          "message": "integrations/verl: release verl-hyperlight 0.1.1\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-29T23:28:10Z",
          "tree_id": "361f7dbc33371a3be3d1174954327beeffded89b",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/85bd90b3fe158775f9d2753cc7e2008a20db0875"
        },
        "date": 1793317260279,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 986.462,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 981.159,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 987.07,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 992.22,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 93.684,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 76.157,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 92.312,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 113.579,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.601,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 21.103,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.168,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.506,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.012,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.886,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.764,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.168,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.086,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.433,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.578,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.814,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.396,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.079,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.314,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.668,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e65f866f31f05e41ec11296277e37664739ce3f4",
          "message": "Merge pull request #162 from hyperlight-dev/scratch-resize\n\nRestore snapshots with another scratch size",
          "timestamp": "2026-10-29T17:38:02-07:00",
          "tree_id": "8d3b673054afdc0fc3dfaade95697ff85e9634c3",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/e65f866f31f05e41ec11296277e37664739ce3f4"
        },
        "date": 1793320952676,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1166.803,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1160.851,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1165.818,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1165.219,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 116.022,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 92.085,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 113.492,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 141.533,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 37.003,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 26.899,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 31.591,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 49.444,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.098,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 11.76,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.683,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 11.941,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.185,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.346,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.345,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.208,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 43.903,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 34.399,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 39.931,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 59.542,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c0f53a8b6de2f5202cc5c07c0d4cac430c2f244",
          "message": "Merge pull request #227 from NopeCharon/build-command-check\n\nhluk build: find a build command's program where the command runs",
          "timestamp": "2026-10-30T08:27:33-07:00",
          "tree_id": "5c1cffe8ba4cdf4f6c78bdf1a55ac59c240436a9",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/5c0f53a8b6de2f5202cc5c07c0d4cac430c2f244"
        },
        "date": 1793374393818,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1209.169,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1181.417,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1195.562,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1209.98,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 119.245,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 99.669,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 116.809,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 146.432,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 37.143,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 27.615,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 33.139,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 52.028,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.463,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.284,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.532,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.67,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.533,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.386,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.402,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.479,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 43.725,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 34.978,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 41.958,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.456,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbb14992eaf357e4a9a37db83f25fd5f0691d6b0",
          "message": "Merge pull request #240 from hyperlight-dev/dependabot/github_actions/actions-f5e92a5101\n\nbuild(deps): bump the actions group across 2 directories with 3 updates",
          "timestamp": "2026-11-02T13:49:45-03:00",
          "tree_id": "d064bd2da2d18c5e6e648fbc0fa2d53d1bc05497",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/fbb14992eaf357e4a9a37db83f25fd5f0691d6b0"
        },
        "date": 1793639892253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1279.986,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1311.525,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1287.493,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1288.079,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 125.156,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 105.43,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 126.13,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 155.137,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 40.24,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 30.062,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 35.459,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 56.444,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.699,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.645,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 17.123,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.851,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.85,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.455,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.927,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 12.244,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 52.731,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 42.768,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 51.025,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 75.507,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbb14992eaf357e4a9a37db83f25fd5f0691d6b0",
          "message": "Merge pull request #240 from hyperlight-dev/dependabot/github_actions/actions-f5e92a5101\n\nbuild(deps): bump the actions group across 2 directories with 3 updates",
          "timestamp": "2026-11-02T13:49:45-03:00",
          "tree_id": "d064bd2da2d18c5e6e648fbc0fa2d53d1bc05497",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/fbb14992eaf357e4a9a37db83f25fd5f0691d6b0"
        },
        "date": 1793640750416,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 977.708,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 974.973,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 991.09,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1000.138,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.834,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 75.034,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 92.685,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 117.374,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 30.001,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.961,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.872,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 43.832,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.293,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.098,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.901,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.621,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.976,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.435,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.657,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.833,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.287,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.869,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.394,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 64.225,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 104.7,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75f887d7a3018d3ae490c80ac75a2c5029df643e",
          "message": "Merge pull request #245 from NopeCharon/python-ca-bundle\n\nagent, python-shell: put the CA bundle where OpenSSL looks for it",
          "timestamp": "2026-11-02T15:37:45-03:00",
          "tree_id": "db6ebd624a3268468759f49a0b7916b8a81c3562",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/75f887d7a3018d3ae490c80ac75a2c5029df643e"
        },
        "date": 1793645881613,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1004.415,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1016.982,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 992.764,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1000.639,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 100.485,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 74.144,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 94.457,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 114.279,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 30.344,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.036,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.509,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.254,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.248,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.008,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.748,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.174,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.175,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.472,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.621,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.043,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 49.847,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 34.041,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.474,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.418,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97cb0881ef38df8c1f4816dd1bb5d68a928b911b",
          "message": "Merge pull request #246 from hyperlight-dev/pwsh-proc-mounts\n\npowershell: give the guest a /proc/mounts, so cmdlets are found by name",
          "timestamp": "2026-11-02T17:58:55-03:00",
          "tree_id": "2f1c96cb7614abbbb976af2e5a8ff68359ab61bf",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/97cb0881ef38df8c1f4816dd1bb5d68a928b911b"
        },
        "date": 1793654679835,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 933.075,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 928.781,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 952.645,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 976.594,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 84.586,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 67.296,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 83.889,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 108.202,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 27.622,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 18.784,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 24.796,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.023,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.787,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.865,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.268,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.087,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.003,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.413,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.317,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.423,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 40.472,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 29.379,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 37.43,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 56.307,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df7a66872f7b65e5da41b9cf156e74df7aaa96df",
          "message": "Merge pull request #248 from devigned/devigned-restricted-dns-fix\n\nFix restricted DNS address-family probing",
          "timestamp": "2026-11-02T19:43:04-03:00",
          "tree_id": "fd6bdd6947f373845f920f7a0cd67bddd5e17a8a",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/df7a66872f7b65e5da41b9cf156e74df7aaa96df"
        },
        "date": 1793659692127,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1314.363,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1309.847,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1309.388,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1322.89,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 127.309,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 103.164,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 127.318,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 158.26,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 41.164,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 29.127,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 36.262,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 57.289,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.773,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.603,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 17.14,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.867,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.975,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.538,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.699,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 12.201,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 52.388,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 37.817,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 48.195,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 73.511,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25f2dfda564017e5046515549649d025a6f7a005",
          "message": "Merge pull request #237 from NopeCharon/build-check-windows-cmd\n\nhluk build: look for a build command's program where cmd looks, on Windows",
          "timestamp": "2026-11-03T12:37:38-03:00",
          "tree_id": "916f6cd1cf1814661b60a1d70ca2a369154fcd25",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/25f2dfda564017e5046515549649d025a6f7a005"
        },
        "date": 1793720550712,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1301.223,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1299.147,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1306.308,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1322.897,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 128.222,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 104.596,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 126.157,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 161.126,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 39.818,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 28.841,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 36.762,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 60.166,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.666,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.482,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 17.253,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 14.031,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.894,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.586,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.595,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.94,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 51.865,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.827,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 48.227,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 73.629,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "39dd6c525943572984f5286b60f78f2f3551fd36",
          "message": "Merge pull request #236 from NopeCharon/build-check-path-entries\n\nhluk build: look a build command's program up in the PATH its shell searches",
          "timestamp": "2026-11-03T13:09:40-03:00",
          "tree_id": "bf8696e6022e9327ccae8031763be9f329fcfa09",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/39dd6c525943572984f5286b60f78f2f3551fd36"
        },
        "date": 1793722560424,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 727.232,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 748.852,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 701.297,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 692.245,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 70.109,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 55.631,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 65.168,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 80.832,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.862,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.071,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.484,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 29.515,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 8.752,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 8.584,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.016,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.396,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.953,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.228,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.458,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.377,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 37.132,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 23.797,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 29.689,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 39.715,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78c55ef460e3ba0181fcc3e2a0b046d49bb3042a",
          "message": "Merge pull request #235 from NopeCharon/build-check-builtins\n\nhluk build: leave every shell builtin to the shell, and say where a path was looked for",
          "timestamp": "2026-11-03T13:25:40-03:00",
          "tree_id": "1aa1d0f384175d93d147a2fd1529ddb19f511841",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/78c55ef460e3ba0181fcc3e2a0b046d49bb3042a"
        },
        "date": 1793723609445,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 942.589,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 934.55,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 942.254,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 954.5,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 86.413,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 68.691,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 86.24,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 107.15,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 28.009,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 18.816,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 24.589,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 40.611,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.87,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.648,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.139,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.931,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.224,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.445,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.301,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.46,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 40.881,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 29.707,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 38.573,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 56.643,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 105.4,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89d772fe47a0d1a8a282df4ad65b3043cf57c1ce",
          "message": "Merge pull request #259 from hyperlight-dev/dirty-bytes\n\nAdd `AppSandbox::dirty_bytes`",
          "timestamp": "2026-11-04T12:39:07-03:00",
          "tree_id": "37ff75b330eaf7e4d73241af325f3c8c46d06310",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/89d772fe47a0d1a8a282df4ad65b3043cf57c1ce"
        },
        "date": 1793807172832,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 975.312,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 972.75,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 979.505,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 985.296,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 90.53,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 72.698,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 89.149,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 115.266,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.469,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 19.954,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 25.791,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.682,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.251,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.06,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.677,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.336,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.061,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.517,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.591,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.632,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.871,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 33.287,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 42.674,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.862,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "686d924ac8f65be9e6fac10821782b72028d7e5e",
          "message": "Merge pull request #260 from hyperlight-dev/ci-demo-fail-fast\n\nci: stop a wedged HTTP demo from hanging the whole job",
          "timestamp": "2026-11-04T14:10:00-03:00",
          "tree_id": "ba667ae41370a513ee6b45da7eb9e0cdadb5190c",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/686d924ac8f65be9e6fac10821782b72028d7e5e"
        },
        "date": 1793812507596,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1290.079,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1292.398,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1301.216,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1308.423,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 124.332,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 103.308,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 126.265,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 155.442,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 39.19,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 28.435,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 36.637,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 57.483,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.72,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.583,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 17.256,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.869,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.3,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.503,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.456,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 12.044,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 51.355,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.684,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 46.365,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 72.789,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b090725011154ef0c8db1a5966d2184fcc71bcf",
          "message": "Merge pull request #263 from hyperlight-dev/arm64-mark-known-failures\n\nci(arm64): soft-fail the known nested-virt failures on linux",
          "timestamp": "2026-11-04T16:56:09-03:00",
          "tree_id": "aca3178050b9bab8abe454566358583326b6c25c",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/4b090725011154ef0c8db1a5966d2184fcc71bcf"
        },
        "date": 1793822385585,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 730.677,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 731.842,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 742.674,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 739.618,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 66.44,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 53.487,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 67.246,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 84.178,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.392,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.537,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 19.546,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.032,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.824,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.76,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.916,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.21,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.296,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.345,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.97,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.057,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.437,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 20.759,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 28.531,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.444,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "949b558ff0ccd03156b639a1e9036e8451e16f50",
          "message": "Merge pull request #264 from hyperlight-dev/interrupt-before-resume\n\nSandboxBuilder::on_interrupt_handle: the interrupt handle before boot returns",
          "timestamp": "2026-11-04T19:50:14-03:00",
          "tree_id": "8a6d7a19e12ded170c7e6687bc1b5d0372b4976b",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/949b558ff0ccd03156b639a1e9036e8451e16f50"
        },
        "date": 1793832900416,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1199.504,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1195.972,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1206.233,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1224.772,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 116.264,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 92.838,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 114.743,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 144.879,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 36.991,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 25.54,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 32.978,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 51.749,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.61,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.547,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 16.02,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.046,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.003,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.473,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.461,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.537,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 44.569,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 32.879,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.487,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.706,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "34c0d647a9f8679c0ce53b76e174894b2c5bfa7a",
          "message": "Merge pull request #269 from hyperlight-dev/release-v0.21.0\n\nRelease v0.21.0",
          "timestamp": "2026-11-05T11:02:53-03:00",
          "tree_id": "008f94e77d9a2c6a2302314500ddd4f8eb10a3da",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/34c0d647a9f8679c0ce53b76e174894b2c5bfa7a"
        },
        "date": 1793887665218,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 990.413,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 989.033,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 990.619,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 995.603,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 91.778,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.696,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 90.437,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 112.806,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.564,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.162,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 25.963,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.631,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.273,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.118,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.831,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.423,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.915,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.483,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.547,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.553,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.158,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.578,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.989,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.217,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0b0a2d0a0ef90b4940242e4c86f32d7f92e142b",
          "message": "Merge pull request #270 from NopeCharon/check-script-before-boot\n\nhluk run, snapshot run: read a host script before the guest boots, and say what is wrong with it",
          "timestamp": "2026-11-05T12:14:26-03:00",
          "tree_id": "7597e16d36c958f41f67c95f3a23fbdf679c7fba",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/b0b0a2d0a0ef90b4940242e4c86f32d7f92e142b"
        },
        "date": 1793891971437,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1324.541,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1324.526,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1332.271,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1335.574,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 131.274,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 103.002,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 128.54,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 159.801,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 40.319,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 29.883,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 37.208,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 58.336,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 14.196,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 14.045,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 17.537,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 14.352,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 5.111,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.521,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.698,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 12.672,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 52.845,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 38.111,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 49.233,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 75.117,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "155d333bad549377e8026a596ce89c0d4cd8e9ef",
          "message": "Merge pull request #271 from hyperlight-dev/fix/arm64-nightly-skip-hanging-legs\n\nci(arm64): skip known-hanging smolagents/mcp linux-arm64 integration legs",
          "timestamp": "2026-11-06T12:35:26-03:00",
          "tree_id": "95c05f8bb94a9e7cfade944812ba8c195033f3d0",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/155d333bad549377e8026a596ce89c0d4cd8e9ef"
        },
        "date": 1793979521721,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 676.377,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 662.528,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 644.021,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 657.141,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 63.547,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 49.693,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 59.834,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 78.146,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 20.357,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 13.481,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.082,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 28.542,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 8.098,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.672,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.053,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.156,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.207,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.244,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.271,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.466,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 27.492,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 17.826,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 25.102,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 40.147,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71cfce9a5025fea9b3e144b5f7d3e4f627683e50",
          "message": "Merge pull request #278 from hyperlight-dev/fix/arm64-node-unref-flake\n\ntest(node): judge the unref'd-interval call by output, not the clock",
          "timestamp": "2026-11-09T11:20:38-03:00",
          "tree_id": "70dcdcae3333050d07d6337fbd0412295e6da7a9",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/71cfce9a5025fea9b3e144b5f7d3e4f627683e50"
        },
        "date": 1794234297426,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1002.198,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 998.175,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1005.63,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 993.62,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 94.575,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 74.596,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 90.906,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 113.459,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.691,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.885,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.161,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.998,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.534,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.434,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.934,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.135,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.231,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.449,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.527,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.732,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.056,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.396,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 42.734,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 61.767,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea176606fc574b48a8440d7ee5db778759025be4",
          "message": "Merge pull request #281 from NopeCharon/net-policy-mapped-entries\n\nnet_policy: compare a destination with IPv4 entries, not IPv4-mapped ones",
          "timestamp": "2026-11-10T09:19:25-03:00",
          "tree_id": "ee6121c29d0e9a1418e48defc452a7fd086f5286",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/ea176606fc574b48a8440d7ee5db778759025be4"
        },
        "date": 1794313407254,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 995.91,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 986.97,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 996.836,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1006.123,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 93.544,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 74.484,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 93.446,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 115.71,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.538,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.162,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.065,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.686,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.13,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.173,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.836,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.343,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.022,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.463,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.564,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.771,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.101,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 33.208,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.104,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.122,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c4804d68dde3c3433b2b4b3bfde4f9ca1a86c2ce",
          "message": "Merge pull request #282 from NopeCharon/verify-manifest-digest\n\nregistry: check a manifest fetched by digest against the digest",
          "timestamp": "2026-11-10T10:31:22-03:00",
          "tree_id": "d828d58c18ca96e21257749c3f148b75e3ef558d",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/c4804d68dde3c3433b2b4b3bfde4f9ca1a86c2ce"
        },
        "date": 1794317764149,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 983.332,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 989.578,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 998.042,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1002.199,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 88.82,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 71.214,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 87.322,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 109.326,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 28.624,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 18.901,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 25.239,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.06,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.03,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.92,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.526,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.263,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.863,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.377,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.256,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.956,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 42.215,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 29.551,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 38.976,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 57.802,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "488cbc1f067cf880e603720eb118da5cc3336701",
          "message": "Merge pull request #284 from NopeCharon/rust-template-linux-only\n\ntemplates/rust: refuse to build for any OS but Linux",
          "timestamp": "2026-11-11T04:49:37-08:00",
          "tree_id": "450ee91936070228366841a4d477bc073a483eab",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/488cbc1f067cf880e603720eb118da5cc3336701"
        },
        "date": 1794401609041,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 944.384,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 937.308,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 938.716,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 956.876,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 88.838,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 70.272,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 85.143,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 108.01,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 27.915,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 18.736,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 24.472,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 40.346,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.809,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.635,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.165,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.969,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.152,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.389,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.365,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.329,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 40.424,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 29.837,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 40.45,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 56.249,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27c3a259836a1d02bd1bf2b4abac26fc29fcbf7b",
          "message": "Merge pull request #283 from NopeCharon/image-tag-and-digest\n\nregistry: take an image reference with a tag and a digest",
          "timestamp": "2026-11-12T17:22:12-08:00",
          "tree_id": "3ec430f619ea5603faa57b31bd6b008931993ffb",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/27c3a259836a1d02bd1bf2b4abac26fc29fcbf7b"
        },
        "date": 1794533126294,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 717.453,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 720.942,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 725,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 734.502,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 67.315,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 52.906,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 64.666,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 83.603,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.24,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.282,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.487,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.108,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.768,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.652,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.592,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.973,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.415,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.287,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.781,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.899,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 30.755,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 20.525,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 29.164,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 43.772,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "63a6edd5723847af71ffc14c684e7eca3b7b4bbf",
          "message": "Merge pull request #287 from NopeCharon/rust-template-runs-warm\n\ntests: run the rust template's program, warm, after building it",
          "timestamp": "2026-11-14T04:35:27-08:00",
          "tree_id": "b0e53d6510aa3136bea3ac1a44a7680040384057",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/63a6edd5723847af71ffc14c684e7eca3b7b4bbf"
        },
        "date": 1794659927038,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 733.28,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 734.78,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 732.566,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 743.02,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 66.647,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.074,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 65.54,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 83.81,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.817,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.748,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.844,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.003,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.134,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 10.001,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.83,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.337,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.314,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.331,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.771,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.851,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.434,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 21.233,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 29.021,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 43.633,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c5cf6ac42d817df2a1334ee924f70b0b0654d9e",
          "message": "Merge pull request #286 from NopeCharon/code-coverage\n\nci: measure the host side's code coverage weekly",
          "timestamp": "2026-11-14T20:39:11-08:00",
          "tree_id": "fbf820521a6617cfc23e2b7953a334fa60dd563c",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/4c5cf6ac42d817df2a1334ee924f70b0b0654d9e"
        },
        "date": 1794717789334,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1006.603,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1007.577,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1022.82,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1027.957,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 96.84,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 75.565,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 95.266,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 114.809,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 31.035,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.687,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.781,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.767,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.735,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.953,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 16.652,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 14.198,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.104,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.463,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.504,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.067,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.452,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 34.081,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.473,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.413,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.2,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9696dd0783d851feac15f9c92108472d48eef22f",
          "message": "looking good to me\n\nhostnet: let the host choose where a guest's listeners bind",
          "timestamp": "2026-11-29T23:28:34-07:00",
          "tree_id": "ecaac998c81fea4df7ca14b1a00472c783204457",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/9696dd0783d851feac15f9c92108472d48eef22f"
        },
        "date": 1796020465528,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 735.478,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 724.154,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 749.064,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 749.826,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 67.517,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.94,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 68.09,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 87.089,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.748,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.362,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 19.769,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 32.456,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.101,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 10.229,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 12.303,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.565,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.27,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.273,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.991,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.162,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 32.297,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 21.809,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 31.488,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.449,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "b6f6097f31e361568fede6bd47a89b026a657481",
          "message": "Merge pull request #291 from NopeCharon/listen-redirect\n\nhostnet: let the host choose where a guest's listeners bind",
          "timestamp": "2026-11-30T18:18:05Z",
          "tree_id": "ecaac998c81fea4df7ca14b1a00472c783204457",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/b6f6097f31e361568fede6bd47a89b026a657481"
        },
        "date": 1796062934821,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 971.965,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 969.412,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 979.681,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 999.642,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.753,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 74.241,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 92.428,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 116.378,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 28.768,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.24,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 25.389,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.726,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.924,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.787,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.405,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.181,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.197,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.49,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.545,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.671,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.616,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 34.015,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.363,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.259,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "235aae54c712e9d11affe37898103ad4da6e5d95",
          "message": "Merge pull request #292 from hyperlight-dev/feat/postcard-protocol\n\nMigrate host/guest communication to Postcard",
          "timestamp": "2026-11-30T11:38:11-07:00",
          "tree_id": "18dcdf7e42d7ffc20c5bee92c1b5c7ed4530ee07",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/235aae54c712e9d11affe37898103ad4da6e5d95"
        },
        "date": 1796065152266,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 930.18,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 937.434,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 940.534,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 936.474,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 85.565,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 70.238,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 86.899,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 107.675,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 27.649,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 19.297,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 24.014,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 40.389,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.797,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.85,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.242,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.031,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.896,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.355,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.183,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.333,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 39.885,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 31.014,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 37.141,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 56.853,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "115794254+NopeCharon@users.noreply.github.com",
            "name": "Asish",
            "username": "NopeCharon"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "edb0513e7fe5e94c621f1f2c82752c3babea39cf",
          "message": "fuzz: fuzz the host functions a guest calls (#289)\n\nAdd libfuzzer harnesses for the host functions a guest calls (hostfs, hostnet, dns), plus a non-gating fuzz CI workflow. Raw calls are validated as their typed form, and false failures from errno handling and the cap-std /proc fd cache are fixed.",
          "timestamp": "2026-11-30T16:00:56-07:00",
          "tree_id": "1a6121829f060d56f05840f20fcf1e9ab224f215",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/edb0513e7fe5e94c621f1f2c82752c3babea39cf"
        },
        "date": 1796079953408,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1222.067,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1224.418,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1237.12,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1234.005,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 117.777,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 97.964,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 118.834,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 145.807,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 37.021,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 26.822,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 33.282,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 51.354,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.128,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.131,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 16.655,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.31,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.875,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.459,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.54,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.166,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.435,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.917,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.946,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.278,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jorge.prendes@gmail.com",
            "name": "Jorge Prendes",
            "username": "jprendes"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c6d9805b0126adbb28cb0f25bb9b4e0e9389a2cd",
          "message": "Merge pull request #295 from hyperlight-dev/chore/bump-hyperlight-main\n\nPin latest Hyperlight main and adapt snapshot transport",
          "timestamp": "2026-12-02T09:25:03Z",
          "tree_id": "29b21f38381bec74479e539b3da7c88a447d9c68",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/c6d9805b0126adbb28cb0f25bb9b4e0e9389a2cd"
        },
        "date": 1796205108035,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 728.865,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 732.514,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 740.068,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 743.306,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 67.67,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.996,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 67.099,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 84.669,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.446,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.923,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.552,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.918,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.901,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.741,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.71,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.202,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.267,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.303,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.738,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.791,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.715,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 22.679,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 30.272,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.089,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 18,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "677457a80ea305ec581bd8b7588807af69bb55b5",
          "message": "build(deps): bump the actions group across 2 directories with 4 updates (#300)\n\nBumps the actions group with 3 updates in the / directory:\n[actions/setup-dotnet](https://github.com/actions/setup-dotnet),\n[actions/setup-go](https://github.com/actions/setup-go) and\n[taiki-e/install-action](https://github.com/taiki-e/install-action).\nBumps the actions group with 1 update in the /.github/actions/arm64-host\ndirectory: [astral-sh/setup-uv](https://github.com/astral-sh/setup-uv).\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/actions/setup-dotnet/releases\">actions/setup-dotnet's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v6.1.0</h2>\n<h2>What's Changed</h2>\n<h3>Enhancements</h3>\n<ul>\n<li>Add check-latest input to reuse a locally installed .NET SDK and\nskip network calls by <a\nhref=\"https://github.com/v-mahabaleshwars\"><code>@​v-mahabaleshwars</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/774\">actions/setup-dotnet#774</a></li>\n<li>Add skip-lts-prepass input to optimize .NET SDK installation process\nby <a\nhref=\"https://github.com/v-chiranjib-swain\"><code>@​v-chiranjib-swain</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/791\">actions/setup-dotnet#791</a></li>\n<li>Add fallback install directory when default is not writable by <a\nhref=\"https://github.com/v-priyagupta108\"><code>@​v-priyagupta108</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/785\">actions/setup-dotnet#785</a></li>\n</ul>\n<h3>Documentation</h3>\n<ul>\n<li>Document sdk.version validation for rollForward in global.json by <a\nhref=\"https://github.com/v-priyagupta108\"><code>@​v-priyagupta108</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/763\">actions/setup-dotnet#763</a></li>\n<li>Docs: Add Microsoft docs link for dotnet-quality options by <a\nhref=\"https://github.com/v-priyagupta108\"><code>@​v-priyagupta108</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/773\">actions/setup-dotnet#773</a></li>\n<li>Docs: Updating Documentation in README by <a\nhref=\"https://github.com/v-lmvysakh\"><code>@​v-lmvysakh</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/776\">actions/setup-dotnet#776</a></li>\n<li>Clarify dotnet-quality behavior for multiple SDK versions by <a\nhref=\"https://github.com/v-mahabaleshwars\"><code>@​v-mahabaleshwars</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/780\">actions/setup-dotnet#780</a></li>\n</ul>\n<h3>Dependency Updates</h3>\n<ul>\n<li>Fix security vulnerabilities by <a\nhref=\"https://github.com/v-HarithaVattikuti\"><code>@​v-HarithaVattikuti</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/767\">actions/setup-dotnet#767</a></li>\n<li>ci: make validation caches read-only by <a\nhref=\"https://github.com/philip-gai\"><code>@​philip-gai</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/777\">actions/setup-dotnet#777</a></li>\n<li>Bump actions/checkout from 7.0.0 to 7.0.1 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/764\">actions/setup-dotnet#764</a></li>\n<li>Bump browserslist from 4.28.2 to 4.28.8 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/781\">actions/setup-dotnet#781</a></li>\n<li>Bump eslint from 10.5.0 to 10.11.0 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/772\">actions/setup-dotnet#772</a></li>\n<li>Bump eslint-plugin-jest from 29.15.2 to 29.16.6 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/771\">actions/setup-dotnet#771</a></li>\n<li>Bump undici from 6.28.0 to 6.29.1 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/784\">actions/setup-dotnet#784</a></li>\n<li>Bump actions/checkout from 7.0.0 to 7.0.1 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/788\">actions/setup-dotnet#788</a></li>\n<li>Bump handlebars from 4.7.9 to 4.7.10 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/792\">actions/setup-dotnet#792</a></li>\n<li>Bump brace-expansion by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/790\">actions/setup-dotnet#790</a></li>\n<li>Prepare v6.1.0 release with updated cache dependency by <a\nhref=\"https://github.com/v-HarithaVattikuti\"><code>@​v-HarithaVattikuti</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/798\">actions/setup-dotnet#798</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a\nhref=\"https://github.com/v-lmvysakh\"><code>@​v-lmvysakh</code></a> made\ntheir first contribution in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/776\">actions/setup-dotnet#776</a></li>\n<li><a\nhref=\"https://github.com/v-chiranjib-swain\"><code>@​v-chiranjib-swain</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/actions/setup-dotnet/pull/791\">actions/setup-dotnet#791</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/actions/setup-dotnet/compare/v6.0.0...v6.1.0\">https://github.com/actions/setup-dotnet/compare/v6.0.0...v6.1.0</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/0f4a354dd5547a28c70b7853dbd95d5b67886e73\"><code>0f4a354</code></a>\nPrepare v6.1.0 release with updated cache dependency (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/798\">#798</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/6ec5c6b286b66cf79f015cd3276f2eab462ba1b9\"><code>6ec5c6b</code></a>\nAdd fallback install directory when default is not writable (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/785\">#785</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/62573f4b60b156cb305166dcca336c2a9574d6ea\"><code>62573f4</code></a>\nBump brace-expansion (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/790\">#790</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/67290a9d23faa2b6594ee5c5b2d3338b56d927b2\"><code>67290a9</code></a>\nBump handlebars from 4.7.9 to 4.7.10 (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/792\">#792</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/0072421cf6e93abd8c31251a408e089304f1f9d9\"><code>0072421</code></a>\nBump actions/checkout from 7.0.0 to 7.0.1 (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/788\">#788</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/9ead3175a9e8a676412315ab4ab2773dac3e0875\"><code>9ead317</code></a>\nBump undici from 6.28.0 to 6.29.1 (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/784\">#784</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/349aa191ae05aee6d53db4bcba37bd6980e812fe\"><code>349aa19</code></a>\nAdd skip-lts-prepass input to optimize .NET SDK installation process (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/791\">#791</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/e2cf7c663b93c38144629f5d40b62d3eaaa63a03\"><code>e2cf7c6</code></a>\nBump eslint-plugin-jest from 29.15.2 to 29.16.6 (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/771\">#771</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/75763629d4dad645cf9bda516293f9a79adc490d\"><code>7576362</code></a>\nBump eslint from 10.5.0 to 10.11.0 (<a\nhref=\"https://redirect.github.com/actions/setup-dotnet/issues/772\">#772</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-dotnet/commit/074373ff885ac73f77e5f1d46785eeb8c925e06a\"><code>074373f</code></a>\nAdd check-latest input to reuse a locally installed .NET SDK and skip\nnetwork...</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `actions/setup-go` from 7.0.0 to 7.1.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/actions/setup-go/releases\">actions/setup-go's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v7.1.0</h2>\n<h2>What's Changed</h2>\n<h3>Enhancements</h3>\n<ul>\n<li>Expose go env variables as action outputs by <a\nhref=\"https://github.com/v-mahabaleshwars\"><code>@​v-mahabaleshwars</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/791\">actions/setup-go#791</a></li>\n<li>Preserve native Go environment names in action outputs by <a\nhref=\"https://github.com/v-mahabaleshwars\"><code>@​v-mahabaleshwars</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/793\">actions/setup-go#793</a></li>\n<li>Add support for native Go version syntax in go-version input by <a\nhref=\"https://github.com/v-jitenderpalsingh\"><code>@​v-jitenderpalsingh</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/804\">actions/setup-go#804</a></li>\n<li>Add support for rc and beta versions in go.mod file by <a\nhref=\"https://github.com/arnested\"><code>@​arnested</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/701\">actions/setup-go#701</a></li>\n<li>Clarify description of go-bin-path output and its fallback behavior\nby <a\nhref=\"https://github.com/v-mahabaleshwars\"><code>@​v-mahabaleshwars</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/803\">actions/setup-go#803</a></li>\n<li>Group verbose Go installation logs and normalize package.json line\nendings by <a\nhref=\"https://github.com/v-priyagupta108\"><code>@​v-priyagupta108</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/789\">actions/setup-go#789</a></li>\n</ul>\n<h3>Dependency updates</h3>\n<ul>\n<li>Bump js-yaml from 3.15.1 to 3.15.2 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/790\">actions/setup-go#790</a></li>\n<li>Bump <code>@​actions/cache</code> to 6.3.0 by <a\nhref=\"https://github.com/qmuntal\"><code>@​qmuntal</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/794\">actions/setup-go#794</a></li>\n<li>Bump handlebars from 4.7.9 to 4.7.10 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/802\">actions/setup-go#802</a></li>\n<li>Bump nock from 14.0.15 to 14.0.17 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/767\">actions/setup-go#767</a></li>\n<li>Bump <code>@​typescript-eslint/parser</code> from 8.62.0 to 8.72.1\nby <a href=\"https://github.com/dependabot\"><code>@​dependabot</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/777\">actions/setup-go#777</a></li>\n<li>Bump undici from 6.28.0 to 6.29.1 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/807\">actions/setup-go#807</a></li>\n<li>Bump eslint-plugin-jest from 29.15.2 to 29.17.0 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/issues/776\">#776</a>\n </li>\n<li>Bump <code>@​typescript-eslint/eslint-plugin</code> from 8.62.0 to\n8.72.1 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/778\">actions/setup-go#778</a></li>\n<li>Bump prettier from 3.8.4 to 3.9.10 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a> in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/775\">actions/setup-go#775</a></li>\n<li>Bump package version to 7.1.0 by <a\nhref=\"https://github.com/v-priyagupta108\"><code>@​v-priyagupta108</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/818\">actions/setup-go#818</a></li>\n<li>fix: resolve audit/license failures by <a\nhref=\"https://github.com/v-HarithaVattikuti\"><code>@​v-HarithaVattikuti</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/784\">actions/setup-go#784</a></li>\n<li>Upgrade checkout refs and docs to v7 by <a\nhref=\"https://github.com/v-HarithaVattikuti\"><code>@​v-HarithaVattikuti</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/779\">actions/setup-go#779</a></li>\n<li>fix: update macOS runner configuration to use macOS 15 Intel by <a\nhref=\"https://github.com/v-priya-kinthali\"><code>@​v-priya-kinthali</code></a>\nin <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/786\">actions/setup-go#786</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a href=\"https://github.com/qmuntal\"><code>@​qmuntal</code></a> made\ntheir first contribution in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/794\">actions/setup-go#794</a></li>\n<li><a\nhref=\"https://github.com/v-jitenderpalsingh\"><code>@​v-jitenderpalsingh</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/804\">actions/setup-go#804</a></li>\n<li><a href=\"https://github.com/arnested\"><code>@​arnested</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/actions/setup-go/pull/701\">actions/setup-go#701</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/actions/setup-go/compare/v7.0.0...v7.1.0\">https://github.com/actions/setup-go/compare/v7.0.0...v7.1.0</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/d8cbb8045d7f43706b9177cceb36c1f91a6644d5\"><code>d8cbb80</code></a>\nchore: update version from 7.0.0 to 7.1.0 (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/818\">#818</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/67f1e362c72df20da72e297cd4a93f4cb1390aad\"><code>67f1e36</code></a>\nchore(deps-dev): bump prettier from 3.8.4 to 3.9.10 (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/775\">#775</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/f80de0ae489ce359e7f0b694003c58fc4aad8a98\"><code>f80de0a</code></a>\nchore(deps-dev): bump <code>@​typescript-eslint/eslint-plugin</code> (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/778\">#778</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/8b677753fd4b4d6609c9c9625407df2960c5e109\"><code>8b67775</code></a>\nchore(deps-dev): bump eslint-plugin-jest from 29.15.2 to 29.17.0 (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/776\">#776</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/c59e680a3b399cb1272d1b0acf429d38467a500b\"><code>c59e680</code></a>\nchore(deps): bump undici from 6.28.0 to 6.29.1 (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/807\">#807</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/74378e4948e3ebcff654dee06dfe126ec3974427\"><code>74378e4</code></a>\nchore(deps-dev): bump <code>@​typescript-eslint/parser</code> from\n8.62.0 to 8.72.1 (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/777\">#777</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/6cd18432894b58b2fb98b75945e86d9d4d442d22\"><code>6cd1843</code></a>\nRebase onto main and update nock from 14.0.15 to 15.0.0 (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/767\">#767</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/802e89cd7394b98352d79117a8b463bbfc2fdacf\"><code>802e89c</code></a>\nchore(deps-dev): bump handlebars from 4.7.9 to 4.7.10 (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/802\">#802</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/7d2730e317c8366225b42fced34583b26440a9cc\"><code>7d2730e</code></a>\nAdd support for rc and beta versions in go.mod file (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/701\">#701</a>)</li>\n<li><a\nhref=\"https://github.com/actions/setup-go/commit/b2a9ab24f04885adb52faf6bdccb0bb7dfb3c187\"><code>b2a9ab2</code></a>\nClarify description of go-bin-path output and its fallback behavior (<a\nhref=\"https://redirect.github.com/actions/setup-go/issues/803\">#803</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/actions/setup-go/compare/b7ad1dad31e06c5925ef5d2fc7ad053ef454303e...d8cbb8045d7f43706b9177cceb36c1f91a6644d5\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `taiki-e/install-action` from 2.90.3 to 2.90.8\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/taiki-e/install-action/releases\">taiki-e/install-action's\nreleases</a>.</em></p>\n<blockquote>\n<h2>2.90.8</h2>\n<ul>\n<li>\n<p>Update <code>wasmtime@latest</code> to 51.0.0.</p>\n</li>\n<li>\n<p>Update <code>mise@latest</code> to 2026.11.11.</p>\n</li>\n<li>\n<p>Update <code>cargo-llvm-cov@latest</code> to 0.9.2.</p>\n</li>\n</ul>\n<h2>2.90.7</h2>\n<ul>\n<li>\n<p>Update <code>wasmtime@latest</code> to 50.0.3.</p>\n</li>\n<li>\n<p>Update <code>vacuum@latest</code> to 0.42.1.</p>\n</li>\n<li>\n<p>Update <code>trunk@latest</code> to 0.22.2.</p>\n</li>\n<li>\n<p>Update <code>mise@latest</code> to 2026.11.10.</p>\n</li>\n<li>\n<p>Update <code>kache@latest</code> to 2.2.0.</p>\n</li>\n<li>\n<p>Update <code>jaq@latest</code> to 3.2.0.</p>\n</li>\n<li>\n<p>Update <code>cargo-sort@latest</code> to 2.1.5.</p>\n</li>\n<li>\n<p>Update <code>cargo-deny@latest</code> to 0.22.0.</p>\n</li>\n</ul>\n<h2>2.90.6</h2>\n<ul>\n<li>\n<p>Update <code>wasmtime@latest</code> to 50.0.2.</p>\n</li>\n<li>\n<p>Update <code>vacuum@latest</code> to 0.41.0.</p>\n</li>\n<li>\n<p>Update <code>uv@latest</code> to 0.13.9.</p>\n</li>\n<li>\n<p>Update <code>tombi@latest</code> to 1.11.3.</p>\n</li>\n<li>\n<p>Update <code>syft@latest</code> to 1.57.2.</p>\n</li>\n<li>\n<p>Update <code>prek@latest</code> to 0.5.11.</p>\n</li>\n<li>\n<p>Update <code>mise@latest</code> to 2026.11.9.</p>\n</li>\n<li>\n<p>Update <code>kingfisher@latest</code> to 2.19.1.</p>\n</li>\n<li>\n<p>Update <code>dprint@latest</code> to 0.65.0.</p>\n</li>\n<li>\n<p>Update <code>cargo-machete@latest</code> to 0.10.1.</p>\n</li>\n<li>\n<p>Update <code>cargo-deny@latest</code> to 0.21.0.</p>\n</li>\n<li>\n<p>Update <code>biome@latest</code> to 2.6.8.</p>\n</li>\n</ul>\n<h2>2.90.5</h2>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/taiki-e/install-action/blob/main/CHANGELOG.md\">taiki-e/install-action's\nchangelog</a>.</em></p>\n<blockquote>\n<h1>Changelog</h1>\n<p>All notable changes to this project will be documented in this\nfile.</p>\n<p>This project adheres to <a href=\"https://semver.org\">Semantic\nVersioning</a>.</p>\n<!-- raw HTML omitted -->\n<h2>[Unreleased]</h2>\n<ul>\n<li>\n<p>Update <code>mise@latest</code> to 2026.11.15.</p>\n</li>\n<li>\n<p>Update <code>gungraun-runner@latest</code> to 0.20.1.</p>\n</li>\n<li>\n<p>Update <code>cargo-binstall@latest</code> to 1.29.0.</p>\n</li>\n<li>\n<p>Update <code>prek@latest</code> to 0.5.12.</p>\n</li>\n<li>\n<p>Update <code>kache@latest</code> to 2.4.0.</p>\n</li>\n<li>\n<p>Update <code>d2@latest</code> to 0.10.0.</p>\n</li>\n<li>\n<p>Update <code>cosign@latest</code> to 3.1.6.</p>\n</li>\n<li>\n<p>Update <code>cargo-xwin@latest</code> to 0.24.2.</p>\n</li>\n<li>\n<p>Update <code>cargo-deny@latest</code> to 0.22.2.</p>\n</li>\n<li>\n<p>Update <code>cargo-crap@latest</code> to 0.10.0.</p>\n</li>\n</ul>\n<h2>[2.90.11] - 2026-11-26</h2>\n<ul>\n<li>\n<p>Update <code>vacuum@latest</code> to 0.43.0.</p>\n</li>\n<li>\n<p>Update <code>uv@latest</code> to 0.13.10.</p>\n</li>\n<li>\n<p>Update <code>kache@latest</code> to 2.3.1.</p>\n</li>\n<li>\n<p>Update <code>cargo-auditable@latest</code> to 0.7.8.</p>\n</li>\n</ul>\n<h2>[2.90.10] - 2026-11-25</h2>\n<ul>\n<li>Update <code>sccache@latest</code> to 0.20.1.</li>\n</ul>\n<h2>[2.90.9] - 2026-11-25</h2>\n<ul>\n<li>Update <code>zizmor@latest</code> to 1.33.1.</li>\n</ul>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/fe3acb53a98b62c772db35de75ce0e4595e7ca8c\"><code>fe3acb5</code></a>\nRelease 2.90.8</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/065f8025f86509622fb619d973b977eced210aa4\"><code>065f802</code></a>\nUpdate <code>wasmtime@latest</code> to 51.0.0</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/cd28a3f76c317d51c0d1c77ee8697dcdd70f4b8e\"><code>cd28a3f</code></a>\nUpdate <code>mise@latest</code> to 2026.11.11</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/8a0aeaf3cada119371d3d628125bad81bc05c3d0\"><code>8a0aeaf</code></a>\nUpdate kache manifest</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/a54ba3eae7b7d1533276c2ba6420ed003e5738db\"><code>a54ba3e</code></a>\nUpdate <code>cargo-llvm-cov@latest</code> to 0.9.2</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/25f51f6b1bf4e18876107cece836f4f77ac17c8c\"><code>25f51f6</code></a>\nRelease 2.90.7</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/b88b3072ed557655e3044bb4ff4ec592c47ee685\"><code>b88b307</code></a>\ncodegen: Mark coreutils 0.13.0 as broken</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/e8faa158484ebb667e0fee35517f0d506f454424\"><code>e8faa15</code></a>\nUpdate wasmtime manifest</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/b9d33eece9998acb44e8a002dd6d8eed0b5cd6a7\"><code>b9d33ee</code></a>\nUpdate changelog</li>\n<li><a\nhref=\"https://github.com/taiki-e/install-action/commit/6f3ef0cfb051a582fa6848dd6ebecd806a4c782b\"><code>6f3ef0c</code></a>\nUpdate .deny.toml</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/taiki-e/install-action/compare/cfdb7ed4ccc7c7dce37759eae89dc5674b469b39...fe3acb53a98b62c772db35de75ce0e4595e7ca8c\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `astral-sh/setup-uv` from 10.3.2 to 10.4.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/astral-sh/setup-uv/releases\">astral-sh/setup-uv's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v10.4.0 🌈 New input <code>require-checksums</code> and bug\nfixing</h2>\n<h2>Changes</h2>\n<p>This release adds the new input <code>require-checksums</code>. Its\n<code>false</code> by default and when you enable it, it will fail the\naction when no checksum is known for a release. This can happen when you\nuse <code>version: latest</code> and the version of\n<code>astral-sh/setup-uv</code> that you are running does not bundle the\nknown checksum for the uv version just released. In that case you can\nalways supply the checksum yourself using the <code>checksum</code>\ninput.</p>\n<p>It is also a second layer of defense when using <code>version:\nlatest-known</code></p>\n<hr />\n<p>Special thanks to <a\nhref=\"https://github.com/yamamoto7\"><code>@​yamamoto7</code></a> that\nfixed using PEP440 specifiers in the <code>version</code> and <a\nhref=\"https://github.com/zsol\"><code>@​zsol</code></a> for fixing\n<code>cache-python: true</code> on Windows runners.</p>\n<h2>🐛 Bug fixes</h2>\n<ul>\n<li>fix: resolve partial PEP 440 specifiers with PEP 440 semantics <a\nhref=\"https://github.com/yamamoto7\"><code>@​yamamoto7</code></a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1128\">#1128</a>)</li>\n<li>Repair cached Python directory junctions on Windows <a\nhref=\"https://github.com/zsol\"><code>@​zsol</code></a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1122\">#1122</a>)</li>\n</ul>\n<h2>🚀 Enhancements</h2>\n<ul>\n<li>Add the <code>require-checksums</code> input <a\nhref=\"https://github.com/woodruffw\"><code>@​woodruffw</code></a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1139\">#1139</a>)</li>\n</ul>\n<h2>🧰 Maintenance</h2>\n<ul>\n<li>chore: update known checksums for 0.13.9 @<a\nhref=\"https://github.com/apps/github-actions\">github-actions[bot]</a>\n(<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1147\">#1147</a>)</li>\n<li>Update CI Node.js to 24.22.1 for the eMudhra fix <a\nhref=\"https://github.com/woodruffw\"><code>@​woodruffw</code></a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1146\">#1146</a>)</li>\n<li>Pin astral-sh/github-actions to 2026.11.16.0 <a\nhref=\"https://github.com/woodruffw\"><code>@​woodruffw</code></a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1145\">#1145</a>)</li>\n<li>chore: update known checksums for 0.13.8 @<a\nhref=\"https://github.com/apps/github-actions\">github-actions[bot]</a>\n(<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1131\">#1131</a>)</li>\n<li>Fix workflow tests after ubuntu-latest switch to 26.04 <a\nhref=\"https://github.com/eifinger\"><code>@​eifinger</code></a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1129\">#1129</a>)</li>\n<li>Run demudhra first on macOS <a\nhref=\"https://github.com/woodruffw\"><code>@​woodruffw</code></a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1125\">#1125</a>)</li>\n<li>chore: update known checksums for 0.13.7 @<a\nhref=\"https://github.com/apps/github-actions\">github-actions[bot]</a>\n(<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1124\">#1124</a>)</li>\n</ul>\n<h2>📚 Documentation</h2>\n<ul>\n<li>docs: update version references to v10.3.3 @<a\nhref=\"https://github.com/apps/github-actions\">github-actions[bot]</a>\n(<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1120\">#1120</a>)</li>\n</ul>\n<h2>⬆️ Dependency updates</h2>\n<ul>\n<li>chore(deps): bump zizmorcore/zizmor-action from 0.6.4 to 0.7.1 @<a\nhref=\"https://github.com/apps/dependabot\">dependabot[bot]</a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1144\">#1144</a>)</li>\n<li>chore(deps): roll up Dependabot dependency updates <a\nhref=\"https://github.com/eifinger\"><code>@​eifinger</code></a> (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1130\">#1130</a>)</li>\n<li>chore(deps): bump release-drafter/release-drafter from 7.7.0 to\n7.9.0 @<a href=\"https://github.com/apps/dependabot\">dependabot[bot]</a>\n(<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1121\">#1121</a>)</li>\n</ul>\n<h2>v10.3.3 🌈 Use Astral mirror for version manifests with GitHub\nfallback</h2>\n<h2>Changes</h2>\n<p>This release contains something that should have been included a very\nlong time ago. Sorry for sleeping on that.</p>\n<p>This action now retrieves the release manifest that contains the\navailable versions, their download links and checksums from the Astral\nmirror, rather than trying GitHub first. This should present much more\nstable.\n(Known checksums are still checked, so the security impact does not\nchange)</p>\n<p>Also a big thank you to <a\nhref=\"https://github.com/soujasK\"><code>@​soujasK</code></a> for a set\nof bugfixes 👏</p>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/1db35dd8eee11c5894872e0b383ae6c406cf738d\"><code>1db35dd</code></a>\nchore: update known checksums for 0.13.9 (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1147\">#1147</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/b0fdc328c65964c12e997446c1c75b18577b9f1a\"><code>b0fdc32</code></a>\nUpdate CI Node.js to 24.22.1 for the eMudhra fix (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1146\">#1146</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/de938e707d6c238b34e29b5770a011e3155e2a3c\"><code>de938e7</code></a>\nAdd the <code>require-checksums</code> input (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1139\">#1139</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/fc0acc2d6f3ebbe375e86ac365172fe5bcf926a4\"><code>fc0acc2</code></a>\nPin astral-sh/github-actions to 2026.11.16.0 (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1145\">#1145</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/17e0973e660f96e80ee1c1b479ad9464a56d346c\"><code>17e0973</code></a>\nchore(deps): bump zizmorcore/zizmor-action from 0.6.4 to 0.7.1 (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1144\">#1144</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/963ce8fe9e4fb39553bd07a010f5e986c4dcff9d\"><code>963ce8f</code></a>\nchore: update known checksums for 0.13.8 (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1131\">#1131</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/5e83ccf689000bf635d77af2cdbad36ca1397375\"><code>5e83ccf</code></a>\nchore(deps): roll up Dependabot dependency updates (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1130\">#1130</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/898180d41d2947dacf2409060a43f19895a4c95a\"><code>898180d</code></a>\nfix: resolve partial PEP 440 specifiers with PEP 440 semantics (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1128\">#1128</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/bd4d5efd86ffcc60e217645fd6b405a4d0d1ee13\"><code>bd4d5ef</code></a>\nFix workflow tests after ubuntu-latest switch to 26.04 (<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1129\">#1129</a>)</li>\n<li><a\nhref=\"https://github.com/astral-sh/setup-uv/commit/0a73d6eb01c0201c8fc84847d0f4425b704ad66d\"><code>0a73d6e</code></a>\nchore(deps): bump release-drafter/release-drafter from 7.7.0 to 7.9.0\n(<a\nhref=\"https://redirect.github.com/astral-sh/setup-uv/issues/1121\">#1121</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/astral-sh/setup-uv/compare/07a047e608db84b3d8c06cd9a7c7dcc9c355c18e...1db35dd8eee11c5894872e0b383ae6c406cf738d\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\n\nDependabot will resolve any conflicts with this PR as long as you don't\nalter it yourself. You can also trigger a rebase manually by commenting\n`@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits\nthat have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all\nof the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's major version (unless you unignore this specific\ndependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's minor version (unless you unignore this specific\ndependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR\nand stop Dependabot creating any more for the specific dependency\n(unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore\nconditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will\nremove the ignore condition of the specified dependency and ignore\nconditions\n\n\n</details>\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T08:07:58-07:00",
          "tree_id": "b1fa1e8bed2f67f15d3e4a1a628f581e8de1e398",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/677457a80ea305ec581bd8b7588807af69bb55b5"
        },
        "date": 1796224354032,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 969.815,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 977.298,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 983.312,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 985.073,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.067,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 74.291,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 90.281,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 112.623,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.175,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.12,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 25.321,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.392,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.095,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.918,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.591,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.301,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.907,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.386,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.404,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.611,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 44.291,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.077,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 41.786,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.195,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "42c41e98d1ef88b3c39e948c6999534579086048",
          "message": "Merge pull request #308 from hyperlight-dev/ci/arm64-postcard-submodules\n\nci: fix the arm64 test job and the macOS cold-snap ceilings",
          "timestamp": "2026-12-02T09:10:31-07:00",
          "tree_id": "c0eb6cd7de52eb35b76540313ab1fc7c2adec558",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/42c41e98d1ef88b3c39e948c6999534579086048"
        },
        "date": 1796228068424,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 719.217,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 721.473,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 729.486,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 731.036,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 65.643,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.097,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 66.455,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 83.829,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.034,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.813,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.401,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.151,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.758,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.755,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.626,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.895,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.235,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.277,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.773,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.709,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.257,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 20.761,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 27.688,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 43.369,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce0849f0329b376c1914817245a9bd5919ce96a2",
          "message": "build(deps): bump the wasmtime group across 3 directories with 5 updates (#297)\n\nBumps the wasmtime group with 4 updates in the /drivers/wasmtime/driver\ndirectory: [wasmtime](https://github.com/bytecodealliance/wasmtime),\n[wasmtime-wasi](https://github.com/bytecodealliance/wasmtime),\n[wasmparser](https://github.com/bytecodealliance/wasm-tools) and\n[wat](https://github.com/bytecodealliance/wasm-tools).\nBumps the wasmtime group with 1 update in the\n/examples/wasmtime/calculator directory:\n[wasip3](https://github.com/bytecodealliance/wasi-rs).\nBumps the wasmtime group with 1 update in the\n/examples/wasmtime/hello-p3 directory:\n[wasip3](https://github.com/bytecodealliance/wasi-rs).\n\nUpdates `wasmtime` from 50.0.0 to 51.0.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/bytecodealliance/wasmtime/releases\">wasmtime's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v51.0.0</h2>\n<h2>51.0.0</h2>\n<p>Released 2026-11-20.</p>\n<h3>Added</h3>\n<ul>\n<li>\n<p>Cranelift has initial support for 128-bit atomics on AArch64.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14475\">#14475</a></p>\n</li>\n<li>\n<p>Cranelift has initial support for 128-bit atomics on s390x.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14771\">#14771</a>\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14809\">#14809</a></p>\n</li>\n<li>\n<p>Cranelift now has an <code>interrupt_poll</code> instruction suitable\nfor generating a\nnative signal with an architectural load which the embedder has\nnecessary\nmetadata to redirect execution if necessary.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14579\">#14579</a></p>\n</li>\n<li>\n<p>Wasmtime now has the ability to precompute symbol tables with the\n<code>GuestProfiler</code> to greatly improve the cost of capturing\nprofiles across many\nstores of the same module's intances.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14753\">#14753</a></p>\n</li>\n<li>\n<p>Wasmtime now supports filling in unknown imports with functions that\nreturn\ndefault values.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14746\">#14746</a></p>\n</li>\n<li>\n<p>The <code>WorkerState</code> trait in <code>wasmtime-wais-http</code>\nnow has a <code>poll</code> method which\ncan be overridden to hook into polling of guest-based futures.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14847\">#14847</a></p>\n</li>\n<li>\n<p>The WIT <code>map</code> type can now be used from the C API.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14840\">#14840</a></p>\n</li>\n<li>\n<p>The host Rust type used for a WIT <code>map</code> type's bindings\ncan now be customized\nin <code>bindgen!</code>.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14927\">#14927</a></p>\n</li>\n<li>\n<p>A new <code>Global::get_numeric</code> function allows getting the\nvalue of a <code>Global</code>\nwith a <code>StoreContext</code>, but only for numeric values.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14979\">#14979</a></p>\n</li>\n<li>\n<p>The <code>wasmtime serve</code> subcommand now has a\n<code>--post-return-timeout</code> option.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14880\">#14880</a></p>\n</li>\n<li>\n<p>Cranelift now has a <code>volatile</code> memory flag.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14999\">#14999</a></p>\n</li>\n<li>\n<p>Wasmtime and the CLI now support configuring buffer sizes in WASI to\nbe used</p>\n</li>\n</ul>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/main/RELEASES.md\">wasmtime's\nchangelog</a>.</em></p>\n<blockquote>\n<h2>52.0.0</h2>\n<p>Unreleased.</p>\n<h3>Added</h3>\n<h3>Changed</h3>\n<hr />\n<p>Release notes for previous releases of Wasmtime can be found on the\nrespective\nrelease branches of the Wasmtime repository.</p>\n<!-- raw HTML omitted -->\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-51.0.0/RELEASES.md\">51.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-50.0.0/RELEASES.md\">50.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-49.0.0/RELEASES.md\">49.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-48.0.0/RELEASES.md\">48.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-47.0.0/RELEASES.md\">47.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-46.0.0/RELEASES.md\">46.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-45.0.0/RELEASES.md\">45.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-44.0.0/RELEASES.md\">44.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-43.0.0/RELEASES.md\">43.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-42.0.0/RELEASES.md\">42.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-41.0.0/RELEASES.md\">41.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-40.0.0/RELEASES.md\">40.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-39.0.0/RELEASES.md\">39.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-38.0.0/RELEASES.md\">38.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-37.0.0/RELEASES.md\">37.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-36.0.0/RELEASES.md\">36.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-35.0.0/RELEASES.md\">35.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-34.0.0/RELEASES.md\">34.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-33.0.0/RELEASES.md\">33.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-32.0.0/RELEASES.md\">32.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-31.0.0/RELEASES.md\">31.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-30.0.0/RELEASES.md\">30.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-29.0.0/RELEASES.md\">29.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-28.0.0/RELEASES.md\">28.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-27.0.0/RELEASES.md\">27.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-26.0.0/RELEASES.md\">26.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-25.0.0/RELEASES.md\">25.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-24.0.0/RELEASES.md\">24.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-23.0.0/RELEASES.md\">23.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-22.0.0/RELEASES.md\">22.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-21.0.0/RELEASES.md\">21.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-20.0.0/RELEASES.md\">20.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-19.0.0/RELEASES.md\">19.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-18.0.0/RELEASES.md\">18.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-17.0.0/RELEASES.md\">17.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-16.0.0/RELEASES.md\">16.0.x</a></li>\n</ul>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/32656dc4873fcec5c8662aa937bd01acda3b2e85\"><code>32656dc</code></a>\nRelease Wasmtime 51.0.0 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15391\">#15391</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/b779708796756633f0e86cc7ae33b8feeb99a59b\"><code>b779708</code></a>\nDisallow colons in all paths on Windows (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15372\">#15372</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/f84129bd1276bd11b59ef5a051bcd30afd75d9e3\"><code>f84129b</code></a>\nAdd a github actions lock file (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15355\">#15355</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/4eb194091fb4f0c2e6fa6383daf676acb6b78a5d\"><code>4eb1940</code></a>\n[51] backports (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15310\">#15310</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/d85b0eceba8db0dccb6e12e1dbb7da1e9d60edfb\"><code>d85b0ec</code></a>\nRevert part of <a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15000\">#15000</a>,\nallow mixing imports/exports (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15238\">#15238</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/c839c0729d3cf53dff4f52223cbf6159b1584ec7\"><code>c839c07</code></a>\nUse the latest patch update of Rust in CI (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15219\">#15219</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/54b60705bf2d22e481e600844d1f6557eb74ef74\"><code>54b6070</code></a>\n[release-51] add Config::asan_compatible_code (backport <a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15156\">#15156</a>)\n(<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15176\">#15176</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/bd2d4b996de84125448062fcc8bbe36bf8d21bcb\"><code>bd2d4b9</code></a>\nAdd release notes (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15169\">#15169</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/62e36a903f50cd9bc8739d3857967a1280308686\"><code>62e36a9</code></a>\nRelease Wasmtime 51.0.0-rc.1 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15155\">#15155</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/0147096be6dbf53971f2f56f7403aa5774704ec1\"><code>0147096</code></a>\nDo not force the <code>VMDeferredThread</code> for borrows (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15034\">#15034</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/bytecodealliance/wasmtime/compare/v50.0.0...v51.0.0\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `wasmtime-wasi` from 50.0.0 to 51.0.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/bytecodealliance/wasmtime/releases\">wasmtime-wasi's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v51.0.0</h2>\n<h2>51.0.0</h2>\n<p>Released 2026-11-20.</p>\n<h3>Added</h3>\n<ul>\n<li>\n<p>Cranelift has initial support for 128-bit atomics on AArch64.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14475\">#14475</a></p>\n</li>\n<li>\n<p>Cranelift has initial support for 128-bit atomics on s390x.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14771\">#14771</a>\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14809\">#14809</a></p>\n</li>\n<li>\n<p>Cranelift now has an <code>interrupt_poll</code> instruction suitable\nfor generating a\nnative signal with an architectural load which the embedder has\nnecessary\nmetadata to redirect execution if necessary.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14579\">#14579</a></p>\n</li>\n<li>\n<p>Wasmtime now has the ability to precompute symbol tables with the\n<code>GuestProfiler</code> to greatly improve the cost of capturing\nprofiles across many\nstores of the same module's intances.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14753\">#14753</a></p>\n</li>\n<li>\n<p>Wasmtime now supports filling in unknown imports with functions that\nreturn\ndefault values.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14746\">#14746</a></p>\n</li>\n<li>\n<p>The <code>WorkerState</code> trait in <code>wasmtime-wais-http</code>\nnow has a <code>poll</code> method which\ncan be overridden to hook into polling of guest-based futures.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14847\">#14847</a></p>\n</li>\n<li>\n<p>The WIT <code>map</code> type can now be used from the C API.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14840\">#14840</a></p>\n</li>\n<li>\n<p>The host Rust type used for a WIT <code>map</code> type's bindings\ncan now be customized\nin <code>bindgen!</code>.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14927\">#14927</a></p>\n</li>\n<li>\n<p>A new <code>Global::get_numeric</code> function allows getting the\nvalue of a <code>Global</code>\nwith a <code>StoreContext</code>, but only for numeric values.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14979\">#14979</a></p>\n</li>\n<li>\n<p>The <code>wasmtime serve</code> subcommand now has a\n<code>--post-return-timeout</code> option.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14880\">#14880</a></p>\n</li>\n<li>\n<p>Cranelift now has a <code>volatile</code> memory flag.\n<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/pull/14999\">#14999</a></p>\n</li>\n<li>\n<p>Wasmtime and the CLI now support configuring buffer sizes in WASI to\nbe used</p>\n</li>\n</ul>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/main/RELEASES.md\">wasmtime-wasi's\nchangelog</a>.</em></p>\n<blockquote>\n<h2>52.0.0</h2>\n<p>Unreleased.</p>\n<h3>Added</h3>\n<h3>Changed</h3>\n<hr />\n<p>Release notes for previous releases of Wasmtime can be found on the\nrespective\nrelease branches of the Wasmtime repository.</p>\n<!-- raw HTML omitted -->\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-51.0.0/RELEASES.md\">51.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-50.0.0/RELEASES.md\">50.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-49.0.0/RELEASES.md\">49.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-48.0.0/RELEASES.md\">48.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-47.0.0/RELEASES.md\">47.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-46.0.0/RELEASES.md\">46.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-45.0.0/RELEASES.md\">45.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-44.0.0/RELEASES.md\">44.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-43.0.0/RELEASES.md\">43.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-42.0.0/RELEASES.md\">42.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-41.0.0/RELEASES.md\">41.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-40.0.0/RELEASES.md\">40.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-39.0.0/RELEASES.md\">39.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-38.0.0/RELEASES.md\">38.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-37.0.0/RELEASES.md\">37.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-36.0.0/RELEASES.md\">36.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-35.0.0/RELEASES.md\">35.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-34.0.0/RELEASES.md\">34.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-33.0.0/RELEASES.md\">33.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-32.0.0/RELEASES.md\">32.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-31.0.0/RELEASES.md\">31.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-30.0.0/RELEASES.md\">30.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-29.0.0/RELEASES.md\">29.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-28.0.0/RELEASES.md\">28.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-27.0.0/RELEASES.md\">27.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-26.0.0/RELEASES.md\">26.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-25.0.0/RELEASES.md\">25.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-24.0.0/RELEASES.md\">24.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-23.0.0/RELEASES.md\">23.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-22.0.0/RELEASES.md\">22.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-21.0.0/RELEASES.md\">21.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-20.0.0/RELEASES.md\">20.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-19.0.0/RELEASES.md\">19.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-18.0.0/RELEASES.md\">18.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-17.0.0/RELEASES.md\">17.0.x</a></li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/blob/release-16.0.0/RELEASES.md\">16.0.x</a></li>\n</ul>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/32656dc4873fcec5c8662aa937bd01acda3b2e85\"><code>32656dc</code></a>\nRelease Wasmtime 51.0.0 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15391\">#15391</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/b779708796756633f0e86cc7ae33b8feeb99a59b\"><code>b779708</code></a>\nDisallow colons in all paths on Windows (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15372\">#15372</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/f84129bd1276bd11b59ef5a051bcd30afd75d9e3\"><code>f84129b</code></a>\nAdd a github actions lock file (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15355\">#15355</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/4eb194091fb4f0c2e6fa6383daf676acb6b78a5d\"><code>4eb1940</code></a>\n[51] backports (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15310\">#15310</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/d85b0eceba8db0dccb6e12e1dbb7da1e9d60edfb\"><code>d85b0ec</code></a>\nRevert part of <a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15000\">#15000</a>,\nallow mixing imports/exports (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15238\">#15238</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/c839c0729d3cf53dff4f52223cbf6159b1584ec7\"><code>c839c07</code></a>\nUse the latest patch update of Rust in CI (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15219\">#15219</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/54b60705bf2d22e481e600844d1f6557eb74ef74\"><code>54b6070</code></a>\n[release-51] add Config::asan_compatible_code (backport <a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15156\">#15156</a>)\n(<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15176\">#15176</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/bd2d4b996de84125448062fcc8bbe36bf8d21bcb\"><code>bd2d4b9</code></a>\nAdd release notes (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15169\">#15169</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/62e36a903f50cd9bc8739d3857967a1280308686\"><code>62e36a9</code></a>\nRelease Wasmtime 51.0.0-rc.1 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15155\">#15155</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasmtime/commit/0147096be6dbf53971f2f56f7403aa5774704ec1\"><code>0147096</code></a>\nDo not force the <code>VMDeferredThread</code> for borrows (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasmtime/issues/15034\">#15034</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/bytecodealliance/wasmtime/compare/v50.0.0...v51.0.0\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `wasmparser` from 0.262.0 to 0.263.0\n<details>\n<summary>Commits</summary>\n<ul>\n<li>See full diff in <a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commits\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `wat` from 1.262.0 to 1.263.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/bytecodealliance/wasm-tools/releases\">wat's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v1.263.0</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>Bump arbitrary from 1.4.2 to 1.5.0 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2772\">bytecodealliance/wasm-tools#2772</a></li>\n<li>mutate: Remove <code>eq-associates</code> rewrite rules by <a\nhref=\"https://github.com/tamaroning\"><code>@​tamaroning</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2776\">bytecodealliance/wasm-tools#2776</a></li>\n<li>wit-parser: reject <a\nhref=\"https://github.com/external-id\"><code>@​external-id</code></a>\nwhere it isn't supported by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2781\">bytecodealliance/wasm-tools#2781</a></li>\n<li>mutate: Remove algebric rewrites that breaks semantics by <a\nhref=\"https://github.com/tamaroning\"><code>@​tamaroning</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2774\">bytecodealliance/wasm-tools#2774</a></li>\n<li>wast: support map values by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2784\">bytecodealliance/wasm-tools#2784</a></li>\n<li>wasm-wave: return an error instead of panicking on unsupported\nvalues by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2778\">bytecodealliance/wasm-tools#2778</a></li>\n<li>Expose the types within a <code>ModuleType</code> by <a\nhref=\"https://github.com/alexcrichton\"><code>@​alexcrichton</code></a>\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2786\">bytecodealliance/wasm-tools#2786</a></li>\n<li>wast: accept import/export attributes in any order by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2780\">bytecodealliance/wasm-tools#2780</a></li>\n<li>Update spec test suite by <a\nhref=\"https://github.com/alexcrichton\"><code>@​alexcrichton</code></a>\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2787\">bytecodealliance/wasm-tools#2787</a></li>\n<li>wasm-wave: support the component model map type by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2782\">bytecodealliance/wasm-tools#2782</a></li>\n<li>Bump wit-bindgen from 0.62.0 to 0.63.0 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2788\">bytecodealliance/wasm-tools#2788</a></li>\n<li>mutate: Don't reorder, drop or duplicate effectful operands by <a\nhref=\"https://github.com/tamaroning\"><code>@​tamaroning</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2775\">bytecodealliance/wasm-tools#2775</a></li>\n<li>Move recursion in <code>wasmprinter</code> to the heap by <a\nhref=\"https://github.com/alexcrichton\"><code>@​alexcrichton</code></a>\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2790\">bytecodealliance/wasm-tools#2790</a></li>\n<li>Reject handles in the value types of maps by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2791\">bytecodealliance/wasm-tools#2791</a></li>\n<li>Plumb wasm features through reencoding/printing by <a\nhref=\"https://github.com/alexcrichton\"><code>@​alexcrichton</code></a>\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2797\">bytecodealliance/wasm-tools#2797</a></li>\n<li>Implement the acquire-release-atomics proposal by <a\nhref=\"https://github.com/alexcrichton\"><code>@​alexcrichton</code></a>\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2799\">bytecodealliance/wasm-tools#2799</a></li>\n<li>wasmprinter: fix outer aliases that print unparsable or shadowed\nidentifiers by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2795\">bytecodealliance/wasm-tools#2795</a></li>\n<li>wast: parse core rec groups in component and instance types by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2798\">bytecodealliance/wasm-tools#2798</a></li>\n<li>Implement the multibyte-array-access proposal by <a\nhref=\"https://github.com/alexcrichton\"><code>@​alexcrichton</code></a>\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2800\">bytecodealliance/wasm-tools#2800</a></li>\n<li>wit-parser: fix panics decoding WIT from components by <a\nhref=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a> in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2794\">bytecodealliance/wasm-tools#2794</a></li>\n<li>Bump wasmtime from 49.0.1 to 50.0.0 by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2801\">bytecodealliance/wasm-tools#2801</a></li>\n<li>wasm-wave: require commas between record/flag/map entries per the\ngrammar by <a\nhref=\"https://github.com/willemschots\"><code>@​willemschots</code></a>\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2802\">bytecodealliance/wasm-tools#2802</a></li>\n<li>Release wasm-tools 1.263.0 by <a\nhref=\"https://github.com/github-actions\"><code>@​github-actions</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2803\">bytecodealliance/wasm-tools#2803</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a\nhref=\"https://github.com/tamaroning\"><code>@​tamaroning</code></a> made\ntheir first contribution in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2776\">bytecodealliance/wasm-tools#2776</a></li>\n<li><a href=\"https://github.com/jrandolf\"><code>@​jrandolf</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2781\">bytecodealliance/wasm-tools#2781</a></li>\n<li><a\nhref=\"https://github.com/willemschots\"><code>@​willemschots</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/pull/2802\">bytecodealliance/wasm-tools#2802</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/bytecodealliance/wasm-tools/compare/v1.262.0...v1.263.0\">https://github.com/bytecodealliance/wasm-tools/compare/v1.262.0...v1.263.0</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/7a2fa422cdf9aeeaf488a2acac8bc94a078bfa32\"><code>7a2fa42</code></a>\nRelease wasm-tools 1.263.0 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2803\">#2803</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/e5095e9c04deab9a5a7721e3a5dedfb05e53d924\"><code>e5095e9</code></a>\nwasm-wave: require commas between record/flag/map entries per the\ngrammar (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2\">#2</a>...</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/25a937a5a902720a69881cc5e17c808791cb408b\"><code>25a937a</code></a>\nwit-parser: fix panics decoding WIT from components (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2794\">#2794</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/e6e699112496dd353d9ee07a888b6703a58bc20c\"><code>e6e6991</code></a>\nImplement the multibyte-array-access proposal (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2800\">#2800</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/cc0d3b77653571c75791291df7fa0c32bbb9405a\"><code>cc0d3b7</code></a>\nwast: parse core rec groups in component and instance types (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2798\">#2798</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/24de91cd58395a5d62fe1492098aec12e4494a07\"><code>24de91c</code></a>\nwasmprinter: fix outer aliases that print unparsable or shadowed\nidentifiers ...</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/23dc76b4f56398b4f5d978dbe2ad0aacdad7345d\"><code>23dc76b</code></a>\nImplement the acquire-release-atomics proposal (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2799\">#2799</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/ebcc07c803f322ea16d4ee209a1b8740c343e5d4\"><code>ebcc07c</code></a>\nPlumb wasm features through reencoding/printing (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2797\">#2797</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/2e6b2d6db499501a91a0b88a848435345bef1f66\"><code>2e6b2d6</code></a>\nReject handles in the value types of maps (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2791\">#2791</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasm-tools/commit/8c7a8e6404d8f4612d975fa8943a796ecc18019c\"><code>8c7a8e6</code></a>\nMove recursion in <code>wasmprinter</code> to the heap (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasm-tools/issues/2790\">#2790</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/bytecodealliance/wasm-tools/compare/v1.262.0...v1.263.0\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `wasip3` from 0.9.0+wasi-0.3.0 to 0.10.0+wasi-0.3.2\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/60948f3b1a956cf11d6dac36910eab3d9dfe70cb\"><code>60948f3</code></a>\nUpdate wit-bindgen dependency and wasip3 crate version (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/173\">#173</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/a7479ee6382d26cbead630ae9d5a05380f40c6bd\"><code>a7479ee</code></a>\nUpdate wasip3 to WASI 0.3.2 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/171\">#171</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/1b9ad0be916e4852e5d195893ea72851a7ca7a32\"><code>1b9ad0b</code></a>\nRun the wasip3 CLI example in CI (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/172\">#172</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/262d6f0d4d04688714d5e49f7d030eebd7bf785d\"><code>262d6f0</code></a>\nwaspi3: fix doc link to http service export macro (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/170\">#170</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/43007ef51303552f60fd6f1528ec5f778c33e87e\"><code>43007ef</code></a>\nUpdate wasip2 to 2.0.1 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/169\">#169</a>)</li>\n<li>See full diff in <a\nhref=\"https://github.com/bytecodealliance/wasi-rs/compare/wasip3-0.9.0...wasip3-0.10.0\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `wasip3` from 0.9.0+wasi-0.3.0 to 0.10.0+wasi-0.3.2\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/60948f3b1a956cf11d6dac36910eab3d9dfe70cb\"><code>60948f3</code></a>\nUpdate wit-bindgen dependency and wasip3 crate version (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/173\">#173</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/a7479ee6382d26cbead630ae9d5a05380f40c6bd\"><code>a7479ee</code></a>\nUpdate wasip3 to WASI 0.3.2 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/171\">#171</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/1b9ad0be916e4852e5d195893ea72851a7ca7a32\"><code>1b9ad0b</code></a>\nRun the wasip3 CLI example in CI (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/172\">#172</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/262d6f0d4d04688714d5e49f7d030eebd7bf785d\"><code>262d6f0</code></a>\nwaspi3: fix doc link to http service export macro (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/170\">#170</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/43007ef51303552f60fd6f1528ec5f778c33e87e\"><code>43007ef</code></a>\nUpdate wasip2 to 2.0.1 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/169\">#169</a>)</li>\n<li>See full diff in <a\nhref=\"https://github.com/bytecodealliance/wasi-rs/compare/wasip3-0.9.0...wasip3-0.10.0\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `wasip3` from 0.9.0+wasi-0.3.0 to 0.10.0+wasi-0.3.2\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/60948f3b1a956cf11d6dac36910eab3d9dfe70cb\"><code>60948f3</code></a>\nUpdate wit-bindgen dependency and wasip3 crate version (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/173\">#173</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/a7479ee6382d26cbead630ae9d5a05380f40c6bd\"><code>a7479ee</code></a>\nUpdate wasip3 to WASI 0.3.2 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/171\">#171</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/1b9ad0be916e4852e5d195893ea72851a7ca7a32\"><code>1b9ad0b</code></a>\nRun the wasip3 CLI example in CI (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/172\">#172</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/262d6f0d4d04688714d5e49f7d030eebd7bf785d\"><code>262d6f0</code></a>\nwaspi3: fix doc link to http service export macro (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/170\">#170</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/43007ef51303552f60fd6f1528ec5f778c33e87e\"><code>43007ef</code></a>\nUpdate wasip2 to 2.0.1 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/169\">#169</a>)</li>\n<li>See full diff in <a\nhref=\"https://github.com/bytecodealliance/wasi-rs/compare/wasip3-0.9.0...wasip3-0.10.0\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `wasip3` from 0.9.0+wasi-0.3.0 to 0.10.0+wasi-0.3.2\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/60948f3b1a956cf11d6dac36910eab3d9dfe70cb\"><code>60948f3</code></a>\nUpdate wit-bindgen dependency and wasip3 crate version (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/173\">#173</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/a7479ee6382d26cbead630ae9d5a05380f40c6bd\"><code>a7479ee</code></a>\nUpdate wasip3 to WASI 0.3.2 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/171\">#171</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/1b9ad0be916e4852e5d195893ea72851a7ca7a32\"><code>1b9ad0b</code></a>\nRun the wasip3 CLI example in CI (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/172\">#172</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/262d6f0d4d04688714d5e49f7d030eebd7bf785d\"><code>262d6f0</code></a>\nwaspi3: fix doc link to http service export macro (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/170\">#170</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/wasi-rs/commit/43007ef51303552f60fd6f1528ec5f778c33e87e\"><code>43007ef</code></a>\nUpdate wasip2 to 2.0.1 (<a\nhref=\"https://redirect.github.com/bytecodealliance/wasi-rs/issues/169\">#169</a>)</li>\n<li>See full diff in <a\nhref=\"https://github.com/bytecodealliance/wasi-rs/compare/wasip3-0.9.0...wasip3-0.10.0\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T10:18:42-07:00",
          "tree_id": "d25857b4eae9eb7075f8d31f7948ebdfc6c8aa19",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/ce0849f0329b376c1914817245a9bd5919ce96a2"
        },
        "date": 1796233383933,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 717.269,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 714.911,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 716.899,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 727.558,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 65.555,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 52.879,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 66.374,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 83.422,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.093,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.453,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.442,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.003,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.772,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.649,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.688,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.926,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.229,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.294,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.653,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.85,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.547,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 21.403,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 27.586,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 43.211,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e64e062e290e2fe915262a859c651f4f782560d7",
          "message": "build(deps): bump the cargo group across 1 directory with 7 updates (#301)\n\nBumps the cargo group with 7 updates in the / directory:\n\n| Package | From | To |\n| --- | --- | --- |\n| [rustix](https://github.com/bytecodealliance/rustix) | `1.1.5` |\n`1.1.6` |\n| [clap](https://github.com/clap-rs/clap) | `4.6.7` | `4.6.10` |\n| [toml](https://github.com/toml-rs/toml) | `1.1.8+spec-1.1.0` |\n`1.2.3+spec-1.1.0` |\n| [ureq](https://github.com/algesten/ureq) | `3.5.0` | `3.5.2` |\n| [flate2](https://github.com/rust-lang/flate2-rs) | `1.1.10` | `1.1.11`\n|\n| [anyhow](https://github.com/dtolnay/anyhow) | `1.0.104` | `1.0.105` |\n| [bytes](https://github.com/tokio-rs/bytes) | `1.12.1` | `1.12.2` |\n\n\nUpdates `rustix` from 1.1.5 to 1.1.6\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/4a563ad698b2c20ff848515821023d2265a788d0\"><code>4a563ad</code></a>\nchore: Release rustix version 1.1.6</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/8e6aaa6713d2bb64b1fdd8c472e3a32a10a76d70\"><code>8e6aaa6</code></a>\nMerge commit from fork</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/46868732d2745a48bbc6f2c9c4734ce59178991e\"><code>4686873</code></a>\nfix: expose additional termios output mode flags (<a\nhref=\"https://redirect.github.com/bytecodealliance/rustix/issues/1709\">#1709</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/c9ad9d3ee0248d75f63f879b7191879f944ce458\"><code>c9ad9d3</code></a>\nfix(net): don't trust <code>cmsg_len</code> past the end of a truncated\ncontrol buffer (...</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/98358afe9501c5f7bedcd79808ccbe589b608d4e\"><code>98358af</code></a>\nAvoid constructing a zero Pid in tcgetpgrp on non-Linux targets (<a\nhref=\"https://redirect.github.com/bytecodealliance/rustix/issues/1710\">#1710</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/664aeae372d781f962f2c971bdb689bdbe995c8c\"><code>664aeae</code></a>\nfix(net): use IPPROTO_IPV6 for IPV6_MULTICAST_HOPS (<a\nhref=\"https://redirect.github.com/bytecodealliance/rustix/issues/1692\">#1692</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/bf78ee67a24558470a44f05f800053dcb77cbe52\"><code>bf78ee6</code></a>\nfreebsd: Fix cfg gates for FreeBSD 12 (<a\nhref=\"https://redirect.github.com/bytecodealliance/rustix/issues/1707\">#1707</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/b3d81bde3c2b5fc6befaf61935f6df64a59aae67\"><code>b3d81bd</code></a>\nFix <code>fallocate</code> on Apple platforms. (<a\nhref=\"https://redirect.github.com/bytecodealliance/rustix/issues/1708\">#1708</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/915ab6f7b7f332604669060d3a0809bb1c3f70b5\"><code>915ab6f</code></a>\nfix(fs): Set proper <code>inotify</code> <code>WatchFlags</code> values\non <code>libc</code> backend (<a\nhref=\"https://redirect.github.com/bytecodealliance/rustix/issues/1714\">#1714</a>)</li>\n<li><a\nhref=\"https://github.com/bytecodealliance/rustix/commit/52d5db722bc3492dd537fd00083a7db0c3679af7\"><code>52d5db7</code></a>\nUse 32-bit UID/GID syscalls on arm, sparc, and x86 (<a\nhref=\"https://redirect.github.com/bytecodealliance/rustix/issues/1716\">#1716</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/bytecodealliance/rustix/compare/v1.1.5...v1.1.6\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `clap` from 4.6.7 to 4.6.10\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/clap-rs/clap/releases\">clap's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v4.6.10</h2>\n<h2>[4.6.10] - 2026-11-24</h2>\n<h3>Performance</h3>\n<ul>\n<li>Reduce per-argument parse overhead</li>\n</ul>\n<h2>v4.6.9</h2>\n<h2>[4.6.9] - 2026-11-20</h2>\n<h3>Fixes</h3>\n<ul>\n<li><em>(derive)</em> Avoid <code>unused_result</code></li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/clap-rs/clap/blob/main/CHANGELOG.md\">clap's\nchangelog</a>.</em></p>\n<blockquote>\n<h2>[4.6.10] - 2026-11-24</h2>\n<h3>Performance</h3>\n<ul>\n<li>Reduce per-argument parse overhead</li>\n</ul>\n<h2>[4.6.9] - 2026-11-20</h2>\n<h3>Fixes</h3>\n<ul>\n<li><em>(derive)</em> Avoid <code>unused_result</code></li>\n</ul>\n<h2>[4.6.8] - 2026-11-16</h2>\n<h3>Performance</h3>\n<ul>\n<li><em>(derive)</em> Reudce stack usage in <code>dev</code>\nprofile</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/13f2db5072d600c11d8d6298e4e9ba53ffc6c1ab\"><code>13f2db5</code></a>\nchore: Release</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/3304fead40c107f92f63daccf25af7b4f34ba709\"><code>3304fea</code></a>\ndocs: Update changelog</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/7b2ad34cfd8742757ebd9f5b3e9211cbb66f7c2f\"><code>7b2ad34</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/clap-rs/clap/issues/6521\">#6521</a>\nfrom r-near/feat/derive-deferred-initialization</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/4380302f04d201aec21b67d2ca0f4d5cb5c01897\"><code>4380302</code></a>\nchore(deps): Update Rust crate trybuild to v1.0.120 (<a\nhref=\"https://redirect.github.com/clap-rs/clap/issues/6509\">#6509</a>)</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/a812461690d1ec08a8c14e5df7661588a150800a\"><code>a812461</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/clap-rs/clap/issues/6528\">#6528</a>\nfrom epage/template</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/710884f95cc2279c7ffaa623dcb8bd54cb3cea76\"><code>710884f</code></a>\nstyle: Make clippy happy</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/ce800a398b2e1325d1e66b44c68ab40639b3b568\"><code>ce800a3</code></a>\nchore: Update from _rust template</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/78d70f3c68b9f99dcdd1b28b846a8e824ea7d497\"><code>78d70f3</code></a>\nfeat(derive): Defer enum subcommand initialization</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/2b2d8815fe1e8616569ec6c19a0979410ac45578\"><code>2b2d881</code></a>\ntest(derive): Cover subcommand initialization</li>\n<li><a\nhref=\"https://github.com/clap-rs/clap/commit/7f870209bfa0f1cd73b2203ef96cb5ac305c4034\"><code>7f87020</code></a>\ntest(derive): Build before nested introspection</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/clap-rs/clap/compare/clap_complete-v4.6.7...clap_complete-v4.6.10\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `toml` from 1.1.8+spec-1.1.0 to 1.2.3+spec-1.1.0\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/23bd8f1290ba88362568a322c21725986a67d37e\"><code>23bd8f1</code></a>\nchore: Release</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/04da1d184d4d0027f978a42e0fde9c084aa04bf2\"><code>04da1d1</code></a>\ndocs: Update changelog</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/59f68fa17235a1f0458b5c7058f9f642575746a9\"><code>59f68fa</code></a>\nfix(parser): Apply the recursion limit to keys (<a\nhref=\"https://redirect.github.com/toml-rs/toml/issues/1266\">#1266</a>)</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/686780b0646aa7d03c14c8c319b6a5439c94f673\"><code>686780b</code></a>\nfix(parser): Apply the recursion limit to keys</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/9f0b1afa24e8b233b277e53a127b816d56e5a0ff\"><code>9f0b1af</code></a>\nrefactor(parser): Extract report_depth_error</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/25edb755ee5eef5a6bc247cac8ea083008c150a6\"><code>25edb75</code></a>\ntest(parser): Show recursion limits impact on keys</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/9270d2e74b9530b039977d292aecec77dc81e3c9\"><code>9270d2e</code></a>\nchore: Release</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/5d27901f021ba97ac69ebe94f12bfa8e65e89a87\"><code>5d27901</code></a>\ndocs: Update changelog</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/20b0c03bc1f3544ed42590b70e3192d4f746d890\"><code>20b0c03</code></a>\nfix(parser): Handle a stack overflow on invalid TOML files (<a\nhref=\"https://redirect.github.com/toml-rs/toml/issues/1265\">#1265</a>)</li>\n<li><a\nhref=\"https://github.com/toml-rs/toml/commit/d0f72c331ffba3d76845d94ec4ae614a063f7ded\"><code>d0f72c3</code></a>\nfix(parser): Emit errors for closing delimiters of unexpected\ncontainers</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/toml-rs/toml/compare/toml-v1.1.8...toml-v1.2.3\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `ureq` from 3.5.0 to 3.5.2\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/algesten/ureq/blob/main/CHANGELOG.md\">ureq's\nchangelog</a>.</em></p>\n<blockquote>\n<h1>3.5.2</h1>\n<ul>\n<li>Apply response body limits after all decoding <a\nhref=\"https://redirect.github.com/algesten/ureq/issues/1231\">#1231</a></li>\n<li>Accept response bodies exactly at the size limit <a\nhref=\"https://redirect.github.com/algesten/ureq/issues/1231\">#1231</a></li>\n<li>Try the next address on NetworkDown errors <a\nhref=\"https://redirect.github.com/algesten/ureq/issues/1230\">#1230</a></li>\n</ul>\n<h1>3.5.1</h1>\n<ul>\n<li>Bump ureq-proto to 0.7.1 (fixes to connection reuse and transfer\nencoding) <a\nhref=\"https://redirect.github.com/algesten/ureq/issues/1224\">#1224</a></li>\n<li>Send only cookie names and values in request Cookie headers <a\nhref=\"https://redirect.github.com/algesten/ureq/issues/1222\">#1222</a></li>\n<li>Preserve readable responses after macOS rejects timeout changes on\nclosed sockets <a\nhref=\"https://redirect.github.com/algesten/ureq/issues/1220\">#1220</a></li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/51bb001154f44cfab69653a74f7d45fbe1995b22\"><code>51bb001</code></a>\n3.5.2</li>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/ad60f95494593043040fd243f2c9c460a0894810\"><code>ad60f95</code></a>\nApply body limits after all decoding; accept bodies exactly at the\nlimit</li>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/56b987c57910a37588b2346303383a4dedec7c99\"><code>56b987c</code></a>\nTry the next address when connect fails with NetworkDown</li>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/33ca9d35e97b6a10e767fb0fa3139f01d315e89c\"><code>33ca9d3</code></a>\n3.5.1</li>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/d1b194c25138fcd895b448f7be0559b7f1a0d38c\"><code>d1b194c</code></a>\nBump ureq-proto to 0.7.1</li>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/81d1b40626a3e948e403c33de970f6791a3394f2\"><code>81d1b40</code></a>\nBump ureq-proto to 0.7.0</li>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/0cbee9a9e31883e59e5e9884e6849d99ec080097\"><code>0cbee9a</code></a>\ndocs: clarify body read limit defaults (<a\nhref=\"https://redirect.github.com/algesten/ureq/issues/1223\">#1223</a>)</li>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/f92baae7dfa39b9cd7b665a596087a55c0c4d1d7\"><code>f92baae</code></a>\nSend only cookie names and values in the Cookie header</li>\n<li><a\nhref=\"https://github.com/algesten/ureq/commit/f60896d6b6eb052997b328a283f11bec96aa0ffb\"><code>f60896d</code></a>\nPreserve readable responses after macOS timeout setter failures</li>\n<li>See full diff in <a\nhref=\"https://github.com/algesten/ureq/compare/3.5.0...3.5.2\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `flate2` from 1.1.10 to 1.1.11\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/rust-lang/flate2-rs/releases\">flate2's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v1.1.11</h2>\n<h3>Fixed</h3>\n<ul>\n<li>fixup! Complete sync flushes across output buffer boundaries (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/581\">#581</a>)</li>\n<li>Separate gzip header reads from compressed data</li>\n<li>Defer gzip input errors without losing read progress</li>\n<li>Preserve gzip header progress on input read errors (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/571\">#571</a>)</li>\n</ul>\n<h3>Other</h3>\n<ul>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/582\">#582</a>\nfrom rust-lang/fix-lacking-buffer-drain</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/574\">#574</a>\nfrom Sharadhi-v98/decompress-reset-window-bits</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/577\">#577</a>\nfrom rust-lang/fix-loop</li>\n<li>Setup trusted publishing for the flate2 crate</li>\n<li>Complete sync flushes across output buffer boundaries (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/581\">#581</a>)</li>\n<li>Fix &quot;can by extended&quot; typos in deflate and zlib write\ndocs</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/579\">#579</a>\nfrom NUAAwqy/docs/fix-double-space</li>\n<li>Fix double space in <code>read</code> module doc comment</li>\n<li>Add missing preposition in README description</li>\n<li>Cover decoder retries across the output buffer boundary</li>\n<li>Drain output before refilling the buffer</li>\n<li>Clarify partial-write buffering behavior</li>\n<li>Avoid shifting buffered output on partial writes</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/567\">#567</a>\nfrom ndossche/more-asserts</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/566\">#566</a>\nfrom HDauven/reject-incomplete-write-decoder-streams</li>\n<li>Fix encoder writes hanging after try_finish (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/576\">#576</a>)</li>\n<li>Avoid panicking when dropping unfinished compressors</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/565\">#565</a>\nfrom HDauven/zlib-rs-uninit-output</li>\n<li>still allow resetting incomplete write decoders</li>\n<li>Assert return result of reset calls</li>\n<li>Reject incomplete streams in write decoders</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/573\">#573</a>\nfrom NUAAwqy/taiyi/fix-gzip-read-error-header</li>\n<li>review</li>\n<li>Reject incomplete streams when finishing write-side decoders</li>\n<li>Preserve window size and gzip mode across Decompress::reset</li>\n<li>preserve runtime detection in backend examples (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/570\">#570</a>)</li>\n<li>Make miniz_oxide dictionary clearing explicit on reset</li>\n<li>Harden miniz_oxide decompressor reset</li>\n<li>Deduplicate zlib-rs flush conversions</li>\n<li>Use native zlib-rs uninitialized output</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/rust-lang/flate2-rs/blob/main/CHANGELOG.md\">flate2's\nchangelog</a>.</em></p>\n<blockquote>\n<h2><a\nhref=\"https://github.com/rust-lang/flate2-rs/compare/v1.1.10...v1.1.11\">1.1.11</a>\n- 2026-11-06</h2>\n<h3>Fixed</h3>\n<ul>\n<li>fixup! Complete sync flushes across output buffer boundaries (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/581\">#581</a>)</li>\n<li>Separate gzip header reads from compressed data</li>\n<li>Defer gzip input errors without losing read progress</li>\n<li>Preserve gzip header progress on input read errors (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/571\">#571</a>)</li>\n</ul>\n<h3>Other</h3>\n<ul>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/582\">#582</a>\nfrom rust-lang/fix-lacking-buffer-drain</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/574\">#574</a>\nfrom Sharadhi-v98/decompress-reset-window-bits</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/577\">#577</a>\nfrom rust-lang/fix-loop</li>\n<li>Setup trusted publishing for the flate2 crate</li>\n<li>Complete sync flushes across output buffer boundaries (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/581\">#581</a>)</li>\n<li>Fix &quot;can by extended&quot; typos in deflate and zlib write\ndocs</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/579\">#579</a>\nfrom NUAAwqy/docs/fix-double-space</li>\n<li>Fix double space in <code>read</code> module doc comment</li>\n<li>Add missing preposition in README description</li>\n<li>Cover decoder retries across the output buffer boundary</li>\n<li>Drain output before refilling the buffer</li>\n<li>Clarify partial-write buffering behavior</li>\n<li>Avoid shifting buffered output on partial writes</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/567\">#567</a>\nfrom ndossche/more-asserts</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/566\">#566</a>\nfrom HDauven/reject-incomplete-write-decoder-streams</li>\n<li>Fix encoder writes hanging after try_finish (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/576\">#576</a>)</li>\n<li>Avoid panicking when dropping unfinished compressors</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/565\">#565</a>\nfrom HDauven/zlib-rs-uninit-output</li>\n<li>still allow resetting incomplete write decoders</li>\n<li>Assert return result of reset calls</li>\n<li>Reject incomplete streams in write decoders</li>\n<li>Merge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/573\">#573</a>\nfrom NUAAwqy/taiyi/fix-gzip-read-error-header</li>\n<li>review</li>\n<li>Reject incomplete streams when finishing write-side decoders</li>\n<li>Preserve window size and gzip mode across Decompress::reset</li>\n<li>preserve runtime detection in backend examples (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/pull/570\">#570</a>)</li>\n<li>Make miniz_oxide dictionary clearing explicit on reset</li>\n<li>Harden miniz_oxide decompressor reset</li>\n<li>Deduplicate zlib-rs flush conversions</li>\n<li>Use native zlib-rs uninitialized output</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/cd06529164c5447958f309e649ffe6c9d6329865\"><code>cd06529</code></a>\nchore: release v1.1.11</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/6ff40985e5623187abd999105e3a3283cc9660d9\"><code>6ff4098</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/582\">#582</a>\nfrom rust-lang/fix-lacking-buffer-drain</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/5f689134a7dbd42833d4dc16d9e242aa5caf94e9\"><code>5f68913</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/574\">#574</a>\nfrom Sharadhi-v98/decompress-reset-window-bits</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/5582d951c1f50ceca448ec540b62043fe4220d86\"><code>5582d95</code></a>\nfixup! Complete sync flushes across output buffer boundaries (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/581\">#581</a>)</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/d05c7c4af2879369e4cdc72827ee71216f868eb7\"><code>d05c7c4</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/577\">#577</a>\nfrom rust-lang/fix-loop</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/5c7ee7a17b025a1fb4b94d4a929b71ab8f29a199\"><code>5c7ee7a</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/583\">#583</a>\nfrom Kobzol/trusted-publishing</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/cc527c6b69c323e3073e2663307d5b810107c741\"><code>cc527c6</code></a>\nSetup trusted publishing for the flate2 crate</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/54f49cd9f4c36774f68cc6ab95edf62a3b6c506e\"><code>54f49cd</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/580\">#580</a>\nfrom NUAAwqy/fix/can-by-extended-typo</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/491df15a631ae05859245175943d518d3b03c126\"><code>491df15</code></a>\nComplete sync flushes across output buffer boundaries (<a\nhref=\"https://redirect.github.com/rust-lang/flate2-rs/issues/581\">#581</a>)</li>\n<li><a\nhref=\"https://github.com/rust-lang/flate2-rs/commit/a7a1161296ef71297abd51bc14941826db750e05\"><code>a7a1161</code></a>\nFix &quot;can by extended&quot; typos in deflate and zlib write\ndocs</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/rust-lang/flate2-rs/compare/1.1.10...v1.1.11\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `anyhow` from 1.0.104 to 1.0.105\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/dtolnay/anyhow/releases\">anyhow's\nreleases</a>.</em></p>\n<blockquote>\n<h2>1.0.105</h2>\n<ul>\n<li>Refer to Err by absolute path in ensure! (<a\nhref=\"https://redirect.github.com/dtolnay/anyhow/issues/467\">#467</a>,\nthanks <a\nhref=\"https://github.com/patrick-immometrica\"><code>@​patrick-immometrica</code></a>)</li>\n<li>Make reallocated boxed errors downcastable (<a\nhref=\"https://redirect.github.com/dtolnay/anyhow/issues/468\">#468</a>,\nthanks <a\nhref=\"https://github.com/patrick-immometrica\"><code>@​patrick-immometrica</code></a>)</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/c89c9b82b155f701a20eb4a9d3609ad09df5a62f\"><code>c89c9b8</code></a>\nRelease 1.0.105</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/48504309abf93bc8b7357bd07d630f6f6f56c9f2\"><code>4850430</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/dtolnay/anyhow/issues/467\">#467</a>\nfrom patrick-immometrica/ensure-err-path</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/3503a2c85e6370a66e96ee47d2c471c2c447adb3\"><code>3503a2c</code></a>\nTouch up PR 468</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/90d3b9c7aa16d7550136b0cca763c70cd76fd19d\"><code>90d3b9c</code></a>\nFormat PR 468 with rustfmt</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/1c8e613b215c626ef584b326984e1e525b824af7\"><code>1c8e613</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/dtolnay/anyhow/issues/468\">#468</a>\nfrom patrick-immometrica/boxed-reallocate</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/dd0c0a655a214add8fc986df34ea3823468fa4fb\"><code>dd0c0a6</code></a>\nPull in trybuild parallel frontend fix</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/b55388bd747e72a2886af4d7966c3f5532339bfe\"><code>b55388b</code></a>\nMake reallocated boxed errors downcastable</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/7a8cc5264864eda8081fb79109e96be48996df0a\"><code>7a8cc52</code></a>\nRefer to Err by absolute path in ensure!</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/87c8571326d60b90391d0555c9675b5ac6f044b1\"><code>87c8571</code></a>\nUpdate ui test suite to nightly-2026-11-03</li>\n<li><a\nhref=\"https://github.com/dtolnay/anyhow/commit/bb1b0f9af0f645d5fdf1ac63a1fcbf3975ee452c\"><code>bb1b0f9</code></a>\nUpdate ui test suite to nightly-2026-10-25</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/dtolnay/anyhow/compare/1.0.104...1.0.105\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `bytes` from 1.12.1 to 1.12.2\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/tokio-rs/bytes/releases\">bytes's\nreleases</a>.</em></p>\n<blockquote>\n<h2>Bytes v1.12.2</h2>\n<h1>1.12.2 (November 17th, 2026)</h1>\n<h3>Fixed</h3>\n<ul>\n<li>Fix sign extension in <code>try_get_int</code> and\n<code>try_get_int_le</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/839\">#839</a>)</li>\n<li>Release shared reference when truncating <code>Bytes</code> to zero\nlength (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/842\">#842</a>)</li>\n<li>Preserve buffer order in <code>Chain::chunks_vectored</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/872\">#872</a>)</li>\n</ul>\n<h3>Changed</h3>\n<ul>\n<li>Inline <code>BytesMut::put_slice</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/860\">#860</a>)</li>\n<li>Optimize <code>BytesMut::put</code> cold reuse path (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/866\">#866</a>)</li>\n<li>Only reserve in <code>BytesMut::put</code> if the source isn't\ncontiguous (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/867\">#867</a>)</li>\n<li>Specialize <code>BytesMut::extend&lt;u8&gt;</code> when it is\n<code>Vec</code>-backed (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/829\">#829</a>)</li>\n<li>Inline <code>BytesMut</code>'s specialized <code>BufMut</code>\nmethods and add <code>put_u8</code> fast paths (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/850\">#850</a>)</li>\n<li>Improve performance of <code>Writer::write_all</code> and\n<code>BytesMut::put_bytes</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/871\">#871</a>)</li>\n<li>Assert <code>nbytes &lt;= 8</code> in <code>sign_extend</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/862\">#862</a>)</li>\n<li>Simplify shared alignment assertions (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/841\">#841</a>)</li>\n<li>Raise minimum <code>serde</code> version to 1.0.70 (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/863\">#863</a>)</li>\n</ul>\n<h3>Documented</h3>\n<ul>\n<li>Correct the Panics section of <code>Bytes::slice_ref</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/873\">#873</a>)</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/tokio-rs/bytes/blob/master/CHANGELOG.md\">bytes's\nchangelog</a>.</em></p>\n<blockquote>\n<h1>1.12.2 (November 17th, 2026)</h1>\n<h3>Fixed</h3>\n<ul>\n<li>Fix sign extension in <code>try_get_int</code> and\n<code>try_get_int_le</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/839\">#839</a>)</li>\n<li>Release shared reference when truncating <code>Bytes</code> to zero\nlength (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/842\">#842</a>)</li>\n<li>Preserve buffer order in <code>Chain::chunks_vectored</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/872\">#872</a>)</li>\n</ul>\n<h3>Changed</h3>\n<ul>\n<li>Inline <code>BytesMut::put_slice</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/860\">#860</a>)</li>\n<li>Optimize <code>BytesMut::put</code> cold reuse path (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/866\">#866</a>)</li>\n<li>Only reserve in <code>BytesMut::put</code> if the source isn't\ncontiguous (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/867\">#867</a>)</li>\n<li>Specialize <code>BytesMut::extend&lt;u8&gt;</code> when it is\n<code>Vec</code>-backed (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/829\">#829</a>)</li>\n<li>Inline <code>BytesMut</code>'s specialized <code>BufMut</code>\nmethods and add <code>put_u8</code> fast paths (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/850\">#850</a>)</li>\n<li>Improve performance of <code>Writer::write_all</code> and\n<code>BytesMut::put_bytes</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/871\">#871</a>)</li>\n<li>Assert <code>nbytes &lt;= 8</code> in <code>sign_extend</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/862\">#862</a>)</li>\n<li>Simplify shared alignment assertions (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/841\">#841</a>)</li>\n<li>Raise minimum <code>serde</code> version to 1.0.70 (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/863\">#863</a>)</li>\n</ul>\n<h3>Documented</h3>\n<ul>\n<li>Correct the Panics section of <code>Bytes::slice_ref</code> (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/873\">#873</a>)</li>\n</ul>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/67edc2b999d669eb4f471aff576e213dbcb58871\"><code>67edc2b</code></a>\nRelease bytes v1.12.2 (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/875\">#875</a>)</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/4ddf0fc968f9a4f5a7a74ae2e3cf21491e8c13a7\"><code>4ddf0fc</code></a>\nImprove perfromance in some hotspots (updated) (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/871\">#871</a>)</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/847ea1b51a48da779fd4ce3d79583764243e5fc4\"><code>847ea1b</code></a>\nPreserve buffer order in Chain::chunks_vectored (updated) (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/872\">#872</a>)</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/ba7d140b4b1b5cd8122951de180070901d1ee2aa\"><code>ba7d140</code></a>\ndocs: correct the Panics section on Bytes::slice_ref (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/873\">#873</a>)</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/f2cf483f13c9956a0f24ce2b7527f2318b0c8a2c\"><code>f2cf483</code></a>\nAssert nbytes &lt;= 8 in sign_extend (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/832\">#832</a>)\n(<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/862\">#862</a>)</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/b3562366c9598bfc1e5cf9ea6655acfcdd890ff7\"><code>b356236</code></a>\nInline <code>BytesMut</code>'s specialized <code>BufMut</code> methods\nand add <code>put_u8</code> fast paths ...</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/07f09985e9ebdda4a57b2cd5ce2281d4e503dcae\"><code>07f0998</code></a>\ntest: cover excluded start bound in Bytes::slice (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/864\">#864</a>)</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/e0cdab7e085592d238730bcab01c943043d71600\"><code>e0cdab7</code></a>\nSpecialize <code>BytesMut::extend\\&lt;u8&gt;</code> when its Vec-backed\n(<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/829\">#829</a>)</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/78a325347d7e8377d60313f3b09a55715543fbb0\"><code>78a3253</code></a>\nOnly call reserve if the src isn't contiguous (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/867\">#867</a>)</li>\n<li><a\nhref=\"https://github.com/tokio-rs/bytes/commit/67791d982d9e271fb60d8dd27a18609a712ff8a0\"><code>67791d9</code></a>\nci: update nightly to nightly-2026-11-08 (<a\nhref=\"https://redirect.github.com/tokio-rs/bytes/issues/869\">#869</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/tokio-rs/bytes/compare/v1.12.1...v1.12.2\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T15:51:10-07:00",
          "tree_id": "fef5828e0745aed590cfe1068c4108b828b4f626",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/e64e062e290e2fe915262a859c651f4f782560d7"
        },
        "date": 1796253454140,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 716.192,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 716.355,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 728.662,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 726.86,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 67.58,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 53.508,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 65.843,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 82.827,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.211,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.659,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.385,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.31,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.783,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.664,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.638,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.911,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.197,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.278,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.707,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.705,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.194,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 21.35,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 30.318,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 43.335,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 106.9,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 20,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79f541c757becb43d29ff2eb28b69ac2b2ec20e2",
          "message": "Merge pull request #352 from hyperlight-dev/fix/main-cargo-lock\n\nfix(deps): repair Cargo.lock after the #301/#302 merge",
          "timestamp": "2026-12-02T23:32:33-07:00",
          "tree_id": "66e53291a22926055fd9aefaf2672494fa1baddd",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/79f541c757becb43d29ff2eb28b69ac2b2ec20e2"
        },
        "date": 1796279847747,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 984.795,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 976.74,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 978.332,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 987.136,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.163,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 75.75,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 90.274,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 112.919,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.427,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.25,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.537,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.801,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.14,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.869,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.436,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.24,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.05,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.531,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.26,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.65,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.358,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.445,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 47.175,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.489,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jorge.prendes@gmail.com",
            "name": "Jorge Prendes",
            "username": "jprendes"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e074658ab751b4bbc3f2fa04ecd3441dbebe888",
          "message": "Merge pull request #296 from hyperlight-dev/dependabot/rust_toolchain/rust-toolchain-1.100.1\n\nbuild(deps): bump rust-toolchain from 1.99.1 to 1.100.1",
          "timestamp": "2026-12-03T15:12:07Z",
          "tree_id": "5237813e4dd898bcb2f1248581755e615a880816",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/2e074658ab751b4bbc3f2fa04ecd3441dbebe888"
        },
        "date": 1796312412243,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 775.312,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 767.258,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 753.526,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 766.501,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 70.116,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 56.445,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 68.558,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 92.484,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 23.378,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.274,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 19.954,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 35.774,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.831,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 10.014,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.853,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 11.362,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.54,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.401,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.234,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.856,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 33.672,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 24.912,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 32.042,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 51.239,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 18,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "2b69ed97ae2f610a9d6023df5aee339e98da15fe",
          "message": "benchmarks: raise the macos-arm64 agent cold-snap ceilings for now\n\nLoading a snapshot from disk on macOS costs about 0.08 ms per MiB since\nthe move to upstream Hyperlight main (hyperlight-dev/hyperlight#2039):\nabout 83 ms for the agent's 874 MiB against ceilings of 15 and 18 ms,\nwhich has failed the nightly bench every night since (#306).  9fc412b3\nraised the python ceilings and left these to stay red; macOS is a\ndeveloper's host, the fix is upstream's, and a job red every night hides\nthe next failure.  250 ms is three times what the runner measures.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>\n\n#353 tracks putting them back.",
          "timestamp": "2026-12-03T22:34:15Z",
          "tree_id": "63d786544a62c11c1e5d9d039bdc9b36aa9cc548",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/2b69ed97ae2f610a9d6023df5aee339e98da15fe"
        },
        "date": 1796338339000,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 695.205,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 697.84,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 707.354,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 692.054,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 66.876,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 53.933,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 66.4,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 83.43,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.363,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.266,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 20.466,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 29.488,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 8.42,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 8.307,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 9.541,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.29,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.047,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.299,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.005,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.227,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 28.829,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 20.736,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 30.831,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 39.525,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "19a6d5c4bea4f155b75501a74296bec6f61fa87c",
          "message": "kernel: keep the arm64 clock running across a snapshot\n\nA guest asleep when the host took a snapshot slept its whole sleep again\non arm64: the first entry after `snapshot()` is the after-restore one,\nwhich re-anchored the monotonic clock on its last reading, from before the\nguest halted.  timer_snapshots_restore_between_async_steps fails on it on\nmacOS and Windows arm64 (#354), where it had not run before.\n\nThe kernel now puts the clock back on any entry but `resume`.  Both\nkernels and the native fixture are rebuilt: the x86 ones differ by the\nline numbers in dispatch.c alone.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-12-03T22:57:58Z",
          "tree_id": "de759787f740e66bb728bf41854b2d209d18ed0d",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/19a6d5c4bea4f155b75501a74296bec6f61fa87c"
        },
        "date": 1796341046899,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 984.336,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 974.88,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 983.52,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 978.322,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 91.831,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.654,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 91.359,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 112.565,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 28.915,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.575,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.364,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.3,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.967,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.909,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.312,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.034,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.083,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.52,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.247,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.641,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.744,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.666,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 45.288,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.269,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "f88eb8f896e2da6714a12fd9ccd28bccefa78a11",
          "message": "integrations: give the real guest's first start three times the default limit\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-12-04T05:09:24Z",
          "tree_id": "8fd5ee010bd8cacf9685f123792f7d42430fe209",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/f88eb8f896e2da6714a12fd9ccd28bccefa78a11"
        },
        "date": 1796365092204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 968.242,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 971.17,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 969.95,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 975.104,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 90.447,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.552,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 89.322,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 116.775,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 28.646,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.555,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.763,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.442,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.923,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.874,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.149,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.994,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.01,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.525,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.663,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.832,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.735,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.499,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.337,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 63.114,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": false,
          "id": "b0e6437ef8bbf97d4c63bee95ba3f768ab504bf7",
          "message": "examples: pin opentelemetry-api below 1.46 for agent-framework\n\nopentelemetry-api 1.46.0 (2026-12-04) changed get_logger(), and\nagent-framework-core 1.26.0, which allows any 1.x, fails at import with\nit: the agent-fw-local demo dies before the agent says anything. Both\nagent-framework images install it unpinned, so pin it until\nagent-framework-core is fixed.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-12-04T18:04:52Z",
          "tree_id": "63a96d2160ae6121ab40688375cf14fa31e7822c",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/b0e6437ef8bbf97d4c63bee95ba3f768ab504bf7"
        },
        "date": 1796410900016,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 734.519,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 735.038,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 756.018,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 772.659,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 67.107,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 56.258,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 69.713,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 85.175,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 22.018,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.294,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 20.683,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.686,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.05,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.941,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.188,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.098,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.296,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.44,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.442,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.893,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 32.127,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 24.063,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 33.728,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 43.994,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "enilsen16@live.com",
            "name": "Erik Nilsen",
            "username": "enilsen16"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "fe6b0ab2d617738165eaa820068e17cfa6c82ed7",
          "message": "console: echo the guest's bytes as they are\n\nThe write host functions decoded the guest's bytes as UTF-8 before\nechoing them to the host's stdout and stderr, so every byte that is not\nUTF-8 came out as U+FFFD, and binary output (`gzip -c`, `tar c`, an\nimage) could not get through `hluk run` (#293).\n\nThe echo now writes the bytes as the guest wrote them, before they are\ndecoded. A chunk that is UTF-8 on its own still goes through\n`print!`/`eprint!`, so a test harness keeps capturing it; only a chunk\nthat is not is written to the handle directly. The same bytes reach the\nfd either way.\n\nA Windows console takes only UTF-8: Rust's stdout and stderr refuse\nother bytes there. Where a stream is a Windows console, its echo is the\ndecoded text, with U+FFFD for bytes that are not UTF-8 and for a\ncharacter left cut short at the end. Pipes and files on Windows, and\nevery stream elsewhere, get the guest's bytes.\n\nDecoding is kept for the captured output, so `take_output`,\n`drain_output` and `take_stderr` still return text, and the library API\ndoes not change. A failed write still panics, as `print!` does, so\n`hluk run | head -1` still ends when its reader does. The echo, decode\nand capture of a write live together in `Console::write`.\n\nSigned-off-by: Erik Nilsen <enilsen16@live.com>",
          "timestamp": "2026-12-04T18:38:44Z",
          "tree_id": "c48b0904c709f5d564916e8c93afba9b0f6b8607",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/fe6b0ab2d617738165eaa820068e17cfa6c82ed7"
        },
        "date": 1796411671869,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 982.483,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 979.025,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 983.706,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1004.769,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 92.509,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 75.42,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 93.029,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 116.152,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.221,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 21.124,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.62,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 42.208,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.285,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.247,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.431,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.375,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.108,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.543,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.413,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.978,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.952,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 34.482,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 44.058,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 64.311,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d63da96d2dc0a3ad131661c6e464e8057ef74920",
          "message": "Merge pull request #367 from NopeCharon/fix/batched-accept-test-race\n\ntest(net): wait for the listener before the batched accept",
          "timestamp": "2026-12-08T17:10:11-07:00",
          "tree_id": "c6d5e973d81a95824fae0f9c81b35108befe7eb7",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/d63da96d2dc0a3ad131661c6e464e8057ef74920"
        },
        "date": 1796775307387,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1036.691,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1046.486,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1053.553,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1052.926,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 96.272,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 79.564,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 101.14,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 121.656,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 30.995,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 22.128,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 32.026,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 43.538,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.431,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 13.537,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.862,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.519,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.099,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.568,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.673,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.037,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 48.375,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 38.377,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 49.612,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 67.241,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b57a9bbcdc5f565158be922d18d6350abf98cf1e",
          "message": "Merge pull request #365 from NopeCharon/feat/snapshot-save-env\n\nhluk snapshot save: take --env, the environment the guest boots with",
          "timestamp": "2026-12-08T17:21:44-07:00",
          "tree_id": "03b99160657fbb97924f3443ccd32649a42a89d1",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/b57a9bbcdc5f565158be922d18d6350abf98cf1e"
        },
        "date": 1796775992017,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1175.917,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1177.389,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1191.284,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1198.392,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 116.129,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 92.835,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 115.597,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 140.669,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 36.254,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 26.039,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 33.603,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 50.125,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.777,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.492,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.344,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.759,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.824,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.538,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 3.161,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.426,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 43.4,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 35.582,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 45.749,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 60.594,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e28e3fda94c0e3dcdbf4afad13c42a6329e39c01",
          "message": "Merge pull request #363 from NopeCharon/fix/prune-upgraded-runtime-snapshots\n\ncli: prune another build's snapshots of a runtime image at any tag",
          "timestamp": "2026-12-08T17:34:09-07:00",
          "tree_id": "8e0a57c00b0edcb780a7104426ae0493ede5712f",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/e28e3fda94c0e3dcdbf4afad13c42a6329e39c01"
        },
        "date": 1796776695396,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 744.914,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 742.221,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 749.299,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 755.815,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 68.683,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.953,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 67.446,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 84.222,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 22.037,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.274,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 20.633,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.994,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.147,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.966,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.183,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.241,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.322,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.386,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.25,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.114,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 32.471,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 24.787,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 31.107,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 43.899,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 20,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "742e710532a46a0b69e150d5b97e201d570d89c4",
          "message": "Merge pull request #370 from hyperlight-dev/fix/hostfs-immediate-mounts\n\nFix async host-call regressions and deliver signals as Linux does",
          "timestamp": "2026-12-09T14:49:15-07:00",
          "tree_id": "911f20ceedb41731af6a264206dd3f1d8fe19603",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/742e710532a46a0b69e150d5b97e201d570d89c4"
        },
        "date": 1796853204298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 736.804,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 737.626,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 744.389,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 744.998,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 66.707,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.217,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 65.949,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 83.162,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.729,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 15.191,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 19.517,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.749,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 10.088,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 10.02,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 11.075,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 10.167,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.182,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.26,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.019,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.798,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 30.786,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 22.189,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 30.279,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.176,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "committer": {
            "email": "danilochiarlone@gmail.com",
            "name": "danbugs",
            "username": "danbugs"
          },
          "distinct": true,
          "id": "17c4ef7d64bb7696183afb3921a1ca38e07c9de9",
          "message": "Release v0.22.0\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-12-09T21:54:50Z",
          "tree_id": "66c12a3384e589c979ab777802f1f367b83b7b91",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/17c4ef7d64bb7696183afb3921a1ca38e07c9de9"
        },
        "date": 1796853527057,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 725.335,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 729.107,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 727.472,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 736.614,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 66.058,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 54.185,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 65.172,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 84.636,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 21.229,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.855,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 19.046,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 31.362,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 9.717,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 9.676,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 10.75,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 9.843,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.216,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.293,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.772,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.775,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 31.821,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 22.008,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 28.77,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 44.623,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a24e894cf51ee765ec87443ce8e3a06cc4d5e7d",
          "message": "Merge pull request #371 from hyperlight-dev/chore/hyperlight-0.20\n\nBuild on hyperlight 0.20 from crates.io",
          "timestamp": "2026-12-09T18:16:09-07:00",
          "tree_id": "56b75dc117b27919a9dc4e24cdefce5d8655e2e1",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/0a24e894cf51ee765ec87443ce8e3a06cc4d5e7d"
        },
        "date": 1796865775620,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1223.919,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1224.156,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1232.378,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1241.856,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 119.531,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 96.09,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 117.117,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 146.286,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 38.173,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 27.041,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 34.14,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 52.51,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 12.993,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.936,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.83,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.236,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.79,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.379,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.416,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.079,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 45.439,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 36.177,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.57,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.993,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84477315159eee670e576ed40a028ea9bf7b9253",
          "message": "Merge pull request #373 from hyperlight-dev/feat/step-until\n\nAdd AppSandbox::step_until, a step whose wait ends at a deadline",
          "timestamp": "2026-12-14T11:47:54-07:00",
          "tree_id": "bd37bf3ab0a6ffeb6e6a9c3e7e78536385b370e2",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/84477315159eee670e576ed40a028ea9bf7b9253"
        },
        "date": 1797274577858,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1166.387,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1156.155,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1182.534,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1186.121,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 120.012,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 94.654,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 115.45,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 144.383,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 39.236,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 26.544,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 33.783,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 49.032,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.081,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.079,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.097,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 12.44,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.529,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.339,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.329,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.251,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 80.482,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 32.381,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 43.105,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 60.807,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74445a02757229a72015323c555b34f5447253af",
          "message": "Merge pull request #374 from hyperlight-dev/feat/per-restore-netpolicy\n\nFresh network policy per restore (#368)",
          "timestamp": "2026-12-14T16:45:48-07:00",
          "tree_id": "7fad9ee4f9928a9cb19db2dc17c02be096adb42e",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/74445a02757229a72015323c555b34f5447253af"
        },
        "date": 1797292152853,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 711.543,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 684.985,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 682.267,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 684.825,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 71.265,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 52.64,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 65.248,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 79.364,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 22.358,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 14.149,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 18.501,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 29.285,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 8.43,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 7.87,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 9.076,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 8.201,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.615,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.193,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.496,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.077,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 30.911,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 21.712,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 25.965,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 38.921,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "822966a02c7e219f65ead28a472a80943d415b77",
          "message": "Merge pull request #375 from hyperlight-dev/fix/netpolicy-review\n\nNetwork policy: close three gaps from #374's review",
          "timestamp": "2026-12-15T13:05:09-07:00",
          "tree_id": "f6bc3281f2a2b37f16a2248caed8d7783ed372f8",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/822966a02c7e219f65ead28a472a80943d415b77"
        },
        "date": 1797365369371,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 1038.369,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 1055.422,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 1060.007,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 1055.433,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 98.044,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 86.131,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 96.151,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 118.886,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 30.64,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 22.365,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 27.767,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 44.209,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.477,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 14.209,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 15.057,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.664,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.977,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.498,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.592,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.113,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 47.331,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 40.567,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 46.912,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 65.827,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "danilochiarlone@gmail.com",
            "name": "Dan Chiarlone",
            "username": "danbugs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e07e9a480001c86b745228770cecf8812777924",
          "message": "Merge pull request #378 from hyperlight-dev/fix/dns-reply-test\n\ntests: read a DNS reply by its records, not from its end",
          "timestamp": "2026-12-18T14:56:29-07:00",
          "tree_id": "b6138b5cf306cd93f4a11c07c2b42db227e0d9b7",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/3e07e9a480001c86b745228770cecf8812777924"
        },
        "date": 1797631277339,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 980.35,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 979.312,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 990.591,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 985.673,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 90.061,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 73.921,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 90.085,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 112.559,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 29.504,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 20.864,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 26.282,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 41.984,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 13.008,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 12.918,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 14.379,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 13.009,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.957,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.375,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 2.536,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.573,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 46.6,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 34.667,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 42.489,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 62.792,
            "unit": "ms"
          },
          {
            "name": "snapshot-size/compute",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/hello",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/mount",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "snapshot-size/stdlib",
            "value": 107.1,
            "unit": "MiB"
          },
          {
            "name": "rss/compute",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 21,
            "unit": "MB"
          }
        ]
      }
    ]
  }
}