import { describe, it, expect } from 'vitest';
import { calculatePrice } from './calculatePrice';

describe('calculatePrice', () => {
  it('keeps the installment amount fixed throughout the financing', () => {
    const result = calculatePrice({
      financingAmount: 300000,
      annualInterestRate: 0.1,
      months: 360,
    });

    const firstInstallment = result[0].installmentAmount;
    const lastInstallment = result[result.length - 1].installmentAmount;

    expect(firstInstallment).toBeCloseTo(lastInstallment, 2);
  });

  it('clears the outstanding balance with the final installment', () => {
    const result = calculatePrice({
      financingAmount: 150000,
      annualInterestRate: 0.1,
      months: 360,
    });

    const lastRow = result[result.length - 1];
    expect(lastRow.remainingBalance).toBe(0);
  });

  it('returns the correct number of rows', () => {
    const result = calculatePrice({
      financingAmount: 300000,
      annualInterestRate: 0.1,
      months: 360,
    });

    expect(result).toHaveLength(360);
  });
});
