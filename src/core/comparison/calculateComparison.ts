import type { YearlyComparisonRecord } from '../../types/comparison';
import type { InstallmentFinancing } from '../../types/financing';
import { calculateMonthlyRate } from '../utils/monthlyInterestRate';
import { calculateRealEstateAppreciation } from '../utils/realEstateAppreciation';

export function calculateComparison(
  financingRows: InstallmentFinancing[],
  initialPropertyValue: number,
  financingAmount: number,
  annualInvestmentRate: number,
  monthlyRent: number,
  annualPropertyAppreciation: number,
): YearlyComparisonRecord[] {
  if (financingRows.length === 0) return [];
  const yearlyData: YearlyComparisonRecord[] = [];
  const monthlyInvestmentRate = calculateMonthlyRate(annualInvestmentRate);
  const downPayment = initialPropertyValue - financingAmount;

  let rentPaidAccumulated = 0;
  let investedDifferenceAccumulated = 0;
  let currentInvestmentBalance = downPayment;

  financingRows.forEach((row, index) => {
    const monthlyDifference = row.installmentAmount - monthlyRent;
    currentInvestmentBalance =
      currentInvestmentBalance * (1 + monthlyInvestmentRate) +
      monthlyDifference;
    rentPaidAccumulated += monthlyRent;
    investedDifferenceAccumulated += monthlyDifference;

    const currentMonth = index + 1;
    if (currentMonth % 12 === 0 || currentMonth === financingRows.length) {
      const propertyValue = calculateRealEstateAppreciation({
        propertyValue: initialPropertyValue,
        annualValorizationRate: annualPropertyAppreciation,
        months: currentMonth,
      });

      yearlyData.push({
        year: Math.ceil(currentMonth / 12),
        month: currentMonth,

        propertyValue,
        remainingDebt: row.remainingBalance,
        netWorthA: propertyValue - row.remainingBalance,

        rentPaidAccumulated,
        investedDifferenceAccumulated:
          downPayment + investedDifferenceAccumulated,
        investmentBalance: currentInvestmentBalance,
        netWorthB: currentInvestmentBalance,
      });
    }
  });

  return yearlyData;
}
