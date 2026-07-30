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

const CHART_COLORS = {
  buy: 'var(--color-chart-buy)',
  rent: 'var(--color-chart-rent)',
  grid: 'var(--color-chart-grid)',
  axis: 'var(--color-chart-axis)',
  tooltipBg: 'var(--color-chart-tooltip-bg)',
  tooltipBorder: 'var(--color-chart-tooltip-border)',
  tooltipText: 'var(--color-chart-tooltip-text)',
} as const;

const ComparisonChart = () => {
  const { yearlyComparison } = useComparison();

  if (!yearlyComparison || yearlyComparison.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 bg-surface-800 border border-border-subtle rounded-3xl p-6 md:p-8 shadow-lg">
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
              stroke={CHART_COLORS.grid}
              opacity={0.4}
            />

            <XAxis
              dataKey="year"
              stroke={CHART_COLORS.axis}
              tickFormatter={(value) => `Ano ${value}`}
              tick={{ fontSize: 12 }}
            />

            <YAxis
              stroke={CHART_COLORS.axis}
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
                backgroundColor: CHART_COLORS.tooltipBg,
                borderColor: CHART_COLORS.tooltipBorder,
                borderRadius: '0.75rem',
                color: CHART_COLORS.tooltipText,
              }}
              formatter={(value: number) => [formatCurrency(value), '']}
              labelFormatter={(label) => `Ano ${label}`}
            />

            <Legend wrapperStyle={{ paddingTop: '20px' }} />

            <Line
              type="monotone"
              dataKey="netWorthA"
              name="Patrimônio (Comprar)"
              stroke={CHART_COLORS.buy}
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />

            <Line
              type="monotone"
              dataKey="netWorthB"
              name="Patrimônio (Alugar)"
              stroke={CHART_COLORS.rent}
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
