import { useComparison } from '../../contexts/ComparisonContext';
import Input from '../ui/Input';

const ComparisonForm = () => {
  const {
    monthlyRent,
    setMonthlyRent,
    annualPropertyAppreciation,
    setAnnualPropertyAppreciation,
  } = useComparison();
  const errors: Record<string, string> = {};

  if (monthlyRent < 0) {
    errors.monthlyRent = 'O valor do aluguel não pode ser negativo.';
  }

  if (annualPropertyAppreciation < 0) {
    errors.annualPropertyAppreciation =
      'A expectativa de valorização não pode ser negativa.';
  }

  return (
    <form className="p-6 md:p-8 bg-surface-800 border border-border-subtle rounded-3xl text-text-main shadow-lg">
      <h2 className="text-xl font-semibold mb-6 text-brand-50">
        Parâmetros do Cenário B (Alugar)
      </h2>
      <p className="text-text-dim text-sm mb-6">
        Simule o valor de um aluguel equivalente ao imóvel que você deseja
        comprar, e qual a expectativa de valorização anual desse imóvel.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Aluguel Mensal Equivalente (R$)"
          type="number"
          min="0"
          value={monthlyRent || ''}
          onChange={(e) => setMonthlyRent(Number(e.target.value))}
          error={errors.monthlyRent}
          placeholder="Ex: 2500"
        />
        <Input
          label="Valorização Anual do Imóvel (%)"
          type="number"
          step="0.1"
          min="0"
          value={
            annualPropertyAppreciation || annualPropertyAppreciation === 0
              ? Number((annualPropertyAppreciation * 100).toFixed(2))
              : ''
          }
          onChange={(e) =>
            setAnnualPropertyAppreciation(Number(e.target.value) / 100)
          }
          error={errors.annualPropertyAppreciation}
          placeholder="Ex: 4.5"
        />
      </div>
    </form>
  );
};

export default ComparisonForm;
