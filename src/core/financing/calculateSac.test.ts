import { describe, it, expect } from 'vitest';
import { calculateSac } from './calculateSac';

describe('calculateSac', () => {
  it('calculates the first installment correctly', () => {
    const result = calculateSac({
      financingAmount: 300000,
      annualInterestRate: 0.1,
      months: 360,
    });

    expect(result[0].amortization).toBeCloseTo(833.33, 2);
    expect(result[0].interest).toBeCloseTo(2392.24, 2);
  });

  it('clears the outstanding balance with the final installment', () => {
    const result = calculateSac({
      financingAmount: 150000,
      annualInterestRate: 0.1,
      months: 360,
    });

    const lastRow = result[result.length - 1];
    expect(lastRow.remainingBalance).toBe(0);
  });

  it('returns the correct number of rows', () => {
    const result = calculateSac({
      financingAmount: 300000,
      annualInterestRate: 0.1,
      months: 360,
    });

    expect(result).toHaveLength(360);
  });
});
