import React, { useState } from 'react';
import { DollarSign, Activity, ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, Layers } from 'lucide-react';
import { CryptoSelector } from './components/CryptoSelector';
import { PeriodSelector } from './components/PeriodSelector';
import { StatCard } from './components/StatCard';
import { PriceChart } from './components/PriceChart';
import { StatCardSkeleton, ChartSkeleton, EmptyState, ErrorState } from './components/States';
import { useCoinData } from './hooks/useCoinData';
import { CryptoId, Period, CRYPTOCURRENCIES } from './types/crypto';

function App() {
  const [cryptoId, setCryptoId] = useState<CryptoId>('bitcoin');
  const [period, setPeriod] = useState<Period>('1');
  const [isComparing, setIsComparing] = useState<boolean>(false);

  // Determinar con quién comparar (Si es BTC comparo con ETH, si es otro, comparo con BTC)
  const compareCoinId: CryptoId | null = isComparing 
    ? (cryptoId === 'bitcoin' ? 'ethereum' : 'bitcoin') 
    : null;

  const { chartData, currentPrice, currentVolume, percentageChange, highPrice, lowPrice, loading, error } = useCoinData(cryptoId, period, compareCoinId);

  const selectedCrypto = CRYPTOCURRENCIES.find(c => c.id === cryptoId);
  const compareCrypto = compareCoinId ? CRYPTOCURRENCIES.find(c => c.id === compareCoinId) : undefined;

  const formatCurrency = (value: number | null) => {
    if (value === null) return '---';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: value < 1 ? 4 : 2,
      maximumFractionDigits: value < 1 ? 4 : 2,
    }).format(value);
  };

  const formatCompactNumber = (number: number | null) => {
    if (number === null) return '---';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(number);
  };

  const renderKPIs = () => {
    if (loading) {
      return (
        <>
          {Array.from({ length: 5 }).map((_, index) => (
            <StatCardSkeleton key={index} />
          ))}
        </>
      );
    }

    return (
      <>
        <StatCard 
          title="Precio Actual"
          value={formatCurrency(currentPrice)}
          icon={DollarSign}
        />
        <StatCard 
          title={`Cambio (${period}d)`}
          value={percentageChange !== null ? percentageChange : '---'}
          icon={percentageChange !== null && percentageChange >= 0 ? TrendingUp : TrendingDown}
          isPercentage={true}
        />
        <StatCard 
          title="Máx. Histórico"
          value={formatCurrency(highPrice)}
          icon={ArrowUpRight}
        />
        <StatCard 
          title="Mín. Histórico"
          value={formatCurrency(lowPrice)}
          icon={ArrowDownRight}
        />
        <StatCard 
          title="Volumen (24h)"
          value={formatCompactNumber(currentVolume)}
          icon={Activity}
        />
      </>
    );
  };

  const renderChartArea = () => {
    if (loading) {
      return <ChartSkeleton />;
    }
    
    if (error) {
      return <ErrorState message={error} />;
    }

    if (!chartData || chartData.length === 0) {
      return <EmptyState />;
    }

    return (
      <PriceChart 
        data={chartData} 
        mainName={selectedCrypto?.symbol || 'Principal'} 
        compareName={compareCrypto?.symbol} 
      />
    );
  };

  return (
    <div className="app-container">
      <header>
        <div>
          <h1>Mercados</h1>
          <p className="subtitle">Explora las cotizaciones en tiempo real</p>
        </div>
        
        <div className="controls-container" style={{ minWidth: '300px' }}>
          {/* Botón de comparación */}
          <div className="selector-group" style={{ justifyContent: 'flex-end', paddingBottom: '2px' }}>
            <button 
              onClick={() => setIsComparing(!isComparing)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: isComparing ? 'rgba(41, 98, 255, 0.15)' : 'var(--bg-card)',
                color: isComparing ? 'var(--accent-blue)' : 'var(--text-secondary)',
                border: `1px solid ${isComparing ? 'var(--accent-blue)' : 'var(--border-color)'}`,
                padding: '0.875rem 1rem',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                transition: 'all 0.2s',
                height: '46px'
              }}
            >
              <Layers size={18} />
              {isComparing ? `Ocultar ${cryptoId === 'bitcoin' ? 'ETH' : 'BTC'}` : `Comparar con ${cryptoId === 'bitcoin' ? 'ETH' : 'BTC'}`}
            </button>
          </div>

          <CryptoSelector selected={cryptoId} onChange={setCryptoId} />
          <PeriodSelector selected={period} onChange={setPeriod} />
        </div>
      </header>

      {/* Sección de KPIs */}
      <div className="stats-grid">
        {renderKPIs()}
      </div>

      {/* Sección del Gráfico */}
      <div className="fintech-card chart-section">
        <div className="chart-header">
          <h2 className="chart-title">
            Gráfico de Precio de {selectedCrypto?.name} ({selectedCrypto?.symbol})
            {isComparing && compareCrypto && ` vs ${compareCrypto.name} (${compareCrypto.symbol})`}
          </h2>
        </div>
        
        {renderChartArea()}
      </div>
    </div>
  );
}

export default App;
