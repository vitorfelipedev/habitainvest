export interface CompoundInterestParams {
  initialInvestment: number;
  monthlyContribution: number;
  annualInterestRate: number;
  months: number;
}

export interface MonthlyInvestmentRecord {
  month: number;
  earnedInterest: number;
  totalInvested: number;
  totalBalance: number;
}

export interface AdjustInflationParams {
  totalMoney: number;
  annualInflationRate: number;
  months: number;
}
