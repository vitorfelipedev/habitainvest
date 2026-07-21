import { useFinancing } from '../../contexts/FinancingContext';
import Input from '../ui/Input';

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
          min="0"
        />

        <Input
          label="Entrada (%)"
          type="number"
          value={downPaymentPercentage || ''}
          onChange={(e) => setDownPaymentPercentage(Number(e.target.value))}
          min="0"
          max="100"
        />

        <Input
          label="Taxa de Juros Anual (%)"
          type="number"
          step="0.1"
          min="0"
          value={
            annualInterestRate
              ? Number((annualInterestRate * 100).toFixed(2))
              : ''
          }
          onChange={(e) => setAnnualInterestRate(Number(e.target.value) / 100)}
        />

        <Input
          label="Prazo (Anos)"
          type="number"
          value={years || ''}
          onChange={(e) => setYears(Number(e.target.value))}
          min="1"
        />

        <div className="md:col-span-2 mt-2">
          <label className="text-text-dim block mb-2 font-semibold text-medium pl-1">
            Sistema de Amortização
          </label>
          <div className="flex bg-surface-900 p-1 rounded-xl border border-border-subtle">
            <button
              type="button"
              onClick={() => setSystem('SAC')}
              className={`flex-1 py-2 text-medium font-medium rounded-lg  transition-colors ${
                system === 'SAC'
                  ? 'bg-brand-500 text-white shadow-sm '
                  : 'text-text-dim hover:text-text-main'
              }`}
            >
              SAC (Decrescente)
            </button>
            <button
              type="button"
              onClick={() => setSystem('Price')}
              className={`flex-1 py-2 text-medium font-medium rounded-lg transition-colors ${
                system === 'Price'
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'text-text-dim hover:text-text-main'
              }`}
            >
              Price (Fixa)
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default FinancingForm;
