import { useComparison } from '../../contexts/ComparisonContext';
import { formatCurrency } from '../../utils/formatters';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

const ComparisonChart = () => {
  const { yearlyComparison } = useComparison();

  if (!yearlyComparison || yearlyComparison.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 bg-surface-800 border border-border-subtle rounded-3xl p-6 md:p-8 shadow-lg animate-in fade-in">
      <h2 className="text-xl font-semibold mb-6 text-brand-50">
        Cruzamento de Patrimônio ao longo do tempo
      </h2>

      <div className="w-full h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={yearlyComparison}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#3f3f46"
              opacity={0.4}
            />

            <XAxis
              dataKey="year"
              stroke="#a1a1aa" 
              tickFormatter={(value) => `Ano ${value}`}
              tick={{ fontSize: 12 }}
            />

            <YAxis
              stroke="#a1a1aa"
              tickFormatter={(value) =>
                new Intl.NumberFormat('pt-BR', {
                  notation: 'compact',
                  compactDisplay: 'short',
                }).format(value)
              }
              tick={{ fontSize: 12 }}
              width={80}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#18181b',
                borderColor: '#27272a',
                borderRadius: '0.75rem',
                color: '#f4f4f5',
              }}
              formatter={(value: number) => [formatCurrency(value), '']}
              labelFormatter={(label) => `Ano ${label}`}
            />

            <Legend wrapperStyle={{ paddingTop: '20px' }} />

            <Line
              type="monotone"
              dataKey="netWorthA"
              name="Patrimônio (Comprar)"
              stroke="#818cf8" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />

            <Line
              type="monotone"
              dataKey="netWorthB"
              name="Patrimônio (Alugar)"
              stroke="#34d399"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-text-dim text-center mt-6">
        Dica: O ponto onde as linhas se cruzam indica o momento exato em que um
        cenário se torna mais vantajoso que o outro.
      </p>
    </div>
  );
};

export default ComparisonChart;
