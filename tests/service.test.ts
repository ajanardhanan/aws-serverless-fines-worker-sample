import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createFinesWorkerProcessor, type FineRecord } from '../src/index.ts';

describe('fines-worker standalone processing', () => {
  it('propagates sandbox_id into DynamoDB table, CockroachDB logical DB, and outbound SNS event', async () => {
    const saved: FineRecord[] = [];
    const published: any[] = [];
    const processor = createFinesWorkerProcessor({
      version: 'ephemeral:pr-42',
      perDayFineCents: 500,
      isolatedTables: ['fines_ledger'],
      isolatedDatabases: ['ledger_settlements'],
      saveFine: (f) => saved.push(f),
      applyMemberPenalty: async () => ({ member: { status: 'SUSPENDED' } }),
      publishEvent: async (topic, payload, attrs) => { published.push({ topic, payload, attrs }); },
    });

    const fine = await processor({
      body: { eventId: 'evt-1', eventType: 'LoanReturned', loanId: 'loan-1', bookId: 'b-1', memberId: 'm1', daysOverdue: 3, damaged: false },
      messageAttributes: { sandbox_id: { DataType: 'String', StringValue: 'pr-42' } },
    });

    assert.equal(fine?.amountCents, 1500);
    assert.equal(fine?.dynamoTable, 'pr_42_fines_ledger');
    assert.equal(fine?.cockroachTarget, 'pismo-crdb-dev/ledger_settlements_pr_42');
    assert.equal(published[0].attrs.sandbox_id.StringValue, 'pr-42');
  });
});
