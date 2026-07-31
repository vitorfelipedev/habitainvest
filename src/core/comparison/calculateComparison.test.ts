import { describe, expect, it } from 'vitest';
import { calculateComparison } from './calculateComparison';
import { calculateSac } from '../financing/calculateSac';
import { calculatePrice } from '../financing/calculatePrice';

describe('calculateComparison', () => {
  const defaultFinancingParams = {
    financingAmount: 240000,
    annualInterestRate: 0.1,
    months: 360,
  };

  it('returns an empty array when financingRows is empty', () => {
    const result = calculateComparison([], 300000, 240000, 0.1, 2000, 0.04);
    expect(result).toEqual([]);
  });

  it('returns one record per year for a multi-year financing', () => {
    const rows = calculateSac(defaultFinancingParams);
    const result = calculateComparison(rows, 300000, 240000, 0.1, 2000, 0.04);

    expect(result).toHaveLength(30);
    expect(result[0].year).toBe(1);
    expect(result[result.length - 1].year).toBe(30);
  });

  it('calculates property appreciation correctly for year 1', () => {
    const rows = calculateSac(defaultFinancingParams);
    const result = calculateComparison(rows, 300000, 240000, 0.1, 2000, 0.04);

    // After 12 months at 4% annual appreciation
    // 300000 * (1 + monthlyRate)^12 ≈ 300000 * 1.04 = 312000
    expect(result[0].propertyValue).toBeCloseTo(312000, -2);
  });

  it('computes netWorthA as propertyValue minus remainingDebt', () => {
    const rows = calculateSac(defaultFinancingParams);
    const result = calculateComparison(rows, 300000, 240000, 0.1, 2000, 0.04);

    result.forEach((record) => {
      expect(record.netWorthA).toBeCloseTo(
        record.propertyValue - record.remainingDebt,
        2,
      );
    });
  });

  it('shows remaining debt decreasing over time', () => {
    const rows = calculateSac(defaultFinancingParams);
    const result = calculateComparison(rows, 300000, 240000, 0.1, 2000, 0.04);

    for (let i = 1; i < result.length; i++) {
      expect(result[i].remainingDebt).toBeLessThan(result[i - 1].remainingDebt);
    }
  });

  it('produces a scenario where buying wins with high appreciation and rent close to installment', () => {
    const rows = calculateSac({
      financingAmount: 240000,
      annualInterestRate: 0.06,
      months: 120,
    });
    // High appreciation (15%), rent almost equals installment (so little is saved to invest)
    const result = calculateComparison(rows, 300000, 240000, 0.06, 3000, 0.15);

    const lastYear = result[result.length - 1];
    expect(lastYear.netWorthA).toBeGreaterThan(lastYear.netWorthB);
  });

  it('produces a scenario where renting wins with high rent savings and low appreciation', () => {
    const rows = calculateSac(defaultFinancingParams);
    const result = calculateComparison(rows, 300000, 240000, 0.1, 100, 0.0);

    const lastYear = result[result.length - 1];
    // With tiny rent, lots of money goes to investment, should accumulate more
    expect(lastYear.netWorthB).toBeGreaterThan(lastYear.netWorthA);
  });

  it('works correctly with Price amortization system', () => {
    const rows = calculatePrice(defaultFinancingParams);
    const result = calculateComparison(rows, 300000, 240000, 0.1, 2000, 0.04);

    expect(result.length).toBeGreaterThan(0);
    expect(result[result.length - 1].remainingDebt).toBe(0);
  });

  it('handles a short financing period (12 months)', () => {
    const rows = calculateSac({
      financingAmount: 120000,
      annualInterestRate: 0.1,
      months: 12,
    });
    const result = calculateComparison(rows, 150000, 120000, 0.1, 2000, 0.04);

    expect(result).toHaveLength(1);
    expect(result[0].year).toBe(1);
    expect(result[0].remainingDebt).toBe(0);
  });
});
