import type {
  CompoundInterestParams,
  MonthlyInvestmentRecord,
} from '../../types/investment';

export function calculateCompoundInterest({
  initialInvestment,
  monthlyContribution,
  annualInterestRate,
  months,
}: CompoundInterestParams): MonthlyInvestmentRecord[] {
  if (months < 1) {
    throw new Error('O número de meses deve ser igual ou superior a 1.');
  }
  if (initialInvestment < 0) {
    throw new Error('O valor investido não pode ser negativo.');
  }
  if (monthlyContribution < 0) {
    throw new Error('A contribuição mensal não pode ser negativa.');
  }
  if (initialInvestment === 0 && monthlyContribution === 0) {
    throw new Error('O aporte inicial e mensal não podem ser ambos zero.');
  }

  const monthInterestRate = Math.pow(1 + annualInterestRate, 1 / 12) - 1;
  const investmentProgression: MonthlyInvestmentRecord[] = [];

  let totalBalance = initialInvestment;
  let totalInvested = initialInvestment;

  for (let i = 1; i <= months; i++) {
    const earnedInterest = totalBalance * monthInterestRate;
    totalBalance += earnedInterest + monthlyContribution;
    totalInvested += monthlyContribution;
    investmentProgression.push({
      month: i,
      earnedInterest,
      totalInvested,
      totalBalance,
    });
  }
  return investmentProgression;
}
