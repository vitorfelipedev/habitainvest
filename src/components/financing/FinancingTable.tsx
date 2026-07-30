import { useFinancing } from '../../contexts/FinancingContext';
import { formatCurrency } from '../../utils/formatters';

const FinancingTable = () => {
  const { rows } = useFinancing();

  if (!rows || rows.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 bg-surface-800 border border-border-subtle rounded-3xl overflow-hidden shadow-lg">
      <div className="p-6 md:px-8 md:pt-8 md:pb-4 border-b border-border-subtle">
        <h2 className="text-xl font-semibold text-brand-50">
          Evolução da Dívida
        </h2>
      </div>

      <div className="overflow-x-auto max-h-[500px] overflow-y-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead className="bg-surface-900 sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Mês
              </th>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Prestação
              </th>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Amortização
              </th>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Juros
              </th>
              <th className="py-4 px-6 text-sm font-medium text-text-dim border-b border-border-subtle">
                Saldo Devedor
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border-subtle">
            {rows.map((row) => (
              <tr
                key={row.installmentNumber}
                className="hover:bg-surface-900/50 transition-colors"
              >
                <td className="py-3 px-6 text-sm text-text-main">
                  {row.installmentNumber}
                </td>
                <td className="py-3 px-6 text-sm font-medium text-text-main">
                  {formatCurrency(row.installmentAmount)}
                </td>
                <td className="py-3 px-6 text-sm text-text-dim">
                  {formatCurrency(row.amortization)}
                </td>
                <td className="py-3 px-6 text-sm text-text-dim">
                  {formatCurrency(row.interest)}
                </td>
                <td className="py-3 px-6 text-sm text-text-main">
                  {formatCurrency(row.remainingBalance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FinancingTable;
