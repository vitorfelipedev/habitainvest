import { describe, expect, it } from 'vitest';
import { calculateMonthlyRate } from './monthlyInterestRate';

describe('calculateMonthlyRate', () => {
  it('converts 10% annual rate to correct monthly rate', () => {
    const monthlyRate = calculateMonthlyRate(0.1);
    // (1.1)^(1/12) - 1 ≈ 0.00797414
    expect(monthlyRate).toBeCloseTo(0.00797414, 6);
  });

  it('converts 12% annual rate (approximately 1% monthly)', () => {
    const monthlyRate = calculateMonthlyRate(0.12);
    // (1.12)^(1/12) - 1 ≈ 0.009489
    expect(monthlyRate).toBeCloseTo(0.009489, 4);
  });

  it('returns 0 for 0% annual rate', () => {
    expect(calculateMonthlyRate(0)).toBe(0);
  });

  it('handles very small rates', () => {
    const monthlyRate = calculateMonthlyRate(0.001);
    expect(monthlyRate).toBeGreaterThan(0);
    expect(monthlyRate).toBeLessThan(0.001);
  });

  it('result compounded 12 times equals the original annual rate', () => {
    const annualRate = 0.15;
    const monthlyRate = calculateMonthlyRate(annualRate);
    const compounded = Math.pow(1 + monthlyRate, 12) - 1;
    expect(compounded).toBeCloseTo(annualRate, 10);
  });
});
