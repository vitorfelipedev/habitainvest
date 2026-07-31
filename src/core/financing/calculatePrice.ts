import type {
  FinancingSimulationParams,
  InstallmentFinancing,
} from '../../types/financing';
import { calculateMonthlyRate } from '../utils/monthlyInterestRate';

export function calculatePrice({
  financingAmount,
  annualInterestRate,
  months,
}: FinancingSimulationParams): InstallmentFinancing[] {
  if (months < 1) {
    throw new Error('O número de meses deve igual ou superior a 1');
  }
  if (financingAmount < 1) {
    throw new Error('O valor financiado deve ser maior ou igual a 1.');
  }
  const monthInterestRate = calculateMonthlyRate(annualInterestRate);
  const installment =
    (financingAmount * monthInterestRate) /
    (1 - Math.pow(1 + monthInterestRate, -months));
  const financing: InstallmentFinancing[] = [];
  let remainingBalance = financingAmount;
  for (let i = 1; i <= months; i++) {
    const interest = monthInterestRate * remainingBalance;
    const amortization = installment - interest;
    remainingBalance =
      i === months ? 0 : Math.abs(remainingBalance - amortization);
    financing.push({
      installmentNumber: i,
      amortization,
      interest,
      remainingBalance,
      installmentAmount: installment,
    });
  }
  return financing;
}
