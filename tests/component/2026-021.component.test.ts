import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateFine } from '../../src/index.ts';

describe('2026-021: Book Availability & Reservation Locking', () => {
  it('R-FINES-01: Should calculate fine for overdue book without damage', () => {
    const result = calculateFine({ daysOverdue: 5, damaged: false });
    assert.strictEqual(result.fineAmountCents, 1000);
    assert.strictEqual(result.reason, 'OVERDUE');
  });

  it('R-FINES-02: Should calculate fine for overdue book with damage', () => {
    const result = calculateFine({ daysOverdue: 5, damaged: true });
    assert.strictEqual(result.fineAmountCents, 2500);
    assert.strictEqual(result.reason, 'DAMAGED_AND_OVERDUE');
  });

  it('R-FINES-03: Should calculate fine for book not overdue', () => {
    const result = calculateFine({ daysOverdue: 0, damaged: false });
    assert.strictEqual(result.fineAmountCents, 0);
    assert.strictEqual(result.reason, 'OVERDUE');
  });

  it('R-FINES-04: Should calculate fine for book not overdue but damaged', () => {
    const result = calculateFine({ daysOverdue: 0, damaged: true });
    assert.strictEqual(result.fineAmountCents, 1500);
    assert.strictEqual(result.reason, 'DAMAGED_AND_OVERDUE');
  });
});
