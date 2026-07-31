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

  it('throws an error when months is less than 1', () => {
    expect(() =>
      calculateCompoundInterest({
        initialInvestment: 1000,
        monthlyContribution: 100,
        annualInterestRate: 0.1,
        months: 0,
      }),
    ).toThrow();
  });

  it('throws an error when initial investment is negative', () => {
    expect(() =>
      calculateCompoundInterest({
        initialInvestment: -100,
        monthlyContribution: 100,
        annualInterestRate: 0.1,
        months: 12,
      }),
    ).toThrow();
  });

  it('throws an error when monthly contribution is negative', () => {
    expect(() =>
      calculateCompoundInterest({
        initialInvestment: 1000,
        monthlyContribution: -50,
        annualInterestRate: 0.1,
        months: 12,
      }),
    ).toThrow();
  });

  it('throws an error when both initial and monthly are zero', () => {
    expect(() =>
      calculateCompoundInterest({
        initialInvestment: 0,
        monthlyContribution: 0,
        annualInterestRate: 0.1,
        months: 12,
      }),
    ).toThrow();
  });

  it('total balance grows over time', () => {
    const result = calculateCompoundInterest({
      initialInvestment: 1000,
      monthlyContribution: 100,
      annualInterestRate: 0.1,
      months: 24,
    });

    for (let i = 1; i < result.length; i++) {
      expect(result[i].totalBalance).toBeGreaterThan(
        result[i - 1].totalBalance,
      );
    }
  });

  it('works with zero initial investment and positive monthly contribution', () => {
    const result = calculateCompoundInterest({
      initialInvestment: 0,
      monthlyContribution: 500,
      annualInterestRate: 0.1,
      months: 12,
    });

    expect(result).toHaveLength(12);
    expect(result[0].totalInvested).toBe(500);
    expect(result[0].earnedInterest).toBe(0); // No initial balance to earn interest
  });
});
