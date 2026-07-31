import { describe, expect, it } from 'vitest';
import { calculateSummary } from './calculateSummary';
import type { MonthlyInvestmentRecord } from '../../types/investment';

describe('calculateSummary (investment)', () => {
  it('returns null for an empty array', () => {
    expect(calculateSummary([])).toBeNull();
  });

  it('returns correct total investment from last row', () => {
    const rows: MonthlyInvestmentRecord[] = [
      { month: 1, earnedInterest: 10, totalInvested: 1100, totalBalance: 1110 },
      { month: 2, earnedInterest: 11, totalInvested: 1200, totalBalance: 1221 },
      { month: 3, earnedInterest: 12, totalInvested: 1300, totalBalance: 1333 },
    ];

    const result = calculateSummary(rows);

    expect(result).not.toBeNull();
    expect(result!.totalInvestment).toBe(1300);
  });

  it('calculates total interest as finalTotal minus totalInvestment', () => {
    const rows: MonthlyInvestmentRecord[] = [
      { month: 1, earnedInterest: 50, totalInvested: 1000, totalBalance: 1050 },
      { month: 2, earnedInterest: 52, totalInvested: 1000, totalBalance: 1102 },
    ];

    const result = calculateSummary(rows);

    expect(result!.totalInterest).toBe(102); // 1102 - 1000
  });

  it('returns correct final total from last row balance', () => {
    const rows: MonthlyInvestmentRecord[] = [
      { month: 1, earnedInterest: 100, totalInvested: 5000, totalBalance: 5100 },
      { month: 2, earnedInterest: 102, totalInvested: 5000, totalBalance: 5202 },
      { month: 3, earnedInterest: 104, totalInvested: 5000, totalBalance: 5306 },
    ];

    const result = calculateSummary(rows);

    expect(result!.finalTotal).toBe(5306);
  });

  it('handles a single row', () => {
    const rows: MonthlyInvestmentRecord[] = [
      { month: 1, earnedInterest: 8, totalInvested: 1000, totalBalance: 1008 },
    ];

    const result = calculateSummary(rows);

    expect(result!.totalInvestment).toBe(1000);
    expect(result!.totalInterest).toBe(8);
    expect(result!.finalTotal).toBe(1008);
  });
});
