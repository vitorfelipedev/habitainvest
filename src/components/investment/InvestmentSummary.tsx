import { useInvestment } from '../../contexts/InvestmentContext';
import { formatCurrency } from '../../utils/formatters';

const InvestmentSummary = () => {
  const { summary } = useInvestment();

  if (!summary) {
    return (
      <div className="bg-surface-800 border border-border-subtle rounded-3xl p-6 md:p-8 shadow-lg mt-8 flex flex-col items-center justify-center text-center min-h-[200px]">
        <h2 className="text-xl font-semibold mb-2 text-brand-50">
          Resumo da Simulação
        </h2>
        <p className="text-text-dim text-sm max-w-md">
          Não foi possível exibir os cálculos. Preencha todos os parâmetros no
          formulário acima para visualizar o resumo.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface-800 border border-border-subtle rounded-3xl p-6 md:p-8 shadow-lg mt-8 animate-in fade-in slide-in-from-bottom-2">
      <h2 className="text-xl font-semibold mb-6 text-brand-50">
        Resumo da Simulação
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Card: Total Investido (Dinheiro do bolso) */}
        <div className="bg-surface-900 p-4 rounded-2xl border border-border-subtle">
          <p className="text-sm text-text-dim mb-1">
            Total Investido (Do seu bolso)
          </p>
          <p className="text-xl font-bold text-text-main">
            {formatCurrency(summary.totalInvestment)}
          </p>
        </div>

        <div className="bg-surface-900 p-4 rounded-2xl border border-border-subtle">
          <p className="text-sm text-text-dim mb-1">Total de Juros Ganhos</p>
          <p className="text-xl font-bold text-emerald-500">
            {formatCurrency(summary.totalInterest)}
          </p>
        </div>

        <div className="bg-brand-900/30 p-4 rounded-2xl border border-brand-500/30">
          <p className="text-sm text-brand-200 mb-1">Valor Final Acumulado</p>
          <p className="text-xl font-bold text-brand-400">
            {formatCurrency(summary.finalTotal)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvestmentSummary;
