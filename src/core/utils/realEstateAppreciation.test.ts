import { describe, expect, it } from 'vitest';
import { calculateRealEstateAppreciation } from './realEstateAppreciation';

describe('calculateRealEstateAppreciation', () => {
  it('calculates the future value of the property correctly', () => {
    const result = calculateRealEstateAppreciation({
      propertyValue: 100000,
      annualValorizationRate: 0.04,
      months: 120,
    });

    expect(result).toBeCloseTo(148024.43, 2);
  });
});
