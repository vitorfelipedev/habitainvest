import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  CompoundInterestParams,
  MonthlyInvestmentRecord,
} from '../types/investment';
import { calculateCompoundInterest } from '../core/investment/calculateCompoundInterest';
import {
  calculateSummary,
  type InvestmentSummaryData,
} from '../core/investment/calculateSummary';

interface InvestmentContextValue {
  investmentValue: number;
  setInvestmentValue: (value: number) => void;
  monthlyContribution: number;
  setMonthlyContribution: (value: number) => void;
  annualInterestRate: number;
  setAnnualInterestRate: (value: number) => void;
  years: number;
  setYears: (value: number) => void;
  rows: MonthlyInvestmentRecord[];
  summary: InvestmentSummaryData | null;
}

const InvestmentContext = createContext<InvestmentContextValue | null>(null);

export function InvestmentProvider({ children }: { children: ReactNode }) {
  const [investmentValue, setInvestmentValue] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [annualInterestRate, setAnnualInterestRate] = useState(0.1);
  const [years, setYears] = useState(30);

  const rows = useMemo(() => {
    if (years < 1 || (investmentValue <= 0 && monthlyContribution <= 0)) {
      return [];
    }

    const params: CompoundInterestParams = {
      initialInvestment: investmentValue,
      monthlyContribution,
      annualInterestRate,
      months: years * 12,
    };
    return calculateCompoundInterest(params);
  }, [investmentValue, years, monthlyContribution, annualInterestRate]);

  const summary = useMemo(() => {
    return calculateSummary(rows);
  }, [rows]);

  const value: InvestmentContextValue = {
    investmentValue,
    setInvestmentValue,
    monthlyContribution,
    setMonthlyContribution,
    annualInterestRate,
    setAnnualInterestRate,
    years,
    setYears,
    rows,
    summary,
  };

  return (
    <InvestmentContext.Provider value={value}>
      {children}
    </InvestmentContext.Provider>
  );
}

export function useInvestment() {
  const context = useContext(InvestmentContext);
  if (!context) {
    throw new Error(
      'useInvestment deve ser usado dentro de um InvestmentProvider',
    );
  }
  return context;
}
