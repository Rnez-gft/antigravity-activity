import { useState, useEffect } from 'react';
import { fetchCoinData } from '../services/api';
import { CryptoId, Period, ChartDataPoint } from '../types/crypto';

interface UseCoinDataReturn {
  chartData: ChartDataPoint[];
  currentPrice: number | null;
  currentVolume: number | null;
  percentageChange: number | null;
  highPrice: number | null;
  lowPrice: number | null;
  loading: boolean;
  error: string | null;
}

export const useCoinData = (coinId: CryptoId, period: Period, compareCoinId?: CryptoId | null): UseCoinDataReturn => {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [currentPrice, setCurrentPrice] = useState<number | null>(null);
  const [currentVolume, setCurrentVolume] = useState<number | null>(null);
  const [percentageChange, setPercentageChange] = useState<number | null>(null);
  const [highPrice, setHighPrice] = useState<number | null>(null);
  const [lowPrice, setLowPrice] = useState<number | null>(null);
  
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const fetchPromises = [fetchCoinData(coinId, period)];
        if (compareCoinId) {
          fetchPromises.push(fetchCoinData(compareCoinId, period));
        }

        const results = await Promise.all(fetchPromises);
        const data = results[0];
        const compareData = results.length > 1 ? results[1] : null;
        
        if (isMounted) {
          const prices = data.prices.map(item => item[1]);
          
          // Crear un mapa para la data comparativa si existe
          const compareMap = new Map<string, number>();
          if (compareData) {
            compareData.prices.forEach(item => {
              const d = new Date(item[0]);
              const t = period === '1' 
                ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : d.toLocaleDateString([], { month: 'short', day: 'numeric' });
              compareMap.set(t, item[1]);
            });
          }
          
          const formattedData: ChartDataPoint[] = data.prices.map((item) => {
            const date = new Date(item[0]);
            const timestamp = period === '1' 
              ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              : date.toLocaleDateString([], { month: 'short', day: 'numeric' });
              
            const point: ChartDataPoint = { timestamp, price: item[1] };
            
            if (compareData) {
              const compPrice = compareMap.get(timestamp);
              if (compPrice !== undefined) {
                point.comparePrice = compPrice;
              }
            }
            
            return point;
          });
          
          setChartData(formattedData);
          
          if (data.prices.length > 0) {
            const currentP = prices[prices.length - 1];
            const firstP = prices[0];
            
            setCurrentPrice(currentP);
            setHighPrice(Math.max(...prices));
            setLowPrice(Math.min(...prices));
            
            if (firstP > 0) {
              setPercentageChange(((currentP - firstP) / firstP) * 100);
            } else {
              setPercentageChange(0);
            }
          }
          
          if (data.total_volumes.length > 0) {
            setCurrentVolume(data.total_volumes[data.total_volumes.length - 1][1]);
          }
        }
      } catch (err) {
        if (isMounted) {
          setError('No se pudieron obtener los datos. CoinGecko podría estar limitando las peticiones (Rate Limit). Intenta de nuevo en un minuto.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [coinId, period, compareCoinId]);

  return { chartData, currentPrice, currentVolume, percentageChange, highPrice, lowPrice, loading, error };
};
