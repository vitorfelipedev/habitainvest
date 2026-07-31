import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useFinancing } from './FinancingContext';
import { useInvestment } from './InvestmentContext';
import { calculateComparison } from '../core/comparison/calculateComparison';
import type { YearlyComparisonRecord } from '../types/comparison';

interface ComparisonContextValue {
  monthlyRent: number;
  setMonthlyRent: (value: number) => void;
  annualPropertyAppreciation: number;
  setAnnualPropertyAppreciation: (value: number) => void;
  yearlyComparison: YearlyComparisonRecord[];
  winner: 'BUY' | 'RENT' | null;
  difference: number;
}

const ComparisonContext = createContext<ComparisonContextValue | null>(null);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const {
    rows: financingRows,
    propertyValue,
    financingAmount,
  } = useFinancing();
  const { annualInterestRate: investmentRate } = useInvestment();

  const [monthlyRent, setMonthlyRent] = useState(2000);
  const [annualPropertyAppreciation, setAnnualPropertyAppreciation] =
    useState(0.04); // 4% ao ano padrão

  const yearlyComparison = useMemo(() => {
    if (financingRows.length === 0 || !propertyValue || !financingAmount)
      return [];

    return calculateComparison(
      financingRows,
      propertyValue,
      financingAmount,
      investmentRate,
      monthlyRent,
      annualPropertyAppreciation,
    );
  }, [
    financingRows,
    propertyValue,
    financingAmount,
    investmentRate,
    monthlyRent,
    annualPropertyAppreciation,
  ]);

  const { winner, difference } = useMemo((): {
    winner: 'BUY' | 'RENT' | null;
    difference: number;
  } => {
    if (yearlyComparison.length === 0) return { winner: null, difference: 0 };

    const lastYear = yearlyComparison[yearlyComparison.length - 1];
    const diff = lastYear.netWorthB - lastYear.netWorthA;

    return {
      winner: diff > 0 ? 'RENT' : 'BUY',
      difference: Math.abs(diff),
    };
  }, [yearlyComparison]);

  const value: ComparisonContextValue = {
    monthlyRent,
    setMonthlyRent,
    annualPropertyAppreciation,
    setAnnualPropertyAppreciation,
    yearlyComparison,
    winner,
    difference,
  };

  return (
    <ComparisonContext.Provider value={value}>
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error(
      'useComparison deve ser usado dentro de um ComparisonProvider',
    );
  }
  return context;
}
