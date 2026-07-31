import type { AdjustInflationParams } from '../../types/investment';
import { calculateMonthlyRate } from './monthlyInterestRate';

export function adjustInflation({
  totalMoney,
  annualInflationRate,
  months,
}: AdjustInflationParams): number {
  if (months < 0) {
    throw new Error('O número de meses não pode ser negativo.');
  }
  const monthlyInflation = calculateMonthlyRate(annualInflationRate);
  const inflationFactor = Math.pow(1 + monthlyInflation, months);
  return totalMoney / inflationFactor;
}
