# Tasks — LIB-208: Scheduled Recall & Branch Maintenance Closure (Forced Early Return + Bulk Due-Date Extension
> Repository: `ajanardhanan/aws-serverless-fines-worker-sample` | Linked RFC: `RFC-LIB-208-v1`

## Implementation & Verification Checklist
- [ ] Implement business rules & contract updates for R-FINES-01, R-FINES-02, R-FINES-03, R-FINES-04
- [ ] Add unit + consumer-driven contract tests covering happy path, error codes, and idempotency
- [ ] Verify DryDock sandbox isolation (W3C baggage / SNS filter policy / data prefixing)
- [ ] Run verification suite: `node --test ./tests/service.test.ts` · `sam validate`