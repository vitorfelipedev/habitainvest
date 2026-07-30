import { useFinancing } from '../../contexts/FinancingContext';
import { formatCurrency } from '../../utils/formatters';

const FinancingSummary = () => {
  const { summary } = useFinancing();

  if (!summary) {
    return (
      <div className="bg-surface-800 border border-border-subtle rounded-3xl p-6 md:p-8 shadow-lg mt-8 flex flex-col items-center justify-center text-center min-h-[200px]">
        <h2 className="text-xl font-semibold mb-2 text-brand-50">
          Resumo da Simulação
        </h2>
        <p className="text-text-dim text-sm">
          Não foi possível exibir os cálculos. Preencha todos os parâmetros no
          formulário acima para visualizar o resumo.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface-800 border border-border-subtle rounded-3xl p-6 md:p-8 shadow-lg mt-8">
      <h2 className="text-xl font-semibold mb-6 text-brand-50">
        Resumo da Simulação
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-900 p-4 rounded-2xl border border-border-subtle">
          <p className="text-sm text-text-dim mb-1">Primeira Parcela</p>
          <p className="text-xl font-bold text-text-main">
            {formatCurrency(summary.firstInstallment)}
          </p>
        </div>

        <div className="bg-surface-900 p-4 rounded-2xl border border-border-subtle">
          <p className="text-sm text-text-dim mb-1">Última Parcela</p>
          <p className="text-xl font-bold text-text-main">
            {formatCurrency(summary.lastInstallment)}
          </p>
        </div>

        <div className="bg-surface-900 p-4 rounded-2xl border border-border-subtle">
          <p className="text-sm text-text-dim mb-1">Total de Juros Pagos</p>
          <p className="text-xl font-bold text-warning-500">
            {formatCurrency(summary.totalInterest)}
          </p>
        </div>

        <div className="bg-brand-900/30 p-4 rounded-2xl border border-brand-500/30">
          <p className="text-sm text-brand-200 mb-1">Custo Final do Imóvel</p>
          <p className="text-xl font-bold text-brand-400">
            {formatCurrency(summary.finalPropertyCost)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinancingSummary;
