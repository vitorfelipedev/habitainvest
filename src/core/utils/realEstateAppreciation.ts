import type { RealEstateAppreciationParams } from '../../types/financing';
import { calculateMonthlyRate } from './monthlyInterestRate';

export function calculateRealEstateAppreciation({
  propertyValue,
  annualValorizationRate,
  months,
}: RealEstateAppreciationParams): number {
  if (months < 0) {
    throw new Error('O número de meses não pode ser negativo.');
  }
  const monthlyValorization = calculateMonthlyRate(annualValorizationRate);
  const valorizationFactor = Math.pow(1 + monthlyValorization, months);
  return propertyValue * valorizationFactor;
}
