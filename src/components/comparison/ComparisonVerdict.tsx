import { useComparison } from '../../contexts/ComparisonContext';
import { formatCurrency } from '../../utils/formatters';

const ComparisonVerdict = () => {
  const { winner, difference } = useComparison();

  // Se não houver vencedor calculado (ex: campos zerados ou carregando), exibe fallback
  if (!winner) {
    return (
      <div className="bg-surface-800 border border-border-subtle rounded-3xl p-6 md:p-8 shadow-lg mt-8 flex flex-col items-center justify-center text-center min-h-[200px]">
        <p className="text-text-dim text-sm max-w-md">
          Aguardando dados da simulação. Preencha os valores do financiamento e
          do aluguel para ver o veredito.
        </p>
      </div>
    );
  }

  // Variáveis dinâmicas de estilo e texto baseadas no ganhador
  const isBuyWinner = winner === 'BUY';

  const title = isBuyWinner
    ? 'Vale mais a pena Comprar o Imóvel!'
    : 'Vale mais a pena Alugar e Investir!';

  const highlightColor = isBuyWinner ? 'text-brand-400' : 'text-emerald-400';
  const bgColor = isBuyWinner ? 'bg-brand-900/20' : 'bg-emerald-900/20';
  const borderColor = isBuyWinner
    ? 'border-brand-500/30'
    : 'border-emerald-500/30';

  return (
    <div
      className={`border rounded-3xl p-6 md:p-8 shadow-lg mt-8 text-center transition-colors duration-500 animate-in fade-in slide-in-from-bottom-2 ${bgColor} ${borderColor}`}
    >
      <h2 className="text-sm font-semibold uppercase tracking-wider text-text-dim mb-4">
        O Veredito Financeiro
      </h2>

      <h3 className={`text-2xl md:text-3xl font-bold mb-4 ${highlightColor}`}>
        {title}
      </h3>

      <p className="text-text-dim mb-2 max-w-2xl mx-auto">
        No final do prazo estipulado, o cenário vencedor resulta em um
        patrimônio líquido superior ao outro cenário com uma diferença de:
      </p>

      <p
        className={`text-4xl md:text-5xl font-extrabold my-6 ${highlightColor}`}
      >
        {formatCurrency(difference)}
      </p>

      <p className="text-xs text-text-dim/70 max-w-xl mx-auto mt-6">
        *O <strong>Patrimônio Líquido</strong> no cenário de compra considera o
        valor de mercado atualizado do imóvel subtraído da dívida restante. No
        cenário de aluguel, considera o saldo final dos seus investimentos.
      </p>
    </div>
  );
};

export default ComparisonVerdict;
