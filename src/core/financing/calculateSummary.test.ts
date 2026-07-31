import { describe, expect, it } from 'vitest';
import { calculateSummary } from './calculateSummary';
import type { InstallmentFinancing } from '../../types/financing';

describe('calculateSummary (financing)', () => {
  it('returns null for an empty array', () => {
    expect(calculateSummary([], 300000, 240000)).toBeNull();
  });

  it('returns correct first and last installment', () => {
    const rows: InstallmentFinancing[] = [
      {
        installmentNumber: 1,
        amortization: 1000,
        interest: 500,
        remainingBalance: 9000,
        installmentAmount: 1500,
      },
      {
        installmentNumber: 2,
        amortization: 1000,
        interest: 400,
        remainingBalance: 8000,
        installmentAmount: 1400,
      },
      {
        installmentNumber: 3,
        amortization: 1000,
        interest: 300,
        remainingBalance: 7000,
        installmentAmount: 1300,
      },
    ];

    const result = calculateSummary(rows, 12500, 10000);

    expect(result).not.toBeNull();
    expect(result!.firstInstallment).toBe(1500);
    expect(result!.lastInstallment).toBe(1300);
  });

  it('calculates total interest correctly', () => {
    const rows: InstallmentFinancing[] = [
      {
        installmentNumber: 1,
        amortization: 1000,
        interest: 500,
        remainingBalance: 9000,
        installmentAmount: 1500,
      },
      {
        installmentNumber: 2,
        amortization: 1000,
        interest: 400,
        remainingBalance: 8000,
        installmentAmount: 1400,
      },
    ];

    const result = calculateSummary(rows, 12500, 10000);

    expect(result!.totalInterest).toBe(900); // 500 + 400
  });

  it('calculates final property cost correctly (installments + down payment)', () => {
    const rows: InstallmentFinancing[] = [
      {
        installmentNumber: 1,
        amortization: 5000,
        interest: 500,
        remainingBalance: 5000,
        installmentAmount: 5500,
      },
      {
        installmentNumber: 2,
        amortization: 5000,
        interest: 250,
        remainingBalance: 0,
        installmentAmount: 5250,
      },
    ];

    const propertyValue = 12500;
    const financingAmount = 10000;
    const result = calculateSummary(rows, propertyValue, financingAmount);

    // downPayment = 12500 - 10000 = 2500
    // totalFinancingPaid = 5500 + 5250 = 10750
    // finalPropertyCost = 10750 + 2500 = 13250
    expect(result!.finalPropertyCost).toBe(13250);
  });

  it('handles a single installment', () => {
    const rows: InstallmentFinancing[] = [
      {
        installmentNumber: 1,
        amortization: 10000,
        interest: 100,
        remainingBalance: 0,
        installmentAmount: 10100,
      },
    ];

    const result = calculateSummary(rows, 12000, 10000);

    expect(result!.firstInstallment).toBe(10100);
    expect(result!.lastInstallment).toBe(10100);
    expect(result!.totalInterest).toBe(100);
  });
});
