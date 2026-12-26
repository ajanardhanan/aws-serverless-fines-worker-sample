# Design — LIB-208: Scheduled Recall & Branch Maintenance Closure (Forced Early Return + Bulk Due-Date Extension
> Repository: `ajanardhanan/aws-serverless-fines-worker-sample` | SME: Fines Ledger SME (@fines-codeowners) | Domain: ledger (async-worker)

## Interfaces & Events
- SNS -> SQS consumer subscribing to `LoanReturnedOverdue` and `BookQuarantineRequested`
- DynamoDB + CockroachDB idempotent fine ledger (`fineId = sha256(loanId + reason + day)`)
- Publishes `FineAssessed` SNS event preserving `sandbox_id` attribute for Members API & Notifications Worker

## Technical & DryDock Isolation Contract
- Zero competing-consumer draining guaranteed via AWS-native SNS Subscription Filter Policy (`sandbox_id`).
- Idempotent ledger write guarantees SQS at-least-once redelivery never double-charges a member.
- Dead-Letter Queue (DLQ) alarm configured for poison messages with structured JSON logs.

## Target Files
- `src/worker/fine-calculator.ts (tiered overdue $5/day & damaged-copy fee schedule)`
- `src/worker/sns-publisher.ts (preserve `sandbox_id` MessageAttribute on `FineAssessed`)`
- `template.yml (SNS Subscription Filter Policy: baseline `exists: false` vs sandbox `["<id>"]`)`
- `tests/service.test.ts (zero-draining & idempotency assertions)`