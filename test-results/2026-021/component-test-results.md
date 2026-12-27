# Component Test Run Results — 2026-021 (aws-serverless-fines-worker-sample)

| Field | Value |
|---|---|
| **Epic** | `2026-021` — Book Availability & Reservation Locking |
| **Repository** | `ajanardhanan/aws-serverless-fines-worker-sample` |
| **Source Modified** | `src/index.ts` |
| **Component Test File** | `tests/component/2026-021.component.test.ts` |
| **DryDock Sandbox** | `2026-021` (https://drydock-deploy-platform-421581751516.us-central1.run.app) |
| **Executed At** | 2026-12-27T01:23:42.764Z |
| **Result** | **5 Passed / 0 Failed** (253ms) |

## Executed Test Cases
| Suite | Test Case | Status | Duration |
|---|---|---|---|
| Component Test (node --test) | R-FINES-01: should return book as available if no reservations | **PASS** | 1ms |
| Component Test (node --test) | R-FINES-02: should return book as unavailable if reserved | **PASS** | 0ms |
| Component Test (node --test) | R-FINES-03: should return book as available if not in reservations | **PASS** | 0ms |
| Component Test (node --test) | R-FINES-04: should handle multiple reservations correctly | **PASS** | 0ms |
| Existing Repo Regression | propagates sandbox_id into DynamoDB table, CockroachDB logical DB, and outbound SNS event | **PASS** | 2ms |

## Raw `node --test` Runner Output
```text
▶ Book Availability Calculation
  ✔ R-FINES-01: should return book as available if no reservations (1.166354ms)
  ✔ R-FINES-02: should return book as unavailable if reserved (0.16015ms)
  ✔ R-FINES-03: should return book as available if not in reservations (0.103347ms)
  ✔ R-FINES-04: should handle multiple reservations correctly (0.117749ms)
✔ Book Availability Calculation (2.817947ms)
▶ fines-worker standalone processing
  ✔ propagates sandbox_id into DynamoDB table, CockroachDB logical DB, and outbound SNS event (2.003085ms)
✔ fines-worker standalone processing (2.932333ms)
ℹ tests 5
ℹ suites 2
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 194.797957
```