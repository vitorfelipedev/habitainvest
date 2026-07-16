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

export interface AdjustInflationParams {
  totalMoney: number;
  annualInflationRate: number;
  months: number;
}
