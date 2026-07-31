export function calculateMonthlyRate(annualInterestRate: number): number {
  return Math.pow(1 + annualInterestRate, 1 / 12) - 1;
}
