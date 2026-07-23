import { useInvestment } from '../../contexts/InvestmentContext';
import { formatCurrency } from '../../utils/formatters';

const InvestmentTable = () => {
  const { rows } = useInvestment();
  if (!rows || rows.length === 0) return null;

  return (
    <div className="bg-surface-800 border border-border-subtle rounded-3xl p-6 md:p-8 shadow-lg mt-8 animate-in fade-in slide-in-from-bottom-4">
      <h2 className="text-xl font-semibold mb-6 text-brand-50">
        Evolução Mensal
      </h2>
      <div className="overflow-x-auto max-h-[500px] overflow-y-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead className="bg-surface-900 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Mês
              </th>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Total Investido
              </th>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Rendimento (Mês)
              </th>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Saldo Acumulado
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border-subtle/50">
            {rows.map((row) => (
              <tr
                key={row.month}
                className="hover:bg-surface-800/80 transition-colors"
              >
                <td className="py-3 px-6 text-sm text-text-main font-medium">
                  {row.month}
                </td>
                <td className="py-3 px-6 text-sm text-text-main">
                  {formatCurrency(row.totalInvested)}
                </td>
                <td className="py-3 px-6 text-sm text-emerald-400">
                  +{formatCurrency(row.earnedInterest)}
                </td>
                <td className="py-3 px-6 text-sm font-semibold text-brand-300">
                  {formatCurrency(row.totalBalance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvestmentTable;
