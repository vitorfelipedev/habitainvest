import { useFinancing } from '../../contexts/FinancingContext';
import type { AmortizationSystem } from '../../types/financing';
import Input from '../ui/Input';
import ToggleGroup from '../ui/ToggleGroup';

const FinancingForm = () => {
  const {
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
  } = useFinancing();
  const errors: Record<string, string> = {};
  if (propertyValue <= 0) {
    errors.propertyValue = 'O valor do imóvel deve ser maior que zero.';
  }

  if (downPaymentPercentage < 0 || downPaymentPercentage >= 100) {
    errors.downPaymentPercentage = 'A entrada deve estar entre 0% e 99%.';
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
        Parâmetros do Financiamento
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Valor do Imóvel (R$)"
          type="number"
          value={propertyValue || ''}
          onChange={(e) => setPropertyValue(Number(e.target.value))}
          error={errors.propertyValue} // Injeta o erro se existir
          min="0"
        />

        <Input
          label="Entrada (%)"
          type="number"
          value={downPaymentPercentage || ''}
          onChange={(e) => setDownPaymentPercentage(Number(e.target.value))}
          error={errors.downPaymentPercentage} // Injeta o erro se existir
          min="0"
          max="99"
        />

        <Input
          label="Taxa de Juros Anual (%)"
          type="number"
          step="0.1"
          min="0.1"
          // O contexto guarda 0.1 (matemático), o input exibe 10 (visual)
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
        <ToggleGroup<AmortizationSystem>
          className="md:col-span-2 mt-2"
          label="Sistema de Amortização"
          value={system}
          onChange={setSystem}
          options={[
            { label: 'SAC (Decrescente)', value: 'SAC' },
            { label: 'Price (Fixa)', value: 'Price' },
          ]}
        />
      </div>
    </form>
  );
};

export default FinancingForm;
