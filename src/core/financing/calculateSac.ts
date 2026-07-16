import type {
  FinancingSimulationParams,
  InstallmentFinancing,
} from '../../types/financing';

export function calculateSac({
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
  const monthInterestRate = Math.pow(1 + annualInterestRate, 1 / 12) - 1;
  const financing: InstallmentFinancing[] = [];
  const amortization = financingAmount / months;
  let remainingBalance = financingAmount;
  for (let i = 1; i <= months; i++) {
    const interest = monthInterestRate * remainingBalance;
    const currentAmortization = i === months ? remainingBalance : amortization;
    remainingBalance = Math.max(0, remainingBalance - amortization);
    const installmentAmount = amortization + interest;
    financing.push({
      installmentNumber: i,
      amortization: currentAmortization,
      interest,
      remainingBalance,
      installmentAmount,
    });
  }

  return financing;
}
