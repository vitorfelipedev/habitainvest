import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  AmortizationSystem,
  FinancingSimulationParams,
  InstallmentFinancing,
} from '../types/financing';
import { calculateSac } from '../core/financing/calculateSac';
import { calculatePrice } from '../core/financing/calculatePrice';
import {
  calculateSummary,
  type FinancingSummaryData,
} from '../core/financing/calculateSummary';

interface FinancingContextValue {
  propertyValue: number;
  setPropertyValue: (value: number) => void;
  downPaymentPercentage: number;
  setDownPaymentPercentage: (value: number) => void;
  annualInterestRate: number;
  setAnnualInterestRate: (value: number) => void;
  years: number;
  setYears: (value: number) => void;
  system: AmortizationSystem;
  setSystem: (value: AmortizationSystem) => void;
  financingAmount: number;
  rows: InstallmentFinancing[];
  summary: FinancingSummaryData | null;
}

const FinancingContext = createContext<FinancingContextValue | null>(null);

export function FinancingProvider({ children }: { children: ReactNode }) {
  const [propertyValue, setPropertyValue] = useState(300000);
  const [downPaymentPercentage, setDownPaymentPercentage] = useState(20);
  const [annualInterestRate, setAnnualInterestRate] = useState(0.1);
  const [years, setYears] = useState(30);
  const [system, setSystem] = useState<AmortizationSystem>('SAC');

  const financingAmount = useMemo(
    () => propertyValue * (1 - downPaymentPercentage / 100),
    [propertyValue, downPaymentPercentage],
  );

  const rows = useMemo(() => {
    if (years < 1 || financingAmount < 1) {
      return [];
    }

    const params: FinancingSimulationParams = {
      financingAmount,
      annualInterestRate,
      months: years * 12,
    };

    return system === 'SAC' ? calculateSac(params) : calculatePrice(params);
  }, [financingAmount, years, annualInterestRate, system]);

  const summary = useMemo(() => {
    return calculateSummary(rows, propertyValue, financingAmount);
  }, [rows, propertyValue, financingAmount]);

  const value: FinancingContextValue = {
    propertyValue,
    setPropertyValue,
    downPaymentPercentage,
    setDownPaymentPercentage,
    annualInterestRate,
    setAnnualInterestRate,
    years,
    setYears,
    system,
    setSystem,
    financingAmount,
    rows,
    summary,
  };

  return (
    <FinancingContext.Provider value={value}>
      {children}
    </FinancingContext.Provider>
  );
}

export function useFinancing() {
  const context = useContext(FinancingContext);
  if (!context) {
    throw new Error(
      'useFinancing deve ser usado dentro de um FinancingProvider',
    );
  }
  return context;
}
