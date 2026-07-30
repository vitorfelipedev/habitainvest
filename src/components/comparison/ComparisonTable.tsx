import { useComparison } from '../../contexts/ComparisonContext';
import { formatCurrency } from '../../utils/formatters';

const ComparisonTable = () => {
  const { yearlyComparison } = useComparison();

  if (!yearlyComparison || yearlyComparison.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 bg-surface-800 border border-border-subtle rounded-3xl p-6 shadow-lg animate-in fade-in">
      <h2 className="text-xl font-semibold mb-6 text-brand-50">
        Evolução do Patrimônio Ano a Ano
      </h2>

      <div className="overflow-x-auto rounded-xl border border-border-subtle">
        <table className="w-full text-left text-sm text-text-main whitespace-nowrap">
          <thead className="bg-surface-900 text-text-dim uppercase tracking-wider sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 font-medium">Ano</th>
              <th className="px-6 py-4 font-medium text-brand-200">
                Patrimônio (Comprar)
              </th>
              <th className="px-6 py-4 font-medium text-emerald-200">
                Patrimônio (Alugar)
              </th>
              <th className="px-6 py-4 font-medium">Valor do Imóvel</th>
              <th className="px-6 py-4 font-medium">Saldo Devedor</th>
              <th className="px-6 py-4 font-medium">Saldo Investido</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {yearlyComparison.map((row) => {
              const isBuyWinning = row.netWorthA > row.netWorthB;

              return (
                <tr
                  key={row.year}
                  className="hover:bg-surface-900/50 transition-colors"
                >
                  <td className="px-6 py-4 font-semibold text-text-main">
                    Ano {row.year}
                  </td>

                  <td
                    className={`px-6 py-4 font-medium ${isBuyWinning ? 'text-brand-400' : 'text-text-main'}`}
                  >
                    {formatCurrency(row.netWorthA)}
                  </td>

                  <td
                    className={`px-6 py-4 font-medium ${!isBuyWinning ? 'text-emerald-400' : 'text-text-main'}`}
                  >
                    {formatCurrency(row.netWorthB)}
                  </td>

                  <td className="px-6 py-4 text-text-dim">
                    {formatCurrency(row.propertyValue)}
                  </td>
                  <td className="px-6 py-4 text-text-dim">
                    {formatCurrency(row.remainingDebt)}
                  </td>

                  <td className="px-6 py-4 text-text-dim">
                    {formatCurrency(row.investmentBalance)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparisonTable;
