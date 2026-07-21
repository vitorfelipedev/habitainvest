import type { InstallmentFinancing } from '../../types/financing';

export interface FinancingSummaryData {
  firstInstallment: number;
  lastInstallment: number;
  totalInterest: number;
  finalPropertyCost: number;
}

export function calculateSummary(
  rows: InstallmentFinancing[],
  propertyValue: number,
  financingAmount: number,
): FinancingSummaryData | null {
  if (rows.length === 0) return null;

  const firstInstallment = rows[0].installmentAmount;
  const lastInstallment = rows[rows.length - 1].installmentAmount;

  const totalInterest = rows.reduce((acc, row) => acc + row.interest, 0);
  const totalFinancingPaid = rows.reduce(
    (acc, row) => acc + row.installmentAmount,
    0,
  );

  const downPayment = propertyValue - financingAmount;
  const finalPropertyCost = totalFinancingPaid + downPayment;

  return {
    firstInstallment,
    lastInstallment,
    totalInterest,
    finalPropertyCost,
  };
}
