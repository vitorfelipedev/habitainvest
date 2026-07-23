import { useInvestment } from '../../contexts/InvestmentContext';
import Input from '../ui/Input';

const InvestmentForm = () => {
  const {
    investmentValue,
    setInvestmentValue,
    monthlyContribution,
    setMonthlyContribution,
    annualInterestRate,
    setAnnualInterestRate,
    years,
    setYears,
  } = useInvestment();

  const errors: Record<string, string> = {};

  // Mensagem de erro mais clara e direta
  if (investmentValue <= 0 && monthlyContribution <= 0) {
    errors.investment =
      'Informe pelo menos um valor inicial ou um aporte mensal maior que zero.';
  }

  if (annualInterestRate <= 0) {
    errors.annualInterestRate = 'A taxa de juros deve ser maior que zero.';
  }

  if (years < 1) {
    errors.years = 'O prazo mínimo é de 1 ano.';
  }

  return (
    <form className="p-6 md:p-8 bg-surface-800 border border-border-subtle rounded-3xl text-text-main shadow-lg">
      <h2 className="text-xl font-semibold mb-6 text-brand-50">
        Parâmetros de Investimento
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Investimento Inicial (R$)"
          type="number"
          value={investmentValue || ''}
          onChange={(e) => setInvestmentValue(Number(e.target.value))}
          error={errors.investment}
          min="0"
        />

        <Input
          label="Aporte Mensal (R$)"
          type="number"
          value={monthlyContribution || ''}
          onChange={(e) => setMonthlyContribution(Number(e.target.value))}
          error={errors.investment}
          min="0"
        />

        <Input
          label="Taxa de Rendimento Anual (%)"
          type="number"
          step="0.1"
          min="0.1"
          value={
            annualInterestRate
              ? Number((annualInterestRate * 100).toFixed(2))
              : ''
          }
          onChange={(e) => setAnnualInterestRate(Number(e.target.value) / 100)}
          error={errors.annualInterestRate}
        />

        <Input
          label="Prazo (Anos)"
          type="number"
          value={years || ''}
          onChange={(e) => setYears(Number(e.target.value))}
          error={errors.years}
          min="1"
        />
      </div>
    </form>
  );
};

export default InvestmentForm;
