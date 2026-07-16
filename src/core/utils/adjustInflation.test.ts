import { describe, expect, it } from 'vitest';
import { adjustInflation } from './adjustInflation';

describe('adjustInflation', () => {
  it('calculate the money adjust inflation correctly', () => {
    const result = adjustInflation({
      totalMoney: 1000,
      annualInflationRate: 0.05,
      months: 12,
    });
    expect(result).toBeCloseTo(952.38);
  });
});
