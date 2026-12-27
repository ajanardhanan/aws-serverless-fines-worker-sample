# Component Test Run Results — 2026-021 (aws-serverless-fines-worker-sample)

| Field | Value |
|---|---|
| **Epic** | `2026-021` — Book Availability & Reservation Locking |
| **Repository** | `ajanardhanan/aws-serverless-fines-worker-sample` |
| **Source Modified** | `src/index.ts` |
| **Component Test File** | `tests/component/2026-021.component.test.ts` |
| **DryDock Sandbox** | `2026-021` (https://drydock-deploy-platform-421581751516.us-central1.run.app) |
| **Executed At** | 2026-12-27T01:26:42.792Z |
| **Result** | **5 Passed / 0 Failed** (854ms) |

## Executed Test Cases
| Suite | Test Case | Status | Duration |
|---|---|---|---|
| Component Test (node --test) | R-FINES-01: Should calculate fine for overdue book without damage | **PASS** | 1ms |
| Component Test (node --test) | R-FINES-02: Should calculate fine for overdue book with damage | **PASS** | 42ms |
| Component Test (node --test) | R-FINES-03: Should calculate fine for book not overdue | **PASS** | 0ms |
| Component Test (node --test) | R-FINES-04: Should calculate fine for book not overdue but damaged | **PASS** | 0ms |
| Existing Repo Regression | propagates sandbox_id into DynamoDB table, CockroachDB logical DB, and outbound SNS event | **PASS** | 7ms |

## Raw `node --test` Runner Output
```text
▶ 2026-021: Book Availability & Reservation Locking
  ✔ R-FINES-01: Should calculate fine for overdue book without damage (0.906482ms)
  ✔ R-FINES-02: Should calculate fine for overdue book with damage (41.773979ms)
  ✔ R-FINES-03: Should calculate fine for book not overdue (0.469269ms)
  ✔ R-FINES-04: Should calculate fine for book not overdue but damaged (0.256778ms)
✔ 2026-021: Book Availability & Reservation Locking (46.458017ms)
▶ fines-worker standalone processing
  ✔ propagates sandbox_id into DynamoDB table, CockroachDB logical DB, and outbound SNS event (7.132424ms)
✔ fines-worker standalone processing (11.566047ms)
ℹ tests 5
ℹ suites 2
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 728.603378
```