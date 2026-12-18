window.BENCHMARK_DATA = {
  "lastUpdate": 1797631137716,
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
        "date": 1789239706522,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 562.867,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 556.255,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 565.546,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 15.001,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.106,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.092,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.691,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.572,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.014,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.591,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.569,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.625,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.348,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.104,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.413,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.583,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.416,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 31.681,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
        "date": 1789242347603,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 649.866,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 644.845,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 658.283,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 18.356,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 10.187,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 35.171,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.78,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 3.805,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.87,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.752,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.729,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.819,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.571,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.139,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.978,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.617,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.928,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 27.27,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
        "date": 1789244247541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 624.295,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 619.039,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 633.844,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.516,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.869,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 33.831,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.686,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 3.732,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.052,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.65,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.593,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.713,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.569,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.118,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.351,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.748,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.85,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 27.293,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
        "date": 1789244731322,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 615.114,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 613.925,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 628.305,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.145,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.986,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 33.711,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.191,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 3.691,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.131,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.596,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.59,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.686,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.531,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.128,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.189,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 14.07,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.607,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 27.501,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
        "date": 1789247070392,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 626.29,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 638.313,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 657.173,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 18.244,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 10.458,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 35.766,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.66,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 3.979,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 18.88,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.61,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.603,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.638,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.518,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.178,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.128,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.926,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.906,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 27.534,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
        "date": 1789247587650,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 614.76,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 613.715,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 625.625,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.537,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.732,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 33.962,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.121,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 3.511,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.115,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.595,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.569,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.709,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.537,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.13,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.243,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 14.009,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 5.971,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 27.273,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
        "date": 1789945368463,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 496.779,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 490.794,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 498.65,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.521,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.763,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.294,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.66,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.33,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.051,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 2.125,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 2.145,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 2.136,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.626,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.15,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.503,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 6.535,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.753,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 17.648,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
          "id": "f54d18ca2245c5c776660a0b0b44196b67d0f437",
          "message": "Merge pull request #115 from hyperlight-dev/ci-bench-hardening\n\nci, bench: report a hung benchmark as itself, and show how far it got",
          "timestamp": "2026-09-22T10:58:32-07:00",
          "tree_id": "7698416ca212eb8142169d86ac58bfe176aa601f",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/f54d18ca2245c5c776660a0b0b44196b67d0f437"
        },
        "date": 1790100023706,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 614.143,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 611.81,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 621.079,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.552,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.851,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.785,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.134,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.474,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.917,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 2.527,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 2.325,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 2.685,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.617,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.254,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.259,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.254,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.439,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.641,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
          "id": "fb62e312716e874ca205079533bb0caad699cf33",
          "message": "Merge pull request #116 from hyperlight-dev/v0.14.1-urunc-fixes\n\nFixes and additions from the urunc port: AF_UNSPEC disconnect, --port all, --resolv-conf",
          "timestamp": "2026-09-22T16:00:42-07:00",
          "tree_id": "f5acc639381de1da38f8591283ce7421427365e3",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/fb62e312716e874ca205079533bb0caad699cf33"
        },
        "date": 1790118147591,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 640.446,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 637.043,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 650.076,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 18.737,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 10.207,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 34.754,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.689,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.504,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.109,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 2.927,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 2.564,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 2.955,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.724,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.201,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.988,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.299,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.512,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.993,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
        "date": 1790121472087,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 487.419,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 488.172,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 495.587,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 14.735,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.878,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 26.628,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.649,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.308,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 13.7,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 2.191,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 2.097,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 2.642,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.639,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.171,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.079,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 6.214,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.715,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 17.117,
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
            "value": 19,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 17,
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
          "id": "2b4790d1626e2645dd1f00469311424be8cb2f94",
          "message": "Merge pull request #117 from hyperlight-dev/hostfs-mounts-on-resume\n\nv0.14.1: Restore a snapshot with any mounts",
          "timestamp": "2026-09-22T21:30:13-07:00",
          "tree_id": "9e7c5f5de22880c141cdcdd15811ec44d0aee070",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/2b4790d1626e2645dd1f00469311424be8cb2f94"
        },
        "date": 1790137924320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 608.867,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 607.137,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 608.901,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 621.141,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.877,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 10.134,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 15.012,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.709,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.173,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.526,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.153,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.933,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 2.582,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 2.544,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 3.294,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 2.818,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.667,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.243,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.791,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.198,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.417,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.358,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.856,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.879,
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
        "date": 1790236032850,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 610.326,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 607.645,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 609.032,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 618.281,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.409,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 10.353,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 14.433,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.689,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.178,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.523,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.124,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.904,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 2.745,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 2.557,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.933,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 2.877,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.556,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.273,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.776,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.125,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.199,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.379,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.67,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.515,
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
        "date": 1790366915540,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 616.135,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 614.259,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 614.936,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 629.252,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 18.093,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 10.43,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 15.194,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 33.355,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.108,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.532,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.195,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.975,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 2.868,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 2.68,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 3.19,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 3.074,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.588,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.253,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.772,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.332,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.356,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.491,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.96,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.501,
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
        "date": 1790459242915,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 349.319,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 346.591,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 348.195,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 358.281,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 12.701,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 6.887,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 9.968,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.428,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.994,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.291,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.567,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 13.253,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.799,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.764,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.104,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.83,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.018,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.101,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.508,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.566,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.847,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.84,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.597,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 17.723,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1790664376592,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 350.575,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 345.765,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 345.037,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 355.359,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 12.81,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 6.501,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 10.065,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.37,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.011,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.333,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.48,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 13.32,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.781,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.75,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.051,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.838,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.998,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.124,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.535,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.525,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.777,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.944,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.61,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 18.078,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1790953939352,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 347.957,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 346.32,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 346.902,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 356.24,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 12.868,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 6.879,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 10.298,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.268,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.067,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.296,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.5,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 13.241,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.78,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.756,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.049,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.839,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.091,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.123,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.48,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.558,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.844,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.901,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.602,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 18.073,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1790955461056,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 333.457,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 322.219,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 329.612,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 333.871,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.319,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.307,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.382,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.001,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.794,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.318,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.644,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.065,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.795,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.764,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.122,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.864,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.645,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.084,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.462,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.966,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.317,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.863,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.677,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 16.386,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1790961496306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 358.169,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 356.771,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 358.015,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 368.798,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 11.795,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 6.262,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 9.177,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.597,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.796,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.362,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.562,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 13.206,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.791,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.751,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.078,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.872,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.002,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.114,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.487,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.947,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.247,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.734,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.479,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 20.223,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1790983777428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 432.698,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 431.06,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 430.79,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 443.121,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 15.447,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.121,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 12.384,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.035,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.1,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.642,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.085,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.168,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.929,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.907,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.257,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.027,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.602,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.172,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.696,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.25,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.281,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.464,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.877,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.75,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1790984603000,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 445.432,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 443.205,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 442.695,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 454.055,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.053,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.657,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 12.746,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.334,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.583,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.646,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.129,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.169,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.012,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.997,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.355,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.05,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.702,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.133,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.667,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.109,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.042,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.366,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.614,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.188,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792006385354,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 353.366,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 349.14,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 348.987,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 362.969,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 12.917,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 6.887,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 10.628,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.792,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.115,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.332,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.539,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 13.427,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.807,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.764,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.095,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.871,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.088,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.13,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.494,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.569,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.9,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.864,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.806,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 18.2,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792012458774,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 447.772,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 447.613,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 445.345,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 462.855,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.209,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.647,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.08,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.175,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.46,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.627,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.273,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.319,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.094,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.961,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.39,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.118,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.677,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.167,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.749,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.372,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.417,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.381,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.962,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.801,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792013967253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 437.141,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 438.322,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 440.876,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 448.469,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 15.85,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.983,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.519,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.04,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.274,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.648,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.157,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.925,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.999,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.942,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.298,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.014,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.637,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.17,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.704,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.166,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.527,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.515,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.879,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.606,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792083797242,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 442.956,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 444.668,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 441.831,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 453.302,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.422,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.564,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 12.961,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.33,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.577,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.702,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.183,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.094,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.063,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.001,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.376,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.058,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.599,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.103,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.659,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.99,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.164,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.361,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.694,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.867,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792085274955,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 440.727,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 442.021,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 441.337,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 455.661,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.5,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.475,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.65,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.335,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.325,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.631,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.348,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.035,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.116,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.015,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.49,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.136,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.614,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.187,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.703,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.181,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.568,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.643,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.241,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.847,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792087090273,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 316.157,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 312.622,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 317.299,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 334.099,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.144,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.525,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.664,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.748,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.712,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.373,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.627,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.05,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.853,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.832,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.204,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.98,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.586,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.071,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.416,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.096,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 6.794,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.162,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.702,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 17.361,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
          "id": "731b525bd222d982bcd1493505df2ec31454e188",
          "message": "Merge pull request #148 from hyperlight-dev/dependabot/github_actions/actions-7c9a00d418\n\nbuild(deps): bump the actions group across 1 directory with 3 updates",
          "timestamp": "2026-10-15T11:20:20-07:00",
          "tree_id": "f1833ee302c2466c2e3c932c0d76937b9173dac6",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/731b525bd222d982bcd1493505df2ec31454e188"
        },
        "date": 1792089558141,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 450.621,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 448.239,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 450.998,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 456.356,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.804,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.255,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.995,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.168,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.65,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.778,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.483,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.574,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.189,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.081,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.545,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.227,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.618,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.205,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.767,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.47,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.835,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.658,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.283,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.05,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792091217550,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 434.949,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 433.828,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 437.365,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 447.618,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.099,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.344,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.057,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.271,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.302,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.657,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.325,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.927,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.05,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.032,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.456,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.099,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.609,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.191,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.724,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.14,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.637,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.565,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.136,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.575,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792093905120,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 444.721,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 441.593,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 442.113,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 451.98,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.36,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.543,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.112,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.357,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.254,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.592,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.279,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.207,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.097,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.073,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.516,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.141,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.666,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.141,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.786,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.218,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.556,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.52,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.191,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.436,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792105939205,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 456.193,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 453.642,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 455.624,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 465.97,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.352,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.936,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.936,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.164,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.568,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.701,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.385,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.274,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.213,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.164,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.616,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.265,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.522,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.2,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.734,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.937,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.353,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.512,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.052,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.821,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792107899960,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 342.332,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 333.969,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 327.214,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 340.945,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.824,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.676,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.522,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.248,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.747,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.356,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.708,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 11.761,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.894,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.904,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.281,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.06,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.634,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.102,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.508,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.053,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 6.924,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.892,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.982,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 16.371,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792108731259,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 407.12,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 407.789,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 405.683,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 416.164,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 12.69,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 6.808,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 9.962,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 24.639,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.276,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.325,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.74,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.334,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.943,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.898,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.259,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.181,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.432,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.184,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.632,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.42,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 9.278,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.142,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.88,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 24.561,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792110033101,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 350.857,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 350.504,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 350.026,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 359.178,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.1,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.247,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 10.758,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.348,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.036,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.314,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.574,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.535,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.924,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.898,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.251,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.957,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.947,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.1,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.538,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.487,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.962,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.904,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.793,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 16.867,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792111238026,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 444.495,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 442.15,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 445.089,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 451.944,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.323,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.668,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.07,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.021,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.248,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.635,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.226,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.162,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.108,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.094,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.486,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.159,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.654,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.213,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.76,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.205,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.59,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.65,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.957,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.285,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792112216487,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 444.827,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 443.804,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 444.298,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 452.64,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.871,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.975,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.218,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.814,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.563,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.626,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.375,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.38,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.082,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.075,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.528,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.114,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.644,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.207,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.77,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.336,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.484,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.581,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.121,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.433,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792395544943,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 357.094,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 351.56,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 324.035,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 329.767,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 14.413,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.619,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.077,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 22.593,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.096,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.351,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.541,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 11.347,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.013,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.907,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.223,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.963,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.696,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.092,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.447,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.911,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.482,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.873,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.677,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 16.294,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1792415739225,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 513.316,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 526.907,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 527.436,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 535.304,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.698,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 10.963,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 16.846,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 34.944,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 7.755,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 2.008,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 4.266,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.434,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.363,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.257,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.958,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.573,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 3.104,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.222,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.948,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.954,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.735,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 3.023,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 6.163,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 25.446,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792480322133,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 471.524,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 469.981,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 471.52,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 480.621,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.475,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.15,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 14.215,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.002,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 7.272,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.941,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.898,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.634,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.432,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.327,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.854,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.529,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.661,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.208,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.75,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.354,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.03,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.881,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 6.053,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.491,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1792485225868,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 430.241,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 424.011,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 427.046,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 424.843,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 15.644,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.149,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 12.986,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.392,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.655,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.533,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.142,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 14.589,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.044,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.067,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.541,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.148,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.349,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.149,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.675,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.134,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 9.389,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.198,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.495,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 19.285,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792555356065,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 457.446,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 454.29,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 452.539,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 455.507,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.199,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.042,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.798,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.743,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.633,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.679,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.436,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.265,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.2,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.147,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.479,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.124,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.713,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.218,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.804,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.225,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.771,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.528,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.368,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.442,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792556359049,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 329.18,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 325.786,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 337.655,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 333.763,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.545,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.271,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.181,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.101,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.854,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.345,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.018,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 11.313,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.89,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.859,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.245,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.894,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.607,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.094,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.245,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.126,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.051,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.173,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.641,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 15.984,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792562696245,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 321.641,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 312.802,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 320.789,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 318.472,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.626,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.239,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.576,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 22.218,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.993,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.207,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.682,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 11.036,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.931,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.826,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.18,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.932,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.653,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.096,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.508,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.945,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 9.968,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.702,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.777,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 14.554,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792563648895,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 357.129,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 362.592,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 363.022,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 390.455,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 15.4,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.998,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.032,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.247,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.815,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.496,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.275,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.851,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.239,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.057,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.577,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.382,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.592,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.099,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.492,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.346,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 8.295,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.168,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.515,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 17.692,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1792607950733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 400.604,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 401.444,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 401.455,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 409.43,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 14.896,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.867,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 12.512,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 26.132,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.042,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.701,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.426,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 13.991,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.138,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.068,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.553,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.236,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.952,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.162,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.664,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.714,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 8.344,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.224,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.566,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 19.984,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1792610137349,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 434.353,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 435.039,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 435.253,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 444.27,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 14.214,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.848,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.743,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 25.973,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.145,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.653,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.255,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.171,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.191,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.057,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.475,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.268,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.345,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.146,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.656,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.393,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 9.526,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.363,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.733,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.78,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1792623783944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 338.697,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 337.677,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 339.57,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 345.134,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 14.229,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.72,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.832,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.596,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.486,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.607,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.082,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.236,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.178,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.121,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.524,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.244,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.635,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.107,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.46,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.039,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.781,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.082,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.156,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 17.034,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1792624584550,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 445.368,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 441.337,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 443.704,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 452.154,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 16.798,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.655,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.859,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.749,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.356,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.61,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.399,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.483,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.058,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.042,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.436,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.211,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.691,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.223,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.786,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.211,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.574,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.499,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.387,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.945,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792627266606,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 376.706,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 373.676,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 377.516,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 386.744,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 12.508,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 6.629,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 10.389,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 22.307,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.334,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.512,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.97,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.896,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.991,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.963,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.319,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.026,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.08,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.139,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.588,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.628,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 8.187,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.079,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.248,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 19.225,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1792630850425,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 449.65,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 448.929,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 450.03,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 456.857,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 17.453,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 9.043,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.768,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.907,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.811,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.685,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.398,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.381,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.153,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.05,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.46,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.175,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.719,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.239,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.868,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.238,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.927,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.554,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.4,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.536,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792685280473,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 330.774,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 327.902,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 332.465,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 332.592,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 12.878,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.72,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.113,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 22.576,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.803,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.285,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.599,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 10.946,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.778,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.708,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.077,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.811,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.551,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.14,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.42,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.618,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.49,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.943,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.921,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 15.963,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792692657716,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 332.603,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 328.719,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 339.254,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 337.833,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 14.174,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.515,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 12.222,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.475,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.01,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.381,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.801,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 11.579,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.894,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.779,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.2,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.901,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.633,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.137,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.531,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.219,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.428,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.913,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.199,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 16.265,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792701321659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 353.927,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 353.817,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 354.815,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 363.716,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.523,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.169,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 10.475,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.368,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.072,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.325,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.618,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.583,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.829,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.77,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.084,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.815,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.028,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.197,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.499,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.569,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 8.349,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.914,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.922,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 16.863,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792703989676,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 351.984,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 349.771,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 350.976,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 359.863,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 12.971,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.086,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 10.55,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.04,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.088,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.276,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.605,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 12.549,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.786,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.762,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.078,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.807,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.026,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.195,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.581,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.564,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 8.11,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.92,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.897,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 16.88,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792704398191,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 312.54,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 309.702,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 311.367,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 314.73,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 13.651,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.009,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 10.747,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 22.359,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.609,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.254,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.5,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 11.089,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.758,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.733,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.053,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.805,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.596,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.129,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.419,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.979,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.289,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.847,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.52,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 15.813,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792718572515,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 392.657,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 386.247,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 393.173,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 389.382,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 14.3,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.329,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 12.76,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 24.43,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 5.335,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.464,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.583,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 11.868,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.08,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.954,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.09,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.038,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.721,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.149,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.795,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.498,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.949,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.054,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 4.569,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 17.21,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792723108116,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 439.051,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 436.912,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 436.674,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 446.756,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 15.995,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 8.664,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 13.123,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.132,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 6.219,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.634,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 3.234,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.968,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.957,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.348,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.979,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.686,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.258,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.727,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.29,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.832,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 2.609,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 5.225,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.488,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792725428402,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 331.365,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 330.677,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 335.402,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 340.514,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 14.015,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 7.936,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 11.889,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 23.655,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 4.902,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 1.351,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 2.666,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 11.576,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 0.828,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.802,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.153,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 0.969,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.668,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.16,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.495,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.103,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 7.635,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 1.921,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 3.909,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 16.603,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792790180255,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 442.409,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 439.735,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 443.302,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 451.079,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 24.209,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 18.056,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.906,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 35.463,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.494,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.338,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.76,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 18.407,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.003,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.992,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.385,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.033,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.654,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.209,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.771,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.223,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 15.625,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.052,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 11.003,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 26.688,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792799526658,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 633.119,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 537.732,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 500.23,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 636.936,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 248.983,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 217.819,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 245.8,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 261.032,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.147,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.366,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.597,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.956,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.281,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.171,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.517,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.26,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.082,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.178,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.648,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.922,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 11.586,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.148,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.491,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.594,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1792800547210,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 440.471,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 438.25,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 441.102,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 450.229,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 23.932,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 18.245,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 22.18,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 35.557,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.361,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.442,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.956,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 18.437,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.004,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 0.998,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.389,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.056,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.694,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.201,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.682,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.163,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 15.823,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.969,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 11.189,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 26.78,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1792801235654,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 452.344,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 446.882,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 444.768,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 453.957,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 24.066,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 18.028,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.897,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 35.351,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.385,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.484,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.844,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 18.23,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.059,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.01,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.402,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.084,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.608,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.249,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.803,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.227,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 15.734,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.906,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.873,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 26.731,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792801952502,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 452.944,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 455.679,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 467.795,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 473.906,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 25.092,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.684,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.144,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.422,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.663,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.042,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.634,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 18.942,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.054,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.144,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.618,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.2,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.618,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.229,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.805,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.236,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 16.039,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.509,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 11.743,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 27.406,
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
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 7,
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
        "date": 1792995309385,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 375.37,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 369.027,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 368.284,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 374.845,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 19.906,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.821,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 18.154,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 29.047,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 7.904,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.265,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.04,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.157,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.003,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.033,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.332,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.002,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.933,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.139,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.588,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.306,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.473,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.695,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 7.787,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.28,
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
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 7,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 8,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 8,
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
        "date": 1793125085243,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 380.95,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 379.785,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 380.48,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 394.156,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.173,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.838,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.248,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.987,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.837,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.239,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.557,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.271,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.309,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.234,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.644,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.505,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.077,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.145,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.54,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.586,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.254,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.011,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.602,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.295,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793139022427,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 443.242,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 437.009,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 442.455,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 452.027,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.013,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.8,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.111,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.857,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.937,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.26,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.621,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 18.873,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.29,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.177,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.659,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.396,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.442,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.164,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.622,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.409,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.492,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.667,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.556,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.198,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793139513046,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 379.882,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 387.346,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 378.995,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 385.386,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.887,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.006,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.47,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.901,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.387,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.197,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.655,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.79,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.467,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.234,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.66,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.339,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.07,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.129,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.522,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.483,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.984,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.657,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.928,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.052,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793141891126,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 483.855,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 482.179,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 483.234,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 492.968,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 27.005,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.205,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.491,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 39.694,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.087,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.621,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.298,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 21.437,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.653,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.586,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.116,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.739,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.657,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.185,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.69,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.009,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.029,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.756,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.217,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.364,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
          "id": "98acb6ce56757acadfa01ad4aac4efccb36bce54",
          "message": "benchmarks: raise the linux python-shell cold-snap ceiling to 25 ms\n\nMain's python-shell bench measured cold-snap/hello at 20.1 ms on one\nrunner, just over the 20 ms ceiling; probes on other runners measured\n15.5 to 23 ms with the same kernel.\n\nSigned-off-by: danbugs <danilochiarlone@gmail.com>",
          "timestamp": "2026-10-27T23:40:23Z",
          "tree_id": "d1083d19293b0683075b2a81380f307901d9881d",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/98acb6ce56757acadfa01ad4aac4efccb36bce54"
        },
        "date": 1793144549816,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 476.145,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 478.475,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 475.422,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 482.784,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.188,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.943,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.63,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 39.496,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.111,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.458,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.124,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.628,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.626,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.511,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.009,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.689,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.695,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.204,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.794,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.197,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.088,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.383,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 13.098,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.792,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793146149130,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 468.673,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 468.748,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 469.116,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 478.126,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 25.733,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.096,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 23.418,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.76,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.725,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.276,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.049,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.171,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.545,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.492,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.991,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.594,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.618,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.206,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.744,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.225,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.578,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.102,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.821,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.21,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
          "id": "ea3600ab2b2e52b593f6333b6da831fc1b9a4deb",
          "message": "build(deps): bump the actions group across 1 directory with 2 updates (#216)\n\nBumps the actions group with 2 updates in the / directory:\n[Swatinem/rust-cache](https://github.com/swatinem/rust-cache) and\n[pypa/gh-action-pypi-publish](https://github.com/pypa/gh-action-pypi-publish).\n\nUpdates `Swatinem/rust-cache` from 2.9.2 to 2.9.3\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/swatinem/rust-cache/releases\">Swatinem/rust-cache's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v2.9.3</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>Issue-375: stop cleanup timestamp pruning after the first entry by\n<a\nhref=\"https://github.com/TethysSvensson\"><code>@​TethysSvensson</code></a>\nin <a\nhref=\"https://redirect.github.com/Swatinem/rust-cache/pull/377\">Swatinem/rust-cache#377</a></li>\n<li>fix: log rustup toolchain list failure as info instead of warning by\n<a href=\"https://github.com/SDAChess\"><code>@​SDAChess</code></a> in <a\nhref=\"https://redirect.github.com/Swatinem/rust-cache/pull/394\">Swatinem/rust-cache#394</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a\nhref=\"https://github.com/TethysSvensson\"><code>@​TethysSvensson</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/Swatinem/rust-cache/pull/377\">Swatinem/rust-cache#377</a></li>\n<li><a href=\"https://github.com/SDAChess\"><code>@​SDAChess</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/Swatinem/rust-cache/pull/394\">Swatinem/rust-cache#394</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/Swatinem/rust-cache/compare/v2.9.2...v2.9.3\">https://github.com/Swatinem/rust-cache/compare/v2.9.2...v2.9.3</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Changelog</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/Swatinem/rust-cache/blob/master/CHANGELOG.md\">Swatinem/rust-cache's\nchangelog</a>.</em></p>\n<blockquote>\n<h1>Changelog</h1>\n<h2>2.9.3</h2>\n<ul>\n<li>Fix timestamp based pruning</li>\n<li>Add missing <code>await</code>s</li>\n<li>Do not emit warning on missing <code>rustup</code></li>\n</ul>\n<h2>2.9.2</h2>\n<ul>\n<li>Fix <code>credentials.toml</code> cleanup</li>\n<li>Improvements to cleanup, preserving more valid targets</li>\n<li>Improvements to <code>cargo install</code> handling</li>\n<li>Correctly sort/dedupe Rust versions</li>\n</ul>\n<h2>2.9.1</h2>\n<ul>\n<li>Fix regression in hash calculation</li>\n</ul>\n<h2>2.9.0</h2>\n<ul>\n<li>Update to <code>node24</code></li>\n<li>Support running from within a <code>nix</code> shell</li>\n<li>Consider all installed toolchains for cache key</li>\n<li>Use case-insensitive comparison to determine exact cache hit</li>\n</ul>\n<h2>2.8.2</h2>\n<ul>\n<li>Don't overwrite env for cargo-metadata call</li>\n</ul>\n<h2>2.8.1</h2>\n<ul>\n<li>Set empty <code>CARGO_ENCODED_RUSTFLAGS</code> when retrieving\nmetadata</li>\n<li>Various dependency updates</li>\n</ul>\n<h2>2.8.0</h2>\n<ul>\n<li>Add support for <code>warpbuild</code> cache provider</li>\n<li>Add new <code>cache-workspace-crates</code> feature</li>\n</ul>\n<h2>2.7.8</h2>\n<ul>\n<li>Include CPU arch in the cache key</li>\n</ul>\n<h2>2.7.7</h2>\n<ul>\n<li>Also cache <code>cargo install</code> metadata</li>\n</ul>\n<h2>2.7.6</h2>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/d1527c8f67ef9af357290475d4af4b0fab8f12e0\"><code>d1527c8</code></a>\n2.9.3</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/f0fca6fc1c91b0c4158e7b92bdd2582341575c8e\"><code>f0fca6f</code></a>\nupdate dependencies and rebuild</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/b49b17f98024bf3c4d14fb465de5bad92750344b\"><code>b49b17f</code></a>\nadd missing awaits</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/6a7bc3ebce750e0a16a430dd57485acfdb38b05f\"><code>6a7bc3e</code></a>\nBump the dev-minor group across 1 directory with 2 updates (<a\nhref=\"https://redirect.github.com/swatinem/rust-cache/issues/383\">#383</a>)</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/4ece996238f932eddbc3099e93131a4089950e4f\"><code>4ece996</code></a>\nBump the actions group across 1 directory with 6 updates (<a\nhref=\"https://redirect.github.com/swatinem/rust-cache/issues/392\">#392</a>)</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/8103aff431aa12c1132e226b21f6a655ea749803\"><code>8103aff</code></a>\nBump the prd-minor group across 1 directory with 2 updates (<a\nhref=\"https://redirect.github.com/swatinem/rust-cache/issues/389\">#389</a>)</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/0e361f3528cccdd0ac5d0e0dda2bde9bcfc77a1f\"><code>0e361f3</code></a>\nfix: log rustup toolchain list failure as info instead of warning (<a\nhref=\"https://redirect.github.com/swatinem/rust-cache/issues/393\">#393</a>)\n(<a\nhref=\"https://redirect.github.com/swatinem/rust-cache/issues/394\">#394</a>)</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/f0d9c3887740aee45f6153b24b3a6b815192ec16\"><code>f0d9c38</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/swatinem/rust-cache/issues/380\">#380</a>\nfrom Swatinem/dependabot/github_actions/actions-8ff58...</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/ccd9742ce3913201b7e871cc4b4f95ee3930f15b\"><code>ccd9742</code></a>\nBump the actions group with 2 updates</li>\n<li><a\nhref=\"https://github.com/Swatinem/rust-cache/commit/258712b0b7b1ddf8bddc9fc3b0faca682b2736c3\"><code>258712b</code></a>\nfix: stop cleanup timestamp pruning after the first entry (<a\nhref=\"https://redirect.github.com/swatinem/rust-cache/issues/377\">#377</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/swatinem/rust-cache/compare/6323deb102c322ba6fcbdcafc7e3dddab59af2b6...d1527c8f67ef9af357290475d4af4b0fab8f12e0\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nUpdates `pypa/gh-action-pypi-publish` from 1.14.2 to 1.14.3\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/releases\">pypa/gh-action-pypi-publish's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v1.14.3</h2>\n<!-- raw HTML omitted -->\n<blockquote>\n<p>[!important]\n🚨 This release includes fixes for <a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/security/advisories/GHSA-5xjx-3w67-w9x9\">GHSA-5xjx-3w67-w9x9</a>\npatched up by <a\nhref=\"https://github.com/sethmlarson\"><code>@​sethmlarson</code></a><a\nhref=\"https://github.com/sponsors/sethmlarson\">💰</a> in <a\nhref=\"https://redirect.github.com/pypa/gh-action-pypi-publish/issues/427\">#427</a>\nand in other places across the ecosystem.</p>\n<p>Additional ecosystem and related mitigations beyond you might want to\nwatch out for:</p>\n<ul>\n<li><a\nhref=\"https://discuss.python.org/t/information-for-python-users-regarding-emudhra-emsign-ca-certificate-security-incident/109576\">https://discuss.python.org/t/information-for-python-users-regarding-emudhra-emsign-ca-certificate-security-incident/109576</a></li>\n<li><a\nhref=\"https://emudhra.we-have-a-problem.com\">https://emudhra.we-have-a-problem.com</a></li>\n</ul>\n</blockquote>\n<h2>🛠️ Security Tightening</h2>\n<p><a href=\"https://github.com/webknjaz\"><code>@​webknjaz</code></a><a\nhref=\"https://github.com/sponsors/webknjaz\">💰</a> made sure the\ndependency tree within the action runtime uses hash-checking from now on\nvia <a\nhref=\"https://redirect.github.com/pypa/gh-action-pypi-publish/pull/420\">pypa/gh-action-pypi-publish#420</a>.</p>\n<p><strong>🪞 Full Diff</strong>: <a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/compare/v1.14.2...v1.14.3\">https://github.com/pypa/gh-action-pypi-publish/compare/v1.14.2...v1.14.3</a></p>\n<p><strong>🧔‍♂️ Release Manager:</strong> <a\nhref=\"https://github.com/sponsors/webknjaz\"><code>@​webknjaz</code></a>\n<a href=\"https://stand-with-ukraine.pp.ua\">🇺🇦</a></p>\n<p><strong>💬 Discuss</strong> <a\nhref=\"https://bsky.app/profile/webknjaz.me/post/3mydcjweyak2f\">on\nBluesky 🦋</a>, <a\nhref=\"https://mastodon.social/@webknjaz/117474743338290807\">on Mastodon\n🐘</a> and <a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/discussions/429\">on\nGitHub</a>.</p>\n<p><a href=\"https://github.com/sponsors/webknjaz\"><img\nsrc=\"https://img.shields.io/badge/%40webknjaz-transparent?logo=githubsponsors&amp;logoColor=%23EA4AAA&amp;label=Sponsor&amp;color=2a313c\"\nalt=\"GH Sponsors badge\" /></a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/commit/7245906fb61fa33a13554f9d5fb856fe61758086\"><code>7245906</code></a>\nMerge pull request <a\nhref=\"https://redirect.github.com/pypa/gh-action-pypi-publish/issues/427\">#427</a>\nfrom sethmlarson/certifi-sigstore</li>\n<li><a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/commit/331eccb0e13a5c1124ed9f414a079ef2bef1095f\"><code>331eccb</code></a>\nUpgrade certifi and sigstore</li>\n<li><a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/commit/f68fee44f9faa979857cda34894b750df5f571ca\"><code>f68fee4</code></a>\n💰 Sync the FUNDING config</li>\n<li><a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/commit/c0d6f8e4af2ad8247a7da213b199ea78dac8395e\"><code>c0d6f8e</code></a>\nMerge branch 'integrity/runtime/deptree' into unstable/v1</li>\n<li><a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/commit/909009990f9cf7e7c6a64e602638cf9e91af47f8\"><code>9090099</code></a>\n🧪 Make smoke test deps hash-pinned in CI</li>\n<li><a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/commit/34e40c24acd7b4a9150956d646c8c7ba667a14f3\"><code>34e40c2</code></a>\n📌 Bump pip-tools managed transitive deptrees</li>\n<li><a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/commit/e800ed547ac29cbc9324311809e2f36fe82148f9\"><code>e800ed5</code></a>\n👷 Enable hash-checking in the runtime deptree 🔗</li>\n<li><a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/commit/dd8c5f4f1f65ddf01533969008446145facc7b02\"><code>dd8c5f4</code></a>\n🔧 Make pip-tools config available in container</li>\n<li>See full diff in <a\nhref=\"https://github.com/pypa/gh-action-pypi-publish/compare/dc37677b2e1c63e2034f94d8a5b11f265b73ba33...7245906fb61fa33a13554f9d5fb856fe61758086\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T17:20:49-07:00",
          "tree_id": "5d58ea19fb69157d9aaf7e7614351a66cbf43c41",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/ea3600ab2b2e52b593f6333b6da831fc1b9a4deb"
        },
        "date": 1793147021029,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 470.139,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 476.578,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 468.397,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 478.958,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.139,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.071,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 23.538,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.444,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.865,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.235,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.975,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.021,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.544,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.481,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.982,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.6,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.646,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.204,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.758,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.238,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.594,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.141,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.71,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.458,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793148432248,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 336.296,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 332.354,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 333.856,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 338.884,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.48,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.742,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.107,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 29.526,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.047,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.089,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.358,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 14.998,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.238,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.2,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.612,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.296,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.586,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.1,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.438,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.927,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 11.552,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.954,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.824,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 20.692,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793161549318,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 420.534,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 420.065,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 423.904,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 429.197,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 19.644,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 14.465,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 18.196,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.537,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.672,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.092,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.276,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.673,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.171,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.125,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.513,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.183,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.42,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.15,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.643,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.084,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.863,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.36,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.117,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 26.709,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793200765926,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 386.156,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 384.976,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 384.807,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 394.859,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.9,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.995,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.591,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.675,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.784,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.361,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.527,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.481,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.243,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.2,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.901,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.29,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.079,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.142,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.561,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.555,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 14.05,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.901,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.251,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.482,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793210005792,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 397.951,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 395.008,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 397.376,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 401.871,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 22.028,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.874,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.69,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.932,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.305,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.906,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.039,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.3,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.347,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.334,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.074,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.516,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.029,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.151,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.585,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.659,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.919,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.236,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.974,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.912,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793253356255,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 384.55,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 381.52,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 384.335,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 391.493,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.255,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.079,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.738,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.897,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.701,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.359,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.476,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.54,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.228,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.194,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.893,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.321,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.032,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.152,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.562,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.572,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.355,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.877,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.57,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.62,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793259083659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 363.333,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 364.207,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 365.836,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 385.65,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 22.847,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 17.659,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.042,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.022,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.807,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.666,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.84,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.957,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.361,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.271,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.041,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.463,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.644,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.096,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.472,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.124,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.51,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.842,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.398,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.134,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793313965345,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 348.7,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 353.751,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 356.829,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 366.365,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.421,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 17.799,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.388,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.283,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.468,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.533,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.575,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.807,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.304,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.27,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.94,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.507,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.554,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.083,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.467,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.975,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 11.887,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.5,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.861,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.627,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793316564900,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 483.695,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 483.037,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 483.31,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 493.626,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.42,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.193,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.221,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.262,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.866,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.603,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.967,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.886,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.532,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.486,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.267,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.618,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.672,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.23,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.764,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.198,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.932,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.676,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.969,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.07,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793317136516,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 443.572,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 447.165,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 445.727,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 447.873,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 19.132,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 14.45,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 17.472,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.61,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.605,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.242,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.326,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 18.832,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.228,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.253,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.782,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.37,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.427,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.167,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.675,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.574,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.938,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.827,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.445,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.939,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793320820157,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 490.406,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 491.509,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 493.517,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 498.956,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.95,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.782,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 25.205,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.549,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.018,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.836,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.43,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.427,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.628,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.629,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.396,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.711,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.716,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.243,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.772,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.275,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.07,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 11.103,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.974,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.428,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793374179812,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 479.646,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 479.624,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 480.726,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 490.283,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 25.947,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.798,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.468,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.284,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.748,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.498,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.866,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.587,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.52,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.298,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.601,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.659,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.218,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.761,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.214,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.885,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.425,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.74,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.849,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793639714824,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 503.774,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 505.132,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 506.222,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 515.206,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 27.936,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 21.589,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 25.791,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 40.264,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.999,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 7.3,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.636,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 21.892,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.898,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.735,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.487,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.934,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.59,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.213,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.766,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 11.04,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.892,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.56,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.411,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.517,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793645735242,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 500.699,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 492.01,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 494.221,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 503.85,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.818,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.014,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.681,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.752,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.244,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.369,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.172,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.418,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.667,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.504,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.333,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.785,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.71,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.211,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.75,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.218,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.28,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.396,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.702,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.213,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793654546823,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 491.901,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 490.278,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 486.354,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 496.44,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.334,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.668,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.069,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.275,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.005,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.369,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.779,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.957,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.639,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.538,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.285,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.69,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.642,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.237,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.832,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.188,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.859,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.132,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.404,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.981,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793659503860,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 485.11,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 490.378,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 486.396,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 491.587,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.336,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.569,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 23.903,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.742,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.684,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.287,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.915,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.897,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.567,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.509,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.279,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.634,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.714,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.234,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.767,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.208,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.747,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.122,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.656,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.822,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793720378390,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 488.385,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 496.123,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 488.767,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 497.757,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.764,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.883,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.487,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.626,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.151,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.36,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.415,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.009,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.645,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.533,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.44,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.672,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.737,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.219,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.752,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.288,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.027,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.155,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.676,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.757,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793722456939,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 495.266,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 494.369,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 494.535,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 506.641,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.964,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.999,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.189,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 39.216,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.933,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.397,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.869,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.979,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.64,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.547,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.32,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.72,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.637,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.197,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.739,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.974,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.033,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 9.716,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 11.823,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.68,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793723451312,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 323.899,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 322.79,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 327.053,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 329.503,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 19.85,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 14.925,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 18.513,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 27.891,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 7.81,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.75,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 5.813,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 13.946,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.209,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.148,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.75,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.24,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.532,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.087,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.448,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.627,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.911,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.615,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.053,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 19.311,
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
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 6,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 6,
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
        "date": 1793806967616,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 493.079,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 496.582,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 497.035,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 502.535,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 27.035,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.689,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.968,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.291,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.392,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.708,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.234,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.453,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.717,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.618,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.375,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.773,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.684,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.238,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.755,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.435,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.292,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.416,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.876,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.242,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1793812333414,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 395.22,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 394.468,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 396.708,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 404.847,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 22.167,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.854,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.307,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.353,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.113,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.305,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.615,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.916,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.435,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.286,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.949,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.486,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.108,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.169,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.573,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.652,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.739,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.874,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.623,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.784,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1793822286285,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 485.092,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 484.551,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 483.256,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 494.578,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.305,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.426,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 25.461,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.678,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.808,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.302,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.186,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.91,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.59,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.5,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.342,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.647,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.65,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.226,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.846,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.235,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.792,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.175,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.691,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.638,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1793832719125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 346.763,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 347.006,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 347.174,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 353.693,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.497,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.694,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.529,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 29.743,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.37,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.183,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.466,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 14.77,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.372,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.273,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.927,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.451,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.562,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.106,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.492,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.702,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 11.668,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.94,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.748,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 20.295,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1793887513745,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 489.865,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 488.647,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 491.207,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 507.621,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.52,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.053,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 25.009,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.419,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.068,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.529,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.126,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.497,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.679,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.619,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.372,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.805,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.753,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.227,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.782,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.215,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.938,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.313,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.601,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.301,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1793891794020,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 399.118,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 396.292,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 397.42,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 410.139,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.939,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.747,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.343,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.599,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.245,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.484,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.655,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.919,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.489,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.359,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.024,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.506,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.081,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.158,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.567,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.64,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.695,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.747,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.738,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.799,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1793979450863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 388.526,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 388.308,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 389.014,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 396.202,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.311,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.883,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.866,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.996,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.795,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.179,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.482,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.493,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.287,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.238,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.882,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.352,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.979,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.168,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.582,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.503,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.475,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.615,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.512,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.82,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1794234167303,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 503.167,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 500.566,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 495.922,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 507.209,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 27.296,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.347,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.669,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.644,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.521,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.674,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.129,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.414,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.764,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.673,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.45,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.818,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.648,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.231,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.79,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.489,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.008,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.441,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.914,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.147,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1794313292055,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 484.167,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 480.905,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 481.14,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 490.532,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.737,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.124,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.074,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.127,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.785,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.318,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.848,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.931,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.606,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.529,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.31,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.681,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.67,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.228,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.798,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.241,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.594,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.125,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.468,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.796,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1794317667978,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 388.644,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 386.49,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 388.264,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 397.394,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.016,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.918,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.406,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.961,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.643,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.107,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.294,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.331,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.308,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.26,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.882,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.359,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.039,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.166,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.578,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.471,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.066,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.493,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.183,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.031,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1794401495852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 443.92,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 437.782,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 439.621,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 448.651,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.757,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.308,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 18.607,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.129,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.573,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.081,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.204,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.796,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.235,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.185,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.757,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.374,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.383,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.179,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.685,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.43,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.288,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.444,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.091,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 27.531,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1794533047878,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 485.195,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 483.094,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 482.851,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 492.979,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.279,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.777,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.396,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.71,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.731,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.39,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.889,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.75,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.595,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.547,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.332,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.641,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.689,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.232,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.754,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.239,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.643,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.122,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.327,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.107,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1794659838083,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 375.875,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 375.105,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 378.944,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 389.377,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.591,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.102,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.304,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 29.84,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 7.891,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.651,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.423,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.114,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.133,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.069,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.781,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.229,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.818,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.12,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.678,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.164,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.928,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.086,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.72,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.78,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1794717665903,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 403.362,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 404.436,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 404.408,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 412.51,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 22.267,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.682,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.158,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.461,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.316,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.514,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.028,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.208,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.49,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.353,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.111,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.587,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.033,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.151,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.592,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.632,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.92,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.003,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.284,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.07,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796020267120,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 345.937,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 348.895,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 352.596,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 365.129,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.092,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 17.357,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.462,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.872,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.159,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.396,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.787,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.478,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.309,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.297,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.085,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.477,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.539,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.11,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.506,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.953,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.049,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.458,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.131,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 21.462,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796062814683,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 433.061,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 433.488,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 434.539,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 442.617,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.407,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.92,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 18.713,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.776,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.504,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.12,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.223,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.755,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.232,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.223,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.791,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.337,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.418,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.139,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.695,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.214,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.961,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.163,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.997,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 25.685,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796065044940,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 393.865,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 391.664,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 393.208,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 403.985,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.794,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.622,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.318,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.665,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.734,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.516,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.706,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.105,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.358,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.343,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.044,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.553,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.025,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.147,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.563,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.551,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.382,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.042,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.806,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.757,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796079775343,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 484.732,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 480.683,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 479.59,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 489.732,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.176,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.092,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 23.962,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.416,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.844,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.502,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.761,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.746,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.606,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.56,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.313,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.653,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.669,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.224,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.852,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.237,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.619,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.202,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.485,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.025,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796205010403,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 482.093,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 480.244,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 481.631,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 489.734,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.206,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.884,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.031,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.635,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.792,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.258,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.756,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.912,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.654,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.52,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.355,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.666,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.609,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.218,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.753,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.292,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.676,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.171,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.374,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.194,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796224221944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 394.632,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 392.26,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 397.517,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 401.923,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 22.205,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.638,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.566,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.529,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.785,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.546,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.554,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.821,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.333,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.314,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.974,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.427,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.968,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.169,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.521,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.568,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.601,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.029,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.843,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.98,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796227987728,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 478.966,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 477.677,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 478.992,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 488.344,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.34,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 19.447,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 23.578,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 37.634,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.526,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.292,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.692,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.755,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.603,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.543,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.329,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.654,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.698,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.22,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.735,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.151,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.489,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.079,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.406,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.521,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796233286737,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 331.802,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 335.46,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 340.121,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 349.396,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.644,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.445,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.392,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 29.733,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.181,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.968,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.244,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 14.613,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.296,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.204,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.923,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.309,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.538,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.102,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.412,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 6.84,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 11.189,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.806,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.467,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 20.199,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796253381141,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 489.866,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 488.455,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 490.178,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 500.392,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 27.338,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.526,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 25.071,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.418,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.2,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.662,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.112,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.093,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.73,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.611,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.442,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.682,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.653,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.22,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.746,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.314,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.727,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.261,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.843,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.433,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796279695682,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 390.992,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 387.91,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 388.445,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 397.021,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.532,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.224,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.16,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.657,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.769,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.254,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.024,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.58,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.306,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.25,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.637,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.363,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.081,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.194,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.971,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.599,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.576,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.719,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.458,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.838,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796312273897,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 389.04,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 387.868,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 388.62,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 399.894,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.161,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.036,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.878,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.605,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.689,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.421,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.243,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.772,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.29,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.249,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.701,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.388,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.052,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.208,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.95,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.599,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.734,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.025,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.821,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.005,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796338175091,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 387.067,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 386.386,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 388.138,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 395.6,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.316,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.269,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.232,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.343,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.781,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.406,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.118,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.692,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.305,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.248,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.655,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.371,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.082,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.203,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.967,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.639,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.579,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.019,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.638,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.894,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796340923009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 495.33,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 489.011,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 489.128,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 498.869,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.819,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.013,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 25.713,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.397,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.173,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.383,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.012,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.662,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.659,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.515,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.093,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.761,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.724,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.244,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.297,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.328,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.892,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.342,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 14.271,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.316,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796364962354,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 392.642,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 392.042,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 393.573,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 400.233,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.394,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 17.004,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.403,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.108,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.877,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.398,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.298,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.935,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.31,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.278,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.661,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.437,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.051,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.209,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.851,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.615,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.48,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.089,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.674,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.76,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796410790160,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 391.891,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 388.955,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 388.492,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 396.215,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.472,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.235,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.123,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.409,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.875,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.391,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.063,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.322,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.331,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.301,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.664,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.539,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.052,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.198,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.979,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.62,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.287,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.817,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.28,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.668,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796411546076,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 496.085,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 496.333,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 490.726,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 506.577,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 27.404,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.927,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 25.481,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.673,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 11.368,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.86,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 9.7,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.477,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.748,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.621,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.165,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.766,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.757,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.3,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.551,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.336,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 18.204,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.427,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 14.154,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.154,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
          "id": "4c2174bec9878d9549afd9ed4aa6b95de1323085",
          "message": "Merge pull request #361 from NopeCharon/fix/redirect-port-zero-collision\n\nhostnet: name a redirected port-0 socket apart from chosen ports",
          "timestamp": "2026-12-08T17:06:57-07:00",
          "tree_id": "ecf948f44cedc637e897d3ce730a5f67d7136202",
          "url": "https://github.com/hyperlight-dev/hyperlight-unikraft/commit/4c2174bec9878d9549afd9ed4aa6b95de1323085"
        },
        "date": 1796774943730,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 397.707,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 399.122,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 399.178,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 408.614,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 22.3,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 17.135,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.211,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.973,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.237,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.673,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.5,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.197,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.427,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.374,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.792,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.526,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.031,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.18,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.134,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.649,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 14.009,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.113,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 11.985,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.859,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796775160107,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 467.273,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 466.967,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 468.648,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 477.647,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 23.179,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 18.032,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 22.275,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 35.267,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.816,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.752,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.626,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 19.17,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.413,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.316,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.746,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.458,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.576,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.247,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 1.148,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.661,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 14.441,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.323,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.552,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 28.507,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796775832754,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 400.653,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 399.375,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 402.89,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 406.379,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 22.799,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 17.172,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.661,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 32.151,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.494,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.826,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.703,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 17.148,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.471,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.435,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.828,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.497,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.075,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.21,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.886,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.667,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 14.041,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 8.345,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 11.023,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 23.268,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796776584599,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 356.036,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 359.647,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 364.751,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 365.495,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 23.034,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.86,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 21.555,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.165,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.194,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.337,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 7.434,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 15.801,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.478,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.264,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.781,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.487,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.663,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.141,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.705,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.182,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.625,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.101,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 10.235,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 24.043,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796853106263,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 391.986,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 388.867,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 390.074,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 397.635,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.515,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.937,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.335,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.834,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 9.132,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.191,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.483,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.503,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.417,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.238,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.627,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.392,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.031,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.146,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.545,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.555,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.711,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.672,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.64,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.669,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796853437653,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 487.144,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 483.301,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 483.957,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 494.589,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.157,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.658,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.243,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.588,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.799,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.381,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.157,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.138,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.611,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.516,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.023,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.681,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.624,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.223,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.744,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.183,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.617,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.458,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.608,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.083,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1796865632678,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 410.852,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 413.915,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 411.931,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 421.492,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.407,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.438,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.362,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 30.873,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.343,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.307,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.064,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.646,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.142,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.184,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.445,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.248,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.06,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.139,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.585,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.116,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.558,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.433,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.761,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 24.952,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1797274446090,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 391.206,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 390.929,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 390.805,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 399.537,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 21.511,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 16.759,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.875,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.512,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.814,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.278,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.531,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.785,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.323,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.231,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.654,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.378,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.025,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.118,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.501,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 8.611,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 13.445,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.719,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 9.775,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 22.656,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1797292055422,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 363.014,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 369.036,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 363.074,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 371.081,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 19.939,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.057,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 20.464,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 28.49,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 7.858,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 4.989,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.799,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 14.796,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.121,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.103,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.598,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.143,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 1.691,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.127,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.634,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 7.464,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 10.496,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 6.436,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.603,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 20.175,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1797365231800,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 423.226,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 429.416,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 428.229,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 432.781,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 20.236,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 15.939,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 19.237,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 31.69,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 8.885,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 5.068,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 6.289,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 16.325,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.214,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.156,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 1.491,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.204,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.27,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.134,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.608,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 9.852,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 12.488,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 7.615,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 8.697,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 24.298,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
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
        "date": 1797631135863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold/compute",
            "value": 487.663,
            "unit": "ms"
          },
          {
            "name": "cold/hello",
            "value": 483.457,
            "unit": "ms"
          },
          {
            "name": "cold/mount",
            "value": 484.158,
            "unit": "ms"
          },
          {
            "name": "cold/stdlib",
            "value": 493.172,
            "unit": "ms"
          },
          {
            "name": "cold-snap/compute",
            "value": 26.73,
            "unit": "ms"
          },
          {
            "name": "cold-snap/hello",
            "value": 20.058,
            "unit": "ms"
          },
          {
            "name": "cold-snap/mount",
            "value": 24.591,
            "unit": "ms"
          },
          {
            "name": "cold-snap/stdlib",
            "value": 38.04,
            "unit": "ms"
          },
          {
            "name": "warm-restore/compute",
            "value": 10.748,
            "unit": "ms"
          },
          {
            "name": "warm-restore/hello",
            "value": 6.342,
            "unit": "ms"
          },
          {
            "name": "warm-restore/mount",
            "value": 8.364,
            "unit": "ms"
          },
          {
            "name": "warm-restore/stdlib",
            "value": 20.478,
            "unit": "ms"
          },
          {
            "name": "restore-cost/compute",
            "value": 1.616,
            "unit": "ms"
          },
          {
            "name": "restore-cost/hello",
            "value": 1.525,
            "unit": "ms"
          },
          {
            "name": "restore-cost/mount",
            "value": 2.106,
            "unit": "ms"
          },
          {
            "name": "restore-cost/stdlib",
            "value": 1.769,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/compute",
            "value": 2.587,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/hello",
            "value": 0.243,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/mount",
            "value": 0.761,
            "unit": "ms"
          },
          {
            "name": "warm-stateful/stdlib",
            "value": 10.217,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/compute",
            "value": 17.943,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/hello",
            "value": 10.236,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/mount",
            "value": 12.858,
            "unit": "ms"
          },
          {
            "name": "parallel-exec/stdlib",
            "value": 29.093,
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
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/hello",
            "value": 3,
            "unit": "MB"
          },
          {
            "name": "rss/mount",
            "value": 4,
            "unit": "MB"
          },
          {
            "name": "rss/stdlib",
            "value": 5,
            "unit": "MB"
          }
        ]
      }
    ]
  }
}