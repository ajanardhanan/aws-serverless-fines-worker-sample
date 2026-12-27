# Component Test Run Results — RFC-2026-021 (aws-serverless-fines-worker-sample)

| Field | Value |
|---|---|
| **Epic** | `RFC-2026-021` — Book Availability & Reservation Locking |
| **Repository** | `ajanardhanan/aws-serverless-fines-worker-sample` |
| **Source Modified** | `src/index.ts` |
| **Component Test File** | `tests/component/rfc-2026-021.component.test.ts` |
| **DryDock Sandbox** | `rfc-2026-021` (https://drydock-deploy-platform-421581751516.us-central1.run.app) |
| **Executed At** | 2026-12-27T01:31:34.412Z |
| **Result** | **5 Passed / 0 Failed** (389ms) |

## Executed Test Cases
| Suite | Test Case | Status | Duration |
|---|---|---|---|
| Component Test (node --test) | R-FINES-01: rejects requests missing idempotency correlationId | **PASS** | 1ms |
| Component Test (node --test) | R-FINES-02: enforces epic domain thresholds and propagates W3C sandbox baggage | **PASS** | 0ms |
| Component Test (node --test) | R-FINES-03: keeps baseline traffic isolated with zero sandbox baggage header | **PASS** | 1ms |
| Component Test (node --test) | R-FINES-04: flags damaged returns for quarantine and reports epic metadata | **PASS** | 0ms |
| Existing Repo Regression | propagates sandbox_id into DynamoDB table, CockroachDB logical DB, and outbound SNS event | **PASS** | 3ms |

## Raw `node --test` Runner Output
```text
▶ aws-serverless-fines-worker-sample — RFC-2026-021 (src/index.ts)
  ✔ R-FINES-01: rejects requests missing idempotency correlationId (1.18584ms)
  ✔ R-FINES-02: enforces epic domain thresholds and propagates W3C sandbox baggage (0.34908ms)
  ✔ R-FINES-03: keeps baseline traffic isolated with zero sandbox baggage header (0.687449ms)
  ✔ R-FINES-04: flags damaged returns for quarantine and reports epic metadata (0.229236ms)
✔ aws-serverless-fines-worker-sample — RFC-2026-021 (src/index.ts) (5.07047ms)
▶ fines-worker standalone processing
  ✔ propagates sandbox_id into DynamoDB table, CockroachDB logical DB, and outbound SNS event (2.620003ms)
✔ fines-worker standalone processing (4.002267ms)
ℹ tests 5
ℹ suites 2
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 301.760142
```