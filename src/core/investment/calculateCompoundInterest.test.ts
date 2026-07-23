import { describe, expect, it } from 'vitest';
import { calculateCompoundInterest } from '../investment/calculateCompoundInterest';

describe('calculateCompoundInterest', () => {
  it('returns the correct earned interest for the first month', () => {
    const result = calculateCompoundInterest({
      initialInvestment: 2000,
      monthlyContribution: 100,
      annualInterestRate: 0.1,
      months: 300,
    });

    expect(result[0].earnedInterest).toBeCloseTo(15.95);
  });

  it('returns the correct number of rows', () => {
    const result = calculateCompoundInterest({
      initialInvestment: 2000,
      monthlyContribution: 100,
      annualInterestRate: 0.135,
      months: 300,
    });

    expect(result).toHaveLength(300);
  });
});
