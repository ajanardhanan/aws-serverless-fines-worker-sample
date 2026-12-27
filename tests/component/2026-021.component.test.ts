import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateBookAvailability } from '../../src/index.ts';

describe('Book Availability Calculation', () => {
  it('R-FINES-01: should return book as available if no reservations', () => {
    const result = calculateBookAvailability('book1', []);
    assert.deepStrictEqual(result, { bookId: 'book1', available: true });
  });

  it('R-FINES-02: should return book as unavailable if reserved', () => {
    const result = calculateBookAvailability('book1', ['book1']);
    assert.deepStrictEqual(result, { bookId: 'book1', available: false });
  });

  it('R-FINES-03: should return book as available if not in reservations', () => {
    const result = calculateBookAvailability('book2', ['book1']);
    assert.deepStrictEqual(result, { bookId: 'book2', available: true });
  });

  it('R-FINES-04: should handle multiple reservations correctly', () => {
    const result = calculateBookAvailability('book3', ['book1', 'book2', 'book4']);
    assert.deepStrictEqual(result, { bookId: 'book3', available: true });
  });
});
