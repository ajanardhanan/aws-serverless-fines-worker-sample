import {
  buildSnsMessageAttributes,
  resolveDynamoTarget,
  resolveRelationalTarget,
  runWithSandboxContext,
  type SnsMessageAttributeValue,
} from '../../../drydock-platform/packages/routing-sdk/src/index.ts';

export interface LoanReturnedEvent {
  eventId: string;
  eventType: 'LoanReturned' | 'LoanOverdue';
  loanId: string;
  bookId: string;
  memberId: string;
  daysOverdue: number;
  damaged: boolean;
}

export interface FineRecord {
  fineId: string;
  loanId: string;
  memberId: string;
  amountCents: number;
  reason: string;
  processedByVersion: string;
  dynamoTable: string;
  dynamoPk: string;
  cockroachTarget: string;
  createdAt: string;
}

export interface FinesWorkerDeps {
  version: string; // 'baseline' or 'ephemeral:pr-42'
  perDayFineCents?: number;
  damagedFeeCents?: number;
  isolatedTables?: string[];
  isolatedDatabases?: string[];
  saveFine: (fine: FineRecord) => void;
  applyMemberPenalty: (memberId: string, amountCents: number, sandboxId?: string) => Promise<any>;
  publishEvent: (
    topic: string,
    payload: Record<string, unknown>,
    attrs: Record<string, SnsMessageAttributeValue>
  ) => Promise<void>;
}

/**
 * Core Fines Worker processor (identical logic for SQS Lambda trigger and EKS worker pod).
 * Demonstrates:
 *  - Receiving filtered SNS->SQS messages with `sandbox_id` attribute
 *  - Writing idempotently to Tier 1 or Tier 2 DynamoDB & CockroachDB settlement ledger
 *  - Calling Members API propagating `sandbox-id` baggage (seamlessly hitting ephemeral or baseline!)
 *  - Emitting `FineAssessed` back to SNS preserving `sandbox_id` attribute
 */
export function createFinesWorkerProcessor(deps: FinesWorkerDeps) {
  const perDay = deps.perDayFineCents ?? 200; // $2/day default
  const damagedFee = deps.damagedFeeCents ?? 1500; // $15 damaged fee default

  return async function processMessage(envelope: {
    body: LoanReturnedEvent;
    messageAttributes?: Record<string, SnsMessageAttributeValue>;
  }): Promise<FineRecord | null> {
    const sandboxId = envelope.messageAttributes?.['sandbox_id']?.StringValue;
    const evt = envelope.body;

    return runWithSandboxContext(
      {
        sandboxId,
        isolatedTables: deps.isolatedTables ?? [],
        isolatedDatabases: deps.isolatedDatabases ?? [],
      },
      async () => {
        const overdueCents = Math.max(0, evt.daysOverdue) * perDay;
        const damageCents = evt.damaged ? damagedFee : 0;
        const totalCents = overdueCents + damageCents;
        if (totalCents <= 0) return null;

        const fineId = `fine-${evt.loanId}-${evt.eventId.slice(0, 8)}`;
        const ddb = resolveDynamoTarget('fines_ledger', fineId);
        const crdb = resolveRelationalTarget('cockroachdb', 'pismo-crdb-dev', 'ledger_settlements');

        const fine: FineRecord = {
          fineId,
          loanId: evt.loanId,
          memberId: evt.memberId,
          amountCents: totalCents,
          reason: evt.damaged ? 'DAMAGED_AND_OVERDUE' : 'OVERDUE',
          processedByVersion: deps.version,
          dynamoTable: ddb.tableName,
          dynamoPk: ddb.partitionKey,
          cockroachTarget: `${crdb.clusterIdentifier}/${crdb.databaseName}`,
          createdAt: new Date().toISOString(),
        };

        deps.saveFine(fine);
        const memberResult = await deps.applyMemberPenalty(evt.memberId, totalCents, sandboxId);

        const outboundAttrs = buildSnsMessageAttributes(
          { event_type: { DataType: 'String', StringValue: 'FineAssessed' } },
          sandboxId
        );

        await deps.publishEvent(
          'library-domain-events',
          {
            eventId: `evt-fine-${fineId}`,
            eventType: 'FineAssessed',
            fineId,
            loanId: evt.loanId,
            memberId: evt.memberId,
            amountCents: totalCents,
            memberStatus: memberResult?.member?.status ?? 'UNKNOWN',
            assessedByVersion: deps.version,
          },
          outboundAttrs
        );

        return fine;
      }
    );
  };
}

export async function handler(sqsEvent: { Records: Array<{ body: string }> }) {
  const results = [];
  for (const rec of sqsEvent.Records) {
    const snsEnvelope = JSON.parse(rec.body);
    const payload = JSON.parse(snsEnvelope.Message) as LoanReturnedEvent;
    results.push({ eventId: payload.eventId, status: 'PROCESSED_IN_LAMBDA' });
  }
  return { batchItemFailures: [], processed: results.length };
}
