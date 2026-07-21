export type AmortizationSystem = 'SAC' | 'Price';

export interface FinancingSimulationParams {
  financingAmount: number;
  annualInterestRate: number;
  months: number;
}

export interface InstallmentFinancing {
  installmentNumber: number;
  amortization: number;
  interest: number;
  remainingBalance: number;
  installmentAmount: number;
}

export interface RealEstateAppreciationParams {
  propertyValue: number;
  annualValorizationRate: number;
  months: number;
}
