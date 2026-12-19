# aws-serverless-fines-worker-sample

Library **Fines Ledger Worker** (TypeScript + AWS SAM + SNS → SQS + DynamoDB + CockroachDB), demonstrating **zero competing-consumer queue draining** between a stable baseline worker and ephemeral PR workers.

## How Zero-Draining Works
- Baseline subscription attaches an AWS-native **SNS Subscription Filter Policy**: `{"sandbox_id": [{"exists": false}]}`.
- Ephemeral PR subscription (`SandboxId=pr-42`) attaches: `{"sandbox_id": ["pr-42"]}`.
- Tagged events emitted by baseline publishers route **exclusively** to `fines-worker-pr-42-queue` without ever touching the baseline worker.

## Test Locally
```bash
node --test ./tests/service.test.ts
```

## Deploy with AWS SAM
```bash
sam build
sam deploy --stack-name library-fines-pr-42 --capabilities CAPABILITY_IAM --resolve-s3 \
  --parameter-overrides Stage=staging SandboxId=pr-42 DomainEventsTopicArn=<ARN> MembersApiBaseUrl=<URL>
```
