# Requirements — RFC-2026-021: Book Availability & Reservation Locking
> Repository: `ajanardhanan/aws-serverless-fines-worker-sample` | RFC: `RFC-2026-021-v1` | Revision: v1
## EARS Acceptance Criteria
- **R-FINES-01**: WHEN `aws-serverless-fines-worker-sample` handles a request/event for "Book Availability & Reservation Locking", it SHALL enforce: | Tier | Significant (new cross-service interface) |.
- **R-FINES-02**: IF inbound traffic or SNS events carry `sandbox-id`, THEN `aws-serverless-fines-worker-sample` SHALL isolate state across DynamoDB, CockroachDB, SNS->SQS and propagate `baggage: sandbox-id` downstream.
- **R-FINES-03**: WHEN duplicate requests or SQS redeliveries arrive, `aws-serverless-fines-worker-sample` SHALL remain strictly idempotent without side-effect duplication.
- **R-FINES-04**: WHILE operating under sandbox load, `aws-serverless-fines-worker-sample` SHALL keep p99 latency <= 120ms and zero baseline data/queue pollution.