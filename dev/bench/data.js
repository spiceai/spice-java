window.BENCHMARK_DATA = {
  "lastUpdate": 1798877402509,
  "repoUrl": "https://github.com/spiceai/spice-java",
  "entries": {
    "spice-java in-process benchmarks": [
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1785574244662,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2670,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2923,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1118,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1785660690522,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2720,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3082,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1122,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1785748355652,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1984,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2194,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 804,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1785834079918,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2551,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2769,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1080,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1785920415226,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2503,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1977,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1056,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786006818036,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2745,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2720,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1040,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786091281549,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2792,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2956,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1071,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786176964729,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2721,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2922,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1093,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786263403328,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2606,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2788,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1112,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786351005292,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2650,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2818,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1079,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786436681132,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2287,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2104,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 793,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786523581393,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2744,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2681,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1163,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786610083424,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1860,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2062,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 878,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786696312161,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2728,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2660,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1137,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786781293610,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2742,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3033,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1167,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786867732079,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2657,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2918,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1124,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1786954623538,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2700,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2775,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1087,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1787040744889,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2090,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2177,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 809,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a52c89a778196b0e97576fdbfa3c3ad34f0044d0",
          "message": "docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening (#51)\n\n* docs: v0.7.0 release preparation — release notes, upgrade guide, QA hardening\n\n- Release notes now cover the full v0.6.0..v0.7.0 delta: mTLS client\n  certificates (#46) and health/readiness/status checks (#48) were never\n  released and join the perf overhaul (#50); dependency table corrected\n  against what v0.6.0 actually shipped (ADBC 0.22.0)\n- New upgrade guide: docs/upgrade_guides/v0.6.0-to-v0.7.0.md (behavior\n  changes, dependency-tree impacts, new capabilities)\n- README installation snippets bumped to 0.7.0\n- Integration-test hardening found during live-runtime QA:\n  - testRefreshWithOptionsSpiceOSS was rerun-unsafe: its refresh_sql LIMIT\n    persists in the accelerated table across runs and refreshes are async.\n    Now self-heals the precondition, polls instead of fixed sleep, and\n    restores the dataset afterward\n  - availability probes use one retry instead of zero (resilient gating,\n    still fast when no runtime is present)\n\nQA: 284 tests green twice consecutively against a live spiced quickstart\n(taxi_trips, 2.9M rows) plus mock-only runs; jar/sources/javadoc build clean.\n\n* fix: address Copilot review — test resource management and comment accuracy\n\n- FlightQueryTest: all four tests now close SpiceClient (and FlightStream)\n  via try-with-resources\n- testRefreshWithOptionsSpiceOSS: shrink/verify runs in try/finally with a\n  guaranteed restore that waits for the async refresh to land; restore\n  failures are logged, never masking the primary test failure\n- TpchIntegrationTest: probe comment updated to match withMaxRetries(1)\n\nValidated against a live spiced quickstart: FlightQueryTest green twice\nconsecutively with the dataset restored to full row count after each run;\nfull suite 284/284 + SpotBugs clean.",
          "timestamp": "2026-08-01T03:56:31Z",
          "url": "https://github.com/spiceai/spice-java/commit/a52c89a778196b0e97576fdbfa3c3ad34f0044d0"
        },
        "date": 1787127194705,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2625,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2980,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1121,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "krinart@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dcd719d0bc09c282dfb661fc22b0e2fb1b303ded",
          "message": "feat: add `Nsql` and `NsqlGenerateSql` for the runtime's `/v1/nsql` endpoint (#55)\n\n* feat: add Nsql and NsqlGenerateSql for the runtime's /v1/nsql endpoint\n\nText-to-SQL was reachable from other SDKs but not from Java. nsql() runs the\ngenerated query and returns the rows alongside the SQL; nsqlGenerateSql()\nstops after generation so the query can be inspected or run separately.\n\n* fix: give the authenticated NsqlTest case a real Flight endpoint\n\nwithApiKey() makes SpiceClient's constructor perform a real Flight\nhandshake, but the API-key test only stood up the HTTP mock server,\nnot a Flight server. The handshake against a dead default Flight\naddress failed unpredictably by platform (reliable on Windows CI,\nintermittent on Linux/macOS). Start a TestFlightSqlServer with\nmatching credentials for that case.\n\n* fix: address review feedback on nsql()\n\n- Reject a null/empty-body decoded response instead of letting nsql()\n  return null in violation of its contract.\n- Box sampleDataEnabled so an unset value is omitted from the request\n  body instead of always sending \"sample_data_enabled\":false.\n- Defensively copy NsqlRequest.datasets on the way in and return an\n  unmodifiable view on the way out.",
          "timestamp": "2026-08-19T22:07:54Z",
          "url": "https://github.com/spiceai/spice-java/commit/dcd719d0bc09c282dfb661fc22b0e2fb1b303ded"
        },
        "date": 1787213696132,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1959,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2066,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 766,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dd5a37e9475e0438b3b5aece609799de5f620c6b",
          "message": "release: prepare v0.8.0 (#57)\n\n* release: prepare v0.8.0\n\nBumps pom.xml/Version.java to 0.8.0 and adds release notes covering the\nfour additive feature PRs (#53-#56): search, Nsql/NsqlGenerateSql,\nactive-query management, and async queries.\n\njapicmp.oldVersion stays at 0.6.0 rather than bumping to 0.7.0: v0.7.0\nwas tagged and GitHub-released but its Maven Central publish never\ncompleted, so it isn't a resolvable dependency. See the pom.xml comment\nfor detail.\n\n* docs: reflect that #54 (search) and #55 (nsql) have merged\n\n* docs: scope v0.8.0 to search + nsql only\n\n#53 (active queries) and #56 (async queries) will not merge for this\nrelease; remove them from the release notes' What's New and reflect\nthat in Release status instead of listing them as still-pending\ndependencies.\n\n* Update release notes for v0.8.0\n\nRemoved release status section and notes on features not included in v0.8.0.\n\n* Update release notes for v0.8.0\n\nRemoved testing section from release notes for v0.8.0.\n\n* Update release notes for v0.8.0\n\nRemoved highlights section from release notes for v0.8.0.\n\n* Change japicmp.oldVersion from 0.6.0 to 0.7.0\n\nUpdated the old version for japicmp to 0.7.0.",
          "timestamp": "2026-08-20T16:56:05Z",
          "url": "https://github.com/spiceai/spice-java/commit/dd5a37e9475e0438b3b5aece609799de5f620c6b"
        },
        "date": 1787300154697,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2856,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2923,
            "unit": "us"
          },
          {
            "name": "query() p50",
            "value": 1072,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1787386134641,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2008,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2100,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 845,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1787472579946,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2334,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2603,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 927,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1787559548744,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2273,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1998,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 744,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1787645863171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2874,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3012,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1044,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1787732253802,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2513,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2621,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 986,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1787830081245,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2778,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3081,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1159,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1787918210812,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2528,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2802,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1016,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1787991356953,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2609,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2856,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1015,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788077783806,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2763,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2837,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1065,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788164505948,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2518,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2574,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1005,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788250824391,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2730,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2766,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 902,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788337182438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2594,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2830,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1066,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788423587188,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1865,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2187,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 802,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788509958003,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2734,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2820,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1120,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788596190800,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2572,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2812,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1104,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788682600612,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2633,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2937,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1135,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788769312524,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2562,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2865,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1008,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788855580386,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2377,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2218,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 841,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1788941952783,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2846,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3443,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1196,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789028379301,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2804,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3097,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1132,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789114741153,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1612,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1390,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 505,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789200981423,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2637,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2833,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1070,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789287432080,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2195,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2064,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 770,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789374122595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2949,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3096,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1147,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789460374691,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2887,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3067,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1144,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789546787015,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2704,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2948,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1134,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789633249125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2833,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3051,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1161,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789719530558,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 3541,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3093,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1157,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789805808282,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2247,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2364,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 963,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789892261384,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2743,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2902,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1095,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1789978918863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2744,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2931,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1139,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1790065180626,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2649,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2882,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1070,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1790151575743,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2553,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2578,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1046,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "215eae25492d23f995a793d0aa5d24868bd32280",
          "message": "feat!: rename query/queryWithParams to sql/sqlWithParams; query becomes async (#58)\n\n* docs: add active query management and async queries to v0.8.0 notes\n\n#53 (listActiveQueries/cancelActiveQuery) has merged to trunk since\nv0.8.0's release notes were first written, and #56 (queryAsync/\nqueryAsyncWithParams) is expected to merge before release. Both are\npurely additive, so the compatibility statement is unchanged.\n\n* Update release notes for v0.8.0\n\nAdded documentation for asynchronous query execution and active query management features.\n\n* docs: address review comments on v0.8.0 release notes\n\n- Move the AsyncQuery-handle paragraph (status/waitForCompletion/cancel)\n  back under Async Queries; it was left stranded under Active Query\n  Management by a later reordering of the two sections.\n- Reword \"Public API unchanged\" to \"Additive, backward-compatible\n  change\" -- new public methods were added, so the API did change,\n  just without breaking anything existing.\n\n* feat!: rename query/queryWithParams to sql/sqlWithParams; queryAsync becomes query\n\nMatches the breaking-rename pattern already shipped in the dotnet, js,\nand python SDKs: query()/queryWithParams() now submit SQL for\nasynchronous execution and return an AsyncQuery handle, and the\nprevious synchronous, streaming behavior moves to new sql()/\nsqlWithParams() methods.\n\n- SpiceClient.query(String) -> SpiceClient.sql(String)\n- SpiceClient.queryWithParams(String, Object...) -> SpiceClient.sqlWithParams(String, Object...)\n- SpiceClient.queryAsync(String) -> SpiceClient.query(String)\n- SpiceClient.queryAsyncWithParams(String, Object...) -> SpiceClient.queryWithParams(String, Object...)\n\nUpdates every call site and cross-reference in src/main, src/test,\nREADME.md, and docs/parameterized_queries.md. Historical release notes\n(v0.5.0.md, v0.6.0.md) are left untouched since they accurately\ndocument what those versions actually shipped at the time.\n\nFull test suite passes unchanged in behavior -- this is a pure rename,\nno logic changes.\n\n* docs: document query/queryWithParams -> sql/sqlWithParams as breaking\n\nReplaces the \"Additive, backward-compatible change\" compatibility\nstatement, which the rename in the previous commit made false, with an\nactual Breaking Changes section describing it: query()/queryWithParams()\nnow submit for asynchronous execution and return an AsyncQuery handle;\nthe previous synchronous, streaming behavior moved to sql()/\nsqlWithParams(). Also fixes two now-stale sync-path cross-references\n(Nsql and Async Queries sections) that still said query()/\nqueryWithParams() where they meant the new sql()/sqlWithParams().\n\n* build: excuse query/queryWithParams from the japicmp compatibility gate\n\nThe gate correctly caught the intentional breaking change: query()'s\nreturn type changed from FlightStream to AsyncQuery, and\nqueryWithParams()'s from ArrowReader to AsyncQuery, since both now\nsubmit for asynchronous execution instead of streaming results\ndirectly. Documented, scoped exclusions for exactly these two methods\nkeep the gate meaningful for catching any other, unintended breaking\nchange in this or a future release.\n\nVerified locally with the exact CI command (mvn checkstyle:check\njapicmp:cmp) -- BUILD SUCCESS, and the generated report confirms\nSpiceClient is otherwise fully binary- and source-compatible with the\npublished 0.7.0.",
          "timestamp": "2026-08-22T00:29:10Z",
          "url": "https://github.com/spiceai/spice-java/commit/215eae25492d23f995a793d0aa5d24868bd32280"
        },
        "date": 1790238044874,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2650,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2898,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1187,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1790324394292,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2607,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2740,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1066,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1790410702107,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2721,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2909,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1118,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1790497082660,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2667,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2949,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1134,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1790583989374,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2795,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2913,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1115,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1790670045624,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2152,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2180,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1029,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1790756443323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2521,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2765,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1103,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1790842879446,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1967,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1916,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 713,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1790929184803,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2595,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2877,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1105,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791015523953,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2693,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2992,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1137,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791108675887,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2776,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2916,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1099,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791188945931,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1915,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2077,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 776,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791274791136,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2632,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2953,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1132,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791361280458,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2712,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2666,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1063,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791447734438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2700,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2988,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1133,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791534125482,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2326,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2069,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 845,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791620301166,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1470,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1415,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 551,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791706729623,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2768,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3046,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1152,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791794072483,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2718,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3008,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1149,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791879873689,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2707,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2423,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1101,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1791965979779,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2809,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2228,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 852,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1792052386017,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2946,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3188,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1146,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1792138721163,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2091,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2222,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 756,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1792224945805,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2410,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2177,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 851,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1792311397412,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2763,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3032,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1149,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c4085b5e3f5546a0c65e70edae3ca5be98ebde80",
          "message": "chore(deps): bump the maven group across 1 directory with 3 updates (#59)\n\nBumps the maven group with 3 updates in the / directory: [org.bouncycastle:bcprov-jdk18on](https://github.com/bcgit/bc-java), [org.bouncycastle:bcpkix-jdk18on](https://github.com/bcgit/bc-java) and [io.netty:netty-transport-native-epoll](https://github.com/netty/netty).\n\n\nUpdates `org.bouncycastle:bcprov-jdk18on` from 1.80 to 1.85\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `org.bouncycastle:bcpkix-jdk18on` from 1.80 to 1.84\n- [Changelog](https://github.com/bcgit/bc-java/blob/main/docs/releasenotes.md)\n- [Commits](https://github.com/bcgit/bc-java/commits)\n\nUpdates `io.netty:netty-transport-native-epoll` from 4.1.130.Final to 4.1.135.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.130.Final...netty-4.1.135.Final)\n\n---\nupdated-dependencies:\n- dependency-name: org.bouncycastle:bcprov-jdk18on\n  dependency-version: '1.85'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: org.bouncycastle:bcpkix-jdk18on\n  dependency-version: '1.84'\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-transport-native-epoll\n  dependency-version: 4.1.135.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-24T15:44:04Z",
          "url": "https://github.com/spiceai/spice-java/commit/c4085b5e3f5546a0c65e70edae3ca5be98ebde80"
        },
        "date": 1792398199582,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1519,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1512,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 597,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "77659507409a19b99725f88c218a7a3bc1b16c06",
          "message": "fix: accept plain API keys for API-key-secured OSS runtimes (#60)\n\n* fix: accept plain API keys for API-key-secured OSS runtimes\n\n* fix: don't re-prepare a cached statement after a rejected Bearer API key",
          "timestamp": "2026-10-20T01:34:30Z",
          "url": "https://github.com/spiceai/spice-java/commit/77659507409a19b99725f88c218a7a3bc1b16c06"
        },
        "date": 1792484330117,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2838,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2961,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1172,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "77659507409a19b99725f88c218a7a3bc1b16c06",
          "message": "fix: accept plain API keys for API-key-secured OSS runtimes (#60)\n\n* fix: accept plain API keys for API-key-secured OSS runtimes\n\n* fix: don't re-prepare a cached statement after a rejected Bearer API key",
          "timestamp": "2026-10-20T01:34:30Z",
          "url": "https://github.com/spiceai/spice-java/commit/77659507409a19b99725f88c218a7a3bc1b16c06"
        },
        "date": 1792570698989,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2902,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3179,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1091,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "77659507409a19b99725f88c218a7a3bc1b16c06",
          "message": "fix: accept plain API keys for API-key-secured OSS runtimes (#60)\n\n* fix: accept plain API keys for API-key-secured OSS runtimes\n\n* fix: don't re-prepare a cached statement after a rejected Bearer API key",
          "timestamp": "2026-10-20T01:34:30Z",
          "url": "https://github.com/spiceai/spice-java/commit/77659507409a19b99725f88c218a7a3bc1b16c06"
        },
        "date": 1792657128718,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2511,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2799,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1078,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack.eadie0@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dd8fa899cf50bd20e034fdfdb6b7afac2520d0a2",
          "message": "release: prepare v0.8.1 (#61)\n\n* release: prepare v0.8.1\n\n* docs: describe the API key change as fewer restrictions for self-managed runtimes\n\n* docs: say Bearer auth depends on the key format, not the runtime\n\n* docs: simplify the API key release note\n\n* docs: rename the API key release note heading",
          "timestamp": "2026-10-22T15:34:28Z",
          "url": "https://github.com/spiceai/spice-java/commit/dd8fa899cf50bd20e034fdfdb6b7afac2520d0a2"
        },
        "date": 1792743501114,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1935,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2044,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 831,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack.eadie0@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dd8fa899cf50bd20e034fdfdb6b7afac2520d0a2",
          "message": "release: prepare v0.8.1 (#61)\n\n* release: prepare v0.8.1\n\n* docs: describe the API key change as fewer restrictions for self-managed runtimes\n\n* docs: say Bearer auth depends on the key format, not the runtime\n\n* docs: simplify the API key release note\n\n* docs: rename the API key release note heading",
          "timestamp": "2026-10-22T15:34:28Z",
          "url": "https://github.com/spiceai/spice-java/commit/dd8fa899cf50bd20e034fdfdb6b7afac2520d0a2"
        },
        "date": 1792829796522,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2709,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2912,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1101,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack.eadie0@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dd8fa899cf50bd20e034fdfdb6b7afac2520d0a2",
          "message": "release: prepare v0.8.1 (#61)\n\n* release: prepare v0.8.1\n\n* docs: describe the API key change as fewer restrictions for self-managed runtimes\n\n* docs: say Bearer auth depends on the key format, not the runtime\n\n* docs: simplify the API key release note\n\n* docs: rename the API key release note heading",
          "timestamp": "2026-10-22T15:34:28Z",
          "url": "https://github.com/spiceai/spice-java/commit/dd8fa899cf50bd20e034fdfdb6b7afac2520d0a2"
        },
        "date": 1792916205452,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2533,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2734,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1044,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack.eadie0@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "dd8fa899cf50bd20e034fdfdb6b7afac2520d0a2",
          "message": "release: prepare v0.8.1 (#61)\n\n* release: prepare v0.8.1\n\n* docs: describe the API key change as fewer restrictions for self-managed runtimes\n\n* docs: say Bearer auth depends on the key format, not the runtime\n\n* docs: simplify the API key release note\n\n* docs: rename the API key release note heading",
          "timestamp": "2026-10-22T15:34:28Z",
          "url": "https://github.com/spiceai/spice-java/commit/dd8fa899cf50bd20e034fdfdb6b7afac2520d0a2"
        },
        "date": 1793003086293,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2748,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2986,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1115,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5b22daa06d4e8e1c37b5a8d12b3e063d1ee2ac78",
          "message": "chore(deps): bump the maven group across 1 directory with 4 updates (#63)\n\nBumps the maven group with 4 updates in the / directory: [io.netty:netty-handler](https://github.com/netty/netty), [io.netty:netty-codec](https://github.com/netty/netty), [io.netty:netty-codec-http](https://github.com/netty/netty) and [io.netty:netty-codec-http2](https://github.com/netty/netty).\n\n\nUpdates `io.netty:netty-handler` from 4.1.135.Final to 4.1.137.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.135.Final...netty-4.1.137.Final)\n\nUpdates `io.netty:netty-codec` from 4.1.135.Final to 4.1.137.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.135.Final...netty-4.1.137.Final)\n\nUpdates `io.netty:netty-codec-http` from 4.1.135.Final to 4.1.137.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.135.Final...netty-4.1.137.Final)\n\nUpdates `io.netty:netty-codec-http2` from 4.1.135.Final to 4.1.137.Final\n- [Release notes](https://github.com/netty/netty/releases)\n- [Commits](https://github.com/netty/netty/compare/netty-4.1.135.Final...netty-4.1.137.Final)\n\n---\nupdated-dependencies:\n- dependency-name: io.netty:netty-handler\n  dependency-version: 4.1.137.Final\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-codec\n  dependency-version: 4.1.137.Final\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-codec-http\n  dependency-version: 4.1.137.Final\n  dependency-type: direct:production\n  dependency-group: maven\n- dependency-name: io.netty:netty-codec-http2\n  dependency-version: 4.1.137.Final\n  dependency-type: direct:production\n  dependency-group: maven\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-26T20:38:12Z",
          "url": "https://github.com/spiceai/spice-java/commit/5b22daa06d4e8e1c37b5a8d12b3e063d1ee2ac78"
        },
        "date": 1793089172402,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2715,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2899,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1102,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793175278535,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1730,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1702,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 637,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793261680210,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1974,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2095,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 736,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793348047483,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1917,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1956,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 858,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793434248398,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2550,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2791,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1115,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793520652329,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2890,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2906,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1092,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793607229698,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1972,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2102,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 808,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793693584104,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1665,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1571,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 701,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793779976350,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2619,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2803,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1127,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793866433400,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1444,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1500,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 527,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1793952779843,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2524,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2455,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 938,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Viktor Yershov",
            "username": "krinart",
            "email": "viktor@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b6067c49f5c53ff3b87306cf83158766517cfd14",
          "message": "build: bump central-publishing-maven-plugin to 0.12.0 (#65)\n\n* build: bump central-publishing-maven-plugin to 0.12.0\n\n* build: drop plugin version comment",
          "timestamp": "2026-10-27T20:13:37Z",
          "url": "https://github.com/spiceai/spice-java/commit/b6067c49f5c53ff3b87306cf83158766517cfd14"
        },
        "date": 1794039054663,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2741,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2731,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1005,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794125463219,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2767,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2732,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1100,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794212112713,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1636,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1539,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 589,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794298381721,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2942,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2996,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1126,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794384758356,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2543,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2529,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1140,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794471172125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2509,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2583,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 863,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794557543112,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1992,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1913,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 818,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794643817306,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2797,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2410,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 891,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794730281532,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2528,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2791,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1171,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794817541586,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2068,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2012,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 728,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "71b8afd102efd91144a140981c12c88de939133e",
          "message": "fix: timestamp parameters: overflow checks, honour timezone, java.time types, no leak on bind failure (#67)\n\n* fix: timestamp params: range checks, honour timezone, java.time types, no leak on bind failure\n\n* docs: timestamp parameter encoding rules\n\n* fix: address review: timestampTz naming (null-safe overloads), empty tz is naive, Arrow offset form for fixed zones\n\n* fix: null OffsetDateTime/ZonedDateTime binds typed NULL\n\n* fix: normalize fixed-offset zones in Param.timestamp, accept EST/MST/HST aliases",
          "timestamp": "2026-11-07T22:14:14Z",
          "url": "https://github.com/spiceai/spice-java/commit/71b8afd102efd91144a140981c12c88de939133e"
        },
        "date": 1794903146833,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2760,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2906,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1076,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f6a59b3bb32c5bb2e211f22f8849a0d058cbb459",
          "message": "fix: fail closed on unrecognised Flight schemes and encode refreshDataset names (#71)\n\n* fix: fail closed on unrecognised Flight schemes and encode refreshDataset names\n\nFlight TLS was selected only for the exact lower-case schemes \"https\" and\n\"grpc+tls\"; every other scheme (HTTPS://, GRPC+TLS://, grpcs://, ...) was\nsilently dialled in plaintext, sending the API key and queries unencrypted,\nwhile HTTP calls to the same HTTPS:// address still used TLS. Schemes are now\nmatched case-insensitively against an allowlist and anything else is rejected\nwith IllegalArgumentException. An https address without a port now keeps its\nhost (it previously resolved to \"null\"), and an address without a valid host\nis rejected.\n\nrefreshDataset spliced the dataset name into the request path unescaped, so a\nname containing '/', '?', '#' or '..' could steer the authenticated POST to\nanother route. The name is now percent-encoded as a single path segment, and\n\".\" and \"..\" are rejected, matching the guard on cancelActiveQuery.\n\nAlso corrects the OWASP suppression note for CVE-2026-25087: it is an Arrow\nC++ bug (fixed in C++ 23.0.1), a false positive for Arrow Java, and the\nsuppression is now scoped to org.apache.arrow Maven artifacts.\n\n* fix: reject separators in refreshDataset names; prove upper-case TLS schemes handshake\n\nPercent-encoding '/' is not enough: a server or proxy that decodes the path\nbefore routing turns \"orders%2Fcdc\" back into \"orders/cdc\" and sends the\nauthenticated POST to another write route (/v1/datasets/{name}/cdc). Dataset\nnames containing '/', '\\' or '%' are now rejected before any request; '%' so a\nsecond decode cannot produce a separator either.\n\nReplace the builder-only upper-case scheme test with MtlsTest\ntestUpperCaseTlsSchemesUseTls, which runs queries over HTTPS://, GRPC+TLS://\nand Grpc+Tls:// against a TLS-only server, so a plaintext fallback fails it.\n\n* fix: reject refreshDataset names with unpaired surrogates; test the constructor's scheme check\n\nURLEncoder replaces an unpaired UTF-16 surrogate with '?', so \"orders_\\uD800\"\nwas sent as \"orders_%3F\" and refreshed a different dataset. Names that UTF-8\ncannot encode are now rejected before any request.\n\nAdd a direct-constructor test for unsupported Flight schemes: the constructor's\ncheck is the only one on the public constructors and on a builder whose default\naddress comes from SPICE_FLIGHT_URL.\n\n* test: don't print SpiceClient's default toString() in a failure message",
          "timestamp": "2026-11-17T20:20:58Z",
          "url": "https://github.com/spiceai/spice-java/commit/f6a59b3bb32c5bb2e211f22f8849a0d058cbb459"
        },
        "date": 1794989561341,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1721,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1726,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 643,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f6a59b3bb32c5bb2e211f22f8849a0d058cbb459",
          "message": "fix: fail closed on unrecognised Flight schemes and encode refreshDataset names (#71)\n\n* fix: fail closed on unrecognised Flight schemes and encode refreshDataset names\n\nFlight TLS was selected only for the exact lower-case schemes \"https\" and\n\"grpc+tls\"; every other scheme (HTTPS://, GRPC+TLS://, grpcs://, ...) was\nsilently dialled in plaintext, sending the API key and queries unencrypted,\nwhile HTTP calls to the same HTTPS:// address still used TLS. Schemes are now\nmatched case-insensitively against an allowlist and anything else is rejected\nwith IllegalArgumentException. An https address without a port now keeps its\nhost (it previously resolved to \"null\"), and an address without a valid host\nis rejected.\n\nrefreshDataset spliced the dataset name into the request path unescaped, so a\nname containing '/', '?', '#' or '..' could steer the authenticated POST to\nanother route. The name is now percent-encoded as a single path segment, and\n\".\" and \"..\" are rejected, matching the guard on cancelActiveQuery.\n\nAlso corrects the OWASP suppression note for CVE-2026-25087: it is an Arrow\nC++ bug (fixed in C++ 23.0.1), a false positive for Arrow Java, and the\nsuppression is now scoped to org.apache.arrow Maven artifacts.\n\n* fix: reject separators in refreshDataset names; prove upper-case TLS schemes handshake\n\nPercent-encoding '/' is not enough: a server or proxy that decodes the path\nbefore routing turns \"orders%2Fcdc\" back into \"orders/cdc\" and sends the\nauthenticated POST to another write route (/v1/datasets/{name}/cdc). Dataset\nnames containing '/', '\\' or '%' are now rejected before any request; '%' so a\nsecond decode cannot produce a separator either.\n\nReplace the builder-only upper-case scheme test with MtlsTest\ntestUpperCaseTlsSchemesUseTls, which runs queries over HTTPS://, GRPC+TLS://\nand Grpc+Tls:// against a TLS-only server, so a plaintext fallback fails it.\n\n* fix: reject refreshDataset names with unpaired surrogates; test the constructor's scheme check\n\nURLEncoder replaces an unpaired UTF-16 surrogate with '?', so \"orders_\\uD800\"\nwas sent as \"orders_%3F\" and refreshed a different dataset. Names that UTF-8\ncannot encode are now rejected before any request.\n\nAdd a direct-constructor test for unsupported Flight schemes: the constructor's\ncheck is the only one on the public constructors and on a builder whose default\naddress comes from SPICE_FLIGHT_URL.\n\n* test: don't print SpiceClient's default toString() in a failure message",
          "timestamp": "2026-11-17T20:20:58Z",
          "url": "https://github.com/spiceai/spice-java/commit/f6a59b3bb32c5bb2e211f22f8849a0d058cbb459"
        },
        "date": 1795075964462,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2803,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2585,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1201,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f6a59b3bb32c5bb2e211f22f8849a0d058cbb459",
          "message": "fix: fail closed on unrecognised Flight schemes and encode refreshDataset names (#71)\n\n* fix: fail closed on unrecognised Flight schemes and encode refreshDataset names\n\nFlight TLS was selected only for the exact lower-case schemes \"https\" and\n\"grpc+tls\"; every other scheme (HTTPS://, GRPC+TLS://, grpcs://, ...) was\nsilently dialled in plaintext, sending the API key and queries unencrypted,\nwhile HTTP calls to the same HTTPS:// address still used TLS. Schemes are now\nmatched case-insensitively against an allowlist and anything else is rejected\nwith IllegalArgumentException. An https address without a port now keeps its\nhost (it previously resolved to \"null\"), and an address without a valid host\nis rejected.\n\nrefreshDataset spliced the dataset name into the request path unescaped, so a\nname containing '/', '?', '#' or '..' could steer the authenticated POST to\nanother route. The name is now percent-encoded as a single path segment, and\n\".\" and \"..\" are rejected, matching the guard on cancelActiveQuery.\n\nAlso corrects the OWASP suppression note for CVE-2026-25087: it is an Arrow\nC++ bug (fixed in C++ 23.0.1), a false positive for Arrow Java, and the\nsuppression is now scoped to org.apache.arrow Maven artifacts.\n\n* fix: reject separators in refreshDataset names; prove upper-case TLS schemes handshake\n\nPercent-encoding '/' is not enough: a server or proxy that decodes the path\nbefore routing turns \"orders%2Fcdc\" back into \"orders/cdc\" and sends the\nauthenticated POST to another write route (/v1/datasets/{name}/cdc). Dataset\nnames containing '/', '\\' or '%' are now rejected before any request; '%' so a\nsecond decode cannot produce a separator either.\n\nReplace the builder-only upper-case scheme test with MtlsTest\ntestUpperCaseTlsSchemesUseTls, which runs queries over HTTPS://, GRPC+TLS://\nand Grpc+Tls:// against a TLS-only server, so a plaintext fallback fails it.\n\n* fix: reject refreshDataset names with unpaired surrogates; test the constructor's scheme check\n\nURLEncoder replaces an unpaired UTF-16 surrogate with '?', so \"orders_\\uD800\"\nwas sent as \"orders_%3F\" and refreshed a different dataset. Names that UTF-8\ncannot encode are now rejected before any request.\n\nAdd a direct-constructor test for unsupported Flight schemes: the constructor's\ncheck is the only one on the public constructors and on a builder whose default\naddress comes from SPICE_FLIGHT_URL.\n\n* test: don't print SpiceClient's default toString() in a failure message",
          "timestamp": "2026-11-17T20:20:58Z",
          "url": "https://github.com/spiceai/spice-java/commit/f6a59b3bb32c5bb2e211f22f8849a0d058cbb459"
        },
        "date": 1795162353757,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2896,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3073,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1086,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Luke Kim",
            "username": "lukekim",
            "email": "80174+lukekim@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f6a59b3bb32c5bb2e211f22f8849a0d058cbb459",
          "message": "fix: fail closed on unrecognised Flight schemes and encode refreshDataset names (#71)\n\n* fix: fail closed on unrecognised Flight schemes and encode refreshDataset names\n\nFlight TLS was selected only for the exact lower-case schemes \"https\" and\n\"grpc+tls\"; every other scheme (HTTPS://, GRPC+TLS://, grpcs://, ...) was\nsilently dialled in plaintext, sending the API key and queries unencrypted,\nwhile HTTP calls to the same HTTPS:// address still used TLS. Schemes are now\nmatched case-insensitively against an allowlist and anything else is rejected\nwith IllegalArgumentException. An https address without a port now keeps its\nhost (it previously resolved to \"null\"), and an address without a valid host\nis rejected.\n\nrefreshDataset spliced the dataset name into the request path unescaped, so a\nname containing '/', '?', '#' or '..' could steer the authenticated POST to\nanother route. The name is now percent-encoded as a single path segment, and\n\".\" and \"..\" are rejected, matching the guard on cancelActiveQuery.\n\nAlso corrects the OWASP suppression note for CVE-2026-25087: it is an Arrow\nC++ bug (fixed in C++ 23.0.1), a false positive for Arrow Java, and the\nsuppression is now scoped to org.apache.arrow Maven artifacts.\n\n* fix: reject separators in refreshDataset names; prove upper-case TLS schemes handshake\n\nPercent-encoding '/' is not enough: a server or proxy that decodes the path\nbefore routing turns \"orders%2Fcdc\" back into \"orders/cdc\" and sends the\nauthenticated POST to another write route (/v1/datasets/{name}/cdc). Dataset\nnames containing '/', '\\' or '%' are now rejected before any request; '%' so a\nsecond decode cannot produce a separator either.\n\nReplace the builder-only upper-case scheme test with MtlsTest\ntestUpperCaseTlsSchemesUseTls, which runs queries over HTTPS://, GRPC+TLS://\nand Grpc+Tls:// against a TLS-only server, so a plaintext fallback fails it.\n\n* fix: reject refreshDataset names with unpaired surrogates; test the constructor's scheme check\n\nURLEncoder replaces an unpaired UTF-16 surrogate with '?', so \"orders_\\uD800\"\nwas sent as \"orders_%3F\" and refreshed a different dataset. Names that UTF-8\ncannot encode are now rejected before any request.\n\nAdd a direct-constructor test for unsupported Flight schemes: the constructor's\ncheck is the only one on the public constructors and on a builder whose default\naddress comes from SPICE_FLIGHT_URL.\n\n* test: don't print SpiceClient's default toString() in a failure message",
          "timestamp": "2026-11-17T20:20:58Z",
          "url": "https://github.com/spiceai/spice-java/commit/f6a59b3bb32c5bb2e211f22f8849a0d058cbb459"
        },
        "date": 1795248648960,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2597,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2627,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 921,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1795335108688,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1981,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1687,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 690,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1795421669565,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2502,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2526,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 859,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1795594378808,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1886,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1707,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 625,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1795680748314,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2197,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2053,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 786,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1795767142319,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2075,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1973,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 879,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1795853460524,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2709,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2892,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1236,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1795939917033,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1979,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2013,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 895,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1796026497517,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1817,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1881,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 872,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1796112998649,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2260,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2041,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 767,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587",
          "message": "fix: bind decimal256, negative-scale, and explicit-scale decimal parameters (#70)\n\n* fix: bind decimal256 parameters, negative-scale BigDecimals, and explicit decimal scales\n\nsqlWithParams threw for three kinds of decimal parameter before sending\nthe query:\n\n- Param.decimal256(...) and any inferred BigDecimal past 38 digits:\n  only DecimalVector was written, so Decimal256Vector fell through to\n  \"Unsupported vector type\".\n- A BigDecimal with a negative scale, such as 1E+2 or any\n  stripTrailingZeros() result: inference clamped the scale to 0 but the\n  value was written at -2, which Arrow rejects.\n- Param.decimal128/decimal256 with a scale wider than the value's\n  (1.5 at scale 2): Arrow requires the scales to match exactly.\n\nRescale each value to its column's scale without rounding, write\nDecimal256Vector, and reject values that would round or overflow the\nprecision (and inferred values past 76 digits) with an\nIllegalArgumentException naming the value and type.\n\n* fix: reject an oversized decimal parameter by its digit count, before rescaling it\n\nA compact value such as 1E+2147483647 made inference throw ArithmeticException,\nand an explicit Param.decimal128(1E+100000000, 38, 0) expanded a 100-million-digit\nvalue before the precision check. Both now compute the needed digits with long\narithmetic first, and the messages print the compact form of the value.\n\n* fix: refuse a decimal whose explicit scale drops more digits than it has, before rescaling\n\nParam.decimal128(1E-100000000, 38, 0) divided by a 100-million-digit power of ten\nbefore it reported the fractional digits. A nonzero value that loses at least\nas many digits as its precision cannot fit, so it is refused at once.\n\n---------\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-11-21T19:40:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/9dcbf4bb8b5d79f4fae920b1516fb512d2e7a587"
        },
        "date": 1796199362121,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2777,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2847,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1042,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796285784883,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2853,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3056,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1092,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796371950826,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2112,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1823,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 875,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796458278190,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2718,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2840,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1111,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796544697478,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2615,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2792,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1031,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796631262482,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2603,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2600,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 895,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796717544600,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2955,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2649,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 949,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796804094429,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2752,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2844,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1051,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796890483056,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1797,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1687,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 592,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1796976861182,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2749,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2699,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1024,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1797063212379,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2102,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2112,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 877,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1797408848553,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2276,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2222,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 806,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4167f173008d22004e07cb4da315c8f9375c1476",
          "message": "build: lock Maven dependencies with maven-lockfile (#72)\n\n* build: lock Maven dependencies with maven-lockfile\n\nAdd lockfile.json (maven-lockfile 5.19.0, format v2) for the SDK and for\nci/consumer-tls-smoke. The validate goal runs in the validate phase, so\nevery Maven build fails when a dependency, plugin or checksum changes\nwithout a lock update. Pin Maven's default lifecycle plugins so the lock\ndoes not change with the Maven version.\n\n* build: run the lock check on JDK 17+ only; do not lock the consumer smoke\n\nmaven-lockfile 5.19.0 needs JDK 17, and Maven 3.9.15 refuses to run it\non JDK 11, so the plugin is in a profile that activates on JDK 17 or\nlater. The JDK 11 build still compiles and tests.\n\nci/consumer-tls-smoke resolves the SDK jar that the same CI job builds.\nvalidate hashes local artifacts, and that jar is not byte-equal to the\npublished jar, so a checksum lock cannot hold there. The SDK lock file\nalready covers the dependency tree that the consumer gets.",
          "timestamp": "2026-12-03T04:43:01Z",
          "url": "https://github.com/spiceai/spice-java/commit/4167f173008d22004e07cb4da315c8f9375c1476"
        },
        "date": 1797495099290,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2065,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2059,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 862,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0615db73063a31d676ffb710f212d5c687d3f85e",
          "message": "fix: bind Param.float16 and Param.fixedSizeBinary instead of rejecting them (#73)\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-12-17T23:12:39Z",
          "url": "https://github.com/spiceai/spice-java/commit/0615db73063a31d676ffb710f212d5c687d3f85e"
        },
        "date": 1797581451575,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2599,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2717,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1037,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0615db73063a31d676ffb710f212d5c687d3f85e",
          "message": "fix: bind Param.float16 and Param.fixedSizeBinary instead of rejecting them (#73)\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-12-17T23:12:39Z",
          "url": "https://github.com/spiceai/spice-java/commit/0615db73063a31d676ffb710f212d5c687d3f85e"
        },
        "date": 1797667791608,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2786,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 3050,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1155,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0615db73063a31d676ffb710f212d5c687d3f85e",
          "message": "fix: bind Param.float16 and Param.fixedSizeBinary instead of rejecting them (#73)\n\nCo-authored-by: Emma Spice <emma@EmmasMacStudio.localdomain>",
          "timestamp": "2026-12-17T23:12:39Z",
          "url": "https://github.com/spiceai/spice-java/commit/0615db73063a31d676ffb710f212d5c687d3f85e"
        },
        "date": 1797754214934,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2296,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2106,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 833,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7d73071929e00584704e819c2f73b1c89121a9cc",
          "message": "Move demo dataset references to the new public bucket (#74)\n\n* Move demo dataset references to the new public bucket\n\n* Load only the 2024 taxi data from the new bucket\n\nIn the new bucket, taxi_trips/ also holds 2025 data and a sample file. The old taxi_trips/2024/ path held only 2024 data (2.96M rows).",
          "timestamp": "2026-12-20T23:18:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/7d73071929e00584704e819c2f73b1c89121a9cc"
        },
        "date": 1797840817721,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2789,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2892,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1207,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7d73071929e00584704e819c2f73b1c89121a9cc",
          "message": "Move demo dataset references to the new public bucket (#74)\n\n* Move demo dataset references to the new public bucket\n\n* Load only the 2024 taxi data from the new bucket\n\nIn the new bucket, taxi_trips/ also holds 2025 data and a sample file. The old taxi_trips/2024/ path held only 2024 data (2.96M rows).",
          "timestamp": "2026-12-20T23:18:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/7d73071929e00584704e819c2f73b1c89121a9cc"
        },
        "date": 1797927087403,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2872,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2937,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1166,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7d73071929e00584704e819c2f73b1c89121a9cc",
          "message": "Move demo dataset references to the new public bucket (#74)\n\n* Move demo dataset references to the new public bucket\n\n* Load only the 2024 taxi data from the new bucket\n\nIn the new bucket, taxi_trips/ also holds 2025 data and a sample file. The old taxi_trips/2024/ path held only 2024 data (2.96M rows).",
          "timestamp": "2026-12-20T23:18:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/7d73071929e00584704e819c2f73b1c89121a9cc"
        },
        "date": 1798013512126,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2620,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2863,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1119,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7d73071929e00584704e819c2f73b1c89121a9cc",
          "message": "Move demo dataset references to the new public bucket (#74)\n\n* Move demo dataset references to the new public bucket\n\n* Load only the 2024 taxi data from the new bucket\n\nIn the new bucket, taxi_trips/ also holds 2025 data and a sample file. The old taxi_trips/2024/ path held only 2024 data (2.96M rows).",
          "timestamp": "2026-12-20T23:18:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/7d73071929e00584704e819c2f73b1c89121a9cc"
        },
        "date": 1798099899386,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2646,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2865,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1081,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Jack Eadie",
            "username": "Jeadie",
            "email": "jack@spice.ai"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7d73071929e00584704e819c2f73b1c89121a9cc",
          "message": "Move demo dataset references to the new public bucket (#74)\n\n* Move demo dataset references to the new public bucket\n\n* Load only the 2024 taxi data from the new bucket\n\nIn the new bucket, taxi_trips/ also holds 2025 data and a sample file. The old taxi_trips/2024/ path held only 2024 data (2.96M rows).",
          "timestamp": "2026-12-20T23:18:48Z",
          "url": "https://github.com/spiceai/spice-java/commit/7d73071929e00584704e819c2f73b1c89121a9cc"
        },
        "date": 1798186279601,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 1945,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2051,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 876,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3fc832be7fdba99e5ad6fec95c14bcbf12f6a6ad",
          "message": "fix: keep the HTTP address's path on every HTTP call (#82)\n\n* fix: keep the HTTP address's path on every HTTP call\n\nisHealthy, isReady, runtimeStatus, search, listActiveQueries,\ncancelActiveQuery and nsql resolved their endpoint against the HTTP address,\nwhich replaces any path the address carries. A runtime served under a path\nprefix got its requests at the root. refreshDataset already kept the path.\nAll of them now build the URI the same way.\n\n* fix: reject an HTTP address without a host when building an endpoint",
          "timestamp": "2026-12-27T05:44:43Z",
          "url": "https://github.com/spiceai/spice-java/commit/3fc832be7fdba99e5ad6fec95c14bcbf12f6a6ad"
        },
        "date": 1798359042247,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2186,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2233,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 750,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "04adbe5103a12bb57fe6ff84bcfb54844f92f882",
          "message": "fix: reject a date parameter outside its Arrow type's range (#84)\n\nA LocalDate beyond the signed 32-bit day count of a date32 (such as LocalDate.MAX used as an open upper bound) was narrowed with an int cast and bound as a different date. A date64 beyond the 64-bit millisecond range surfaced a bare ArithmeticException. Both now throw IllegalArgumentException naming the range.",
          "timestamp": "2026-12-28T03:59:54Z",
          "url": "https://github.com/spiceai/spice-java/commit/04adbe5103a12bb57fe6ff84bcfb54844f92f882"
        },
        "date": 1798445578264,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2197,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2096,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 764,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e332d2a22e661575635c9df0cbbc5461f10a70f5",
          "message": "fix: reject a float, double or BigDecimal parameter that is not its Arrow integer type's value (#89)",
          "timestamp": "2026-12-29T06:07:50Z",
          "url": "https://github.com/spiceai/spice-java/commit/e332d2a22e661575635c9df0cbbc5461f10a70f5"
        },
        "date": 1798531927885,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 3077,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2953,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 1120,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b7933dca60b680da9c0aacce5b22d3cc8cd7c5eb",
          "message": "fix: refuse a parameter type Arrow does not define before sending it (#94)\n\nParam.of(value, type) took any ArrowType. A Time with the wrong bit width\nfor its unit, or a Decimal with a precision, scale or bit width Arrow does\nnot define, was bound into a vector of a different layout and sent; the\nquery then failed with a stream reset or a runtime error that did not name\nthe parameter. A missing unit or a FixedSizeBinary of width 0 failed with\na NullPointerException or ArithmeticException.\n\ncreateParameterRoot now checks an explicit type first and throws an\nIllegalArgumentException that names the parameter.",
          "timestamp": "2026-12-30T04:12:58Z",
          "url": "https://github.com/spiceai/spice-java/commit/b7933dca60b680da9c0aacce5b22d3cc8cd7c5eb"
        },
        "date": 1798618300691,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2026,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 1707,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 855,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "831611892e032f13f8fa07f9e301af1e426190c0",
          "message": "fix: send sample_data_enabled=false with an NSQL request so older runtimes do not sample data (#98)",
          "timestamp": "2026-12-31T05:33:12Z",
          "url": "https://github.com/spiceai/spice-java/commit/831611892e032f13f8fa07f9e301af1e426190c0"
        },
        "date": 1798704696497,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2692,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2629,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 983,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "831611892e032f13f8fa07f9e301af1e426190c0",
          "message": "fix: send sample_data_enabled=false with an NSQL request so older runtimes do not sample data (#98)",
          "timestamp": "2026-12-31T05:33:12Z",
          "url": "https://github.com/spiceai/spice-java/commit/831611892e032f13f8fa07f9e301af1e426190c0"
        },
        "date": 1798791104282,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2058,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2074,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 787,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Emma",
            "username": "spiceemma",
            "email": "98318442+spiceemma@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3629b6f17b20675357ff2b7c14fe2c84482ea1db",
          "message": "fix: reject an array or an object without toString() bound as a string parameter (#99)\n\nA value given an Arrow string type was bound as value.toString(), so a\nbyte[] went out as its class name and identity hash (\"[B@a63643e\").",
          "timestamp": "2027-01-02T02:41:54Z",
          "url": "https://github.com/spiceai/spice-java/commit/3629b6f17b20675357ff2b7c14fe2c84482ea1db"
        },
        "date": 1798877402011,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "queryWithParams cached p50",
            "value": 2233,
            "unit": "us"
          },
          {
            "name": "queryWithParams uncached p50",
            "value": 2116,
            "unit": "us"
          },
          {
            "name": "sql() p50",
            "value": 882,
            "unit": "us"
          },
          {
            "name": "param-root bytes per 100 binds",
            "value": 3490,
            "unit": "bytes"
          }
        ]
      }
    ]
  }
}