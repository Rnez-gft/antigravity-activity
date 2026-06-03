import React, { memo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  TooltipProps,
  Legend
} from 'recharts';
import { ChartDataPoint } from '../types/crypto';

interface Props {
  data: ChartDataPoint[];
  mainName: string;
  compareName?: string;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value);
};

// Tooltip Personalizado con soporte para comparativa
const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-sm)',
        padding: '12px',
        boxShadow: 'var(--shadow-card)',
        minWidth: '150px'
      }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '8px', fontWeight: 500 }}>
          {label}
        </p>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: index === 0 && payload.length > 1 ? '4px' : '0' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: entry.color }}></div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{entry.name}:</span>
            <span style={{ color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 600 }}>
              {entry.value !== undefined ? formatCurrency(entry.value) : ''}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Componente memoizado para evitar renders innecesarios
export const PriceChart: React.FC<Props> = memo(({ data, mainName, compareName }) => {
  if (!data || data.length === 0) return null;

  const prices = data.map(d => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const padding = (maxPrice - minPrice) * 0.05;

  let minCompPrice = 0, maxCompPrice = 0, compPadding = 0;
  if (compareName) {
    const compPrices = data.filter(d => d.comparePrice !== undefined).map(d => d.comparePrice as number);
    if (compPrices.length > 0) {
      minCompPrice = Math.min(...compPrices);
      maxCompPrice = Math.max(...compPrices);
      compPadding = (maxCompPrice - minCompPrice) * 0.05;
    }
  }

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorMain" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fcd535" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#fcd535" stopOpacity={0.0}/>
            </linearGradient>
            <linearGradient id="colorCompare" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#627EEA" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#627EEA" stopOpacity={0.0}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="var(--border-color)" 
            vertical={false} 
          />
          
          <XAxis 
            dataKey="timestamp" 
            stroke="var(--text-secondary)" 
            fontSize={11}
            tickLine={false}
            axisLine={false}
            minTickGap={40}
            dy={10}
          />
          
          {/* Eje principal a la derecha */}
          <YAxis 
            yAxisId="right"
            orientation="right"
            domain={[minPrice - padding, maxPrice + padding]}
            tickFormatter={(value) => value >= 1000 ? `$${(value/1000).toFixed(1)}k` : `$${value.toFixed(2)}`}
            stroke="var(--text-secondary)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            width={60}
            dx={5}
            tickCount={6}
          />

          {/* Eje secundario a la izquierda para comparativa */}
          {compareName && (
            <YAxis 
              yAxisId="left"
              orientation="left"
              domain={[minCompPrice - compPadding, maxCompPrice + compPadding]}
              tickFormatter={(value) => value >= 1000 ? `$${(value/1000).toFixed(1)}k` : `$${value.toFixed(2)}`}
              stroke="#627EEA"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              width={60}
              dx={-5}
              tickCount={6}
            />
          )}
          
          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ stroke: 'var(--border-color)', strokeWidth: 1, strokeDasharray: '4 4' }}
          />

          {compareName && (
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconType="circle"
              wrapperStyle={{ fontSize: '12px', color: 'var(--text-primary)', paddingTop: '10px' }}
            />
          )}
          
          <Area 
            yAxisId="right"
            name={mainName}
            type="monotone" 
            dataKey="price" 
            stroke="#fcd535" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorMain)"
            activeDot={{ r: 4, fill: '#fcd535', stroke: '#181a20', strokeWidth: 2 }}
            animationDuration={800}
            isAnimationActive={true}
          />

          {compareName && (
            <Area 
              yAxisId="left"
              name={compareName}
              type="monotone" 
              dataKey="comparePrice" 
              stroke="#627EEA" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorCompare)"
              activeDot={{ r: 4, fill: '#627EEA', stroke: '#181a20', strokeWidth: 2 }}
              animationDuration={800}
              isAnimationActive={true}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

PriceChart.displayName = 'PriceChart';
