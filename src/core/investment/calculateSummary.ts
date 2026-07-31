import type { MonthlyInvestmentRecord } from '../../types/investment';

export interface InvestmentSummaryData {
  totalInvestment: number;
  totalInterest: number;
  finalTotal: number;
}

export function calculateSummary(
  rows: MonthlyInvestmentRecord[],
): InvestmentSummaryData | null {
  if (rows.length === 0) return null;
  const lastRow = rows[rows.length - 1];
  const finalTotal = lastRow.totalBalance;
  const totalInvestment = lastRow.totalInvested;
  const totalInterest = finalTotal - totalInvestment;

  return {
    totalInvestment,
    totalInterest,
    finalTotal,
  };
}
