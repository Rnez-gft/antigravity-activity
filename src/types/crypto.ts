export interface CoinData {
  prices: [number, number][];
  total_volumes: [number, number][];
}

export interface ChartDataPoint {
  timestamp: string;
  price: number;
  comparePrice?: number;
}

export type CryptoId = 'bitcoin' | 'ethereum' | 'solana' | 'ripple' | 'binancecoin';
export type Period = '1' | '7' | '30';

export interface CryptoOption {
  id: CryptoId;
  name: string;
  symbol: string;
}

export const CRYPTOCURRENCIES: CryptoOption[] = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'solana', name: 'Solana', symbol: 'SOL' },
  { id: 'ripple', name: 'XRP', symbol: 'XRP' },
  { id: 'binancecoin', name: 'Binance Coin', symbol: 'BNB' }
];

export const PERIODS = [
  { value: '1', label: '1 Día' },
  { value: '7', label: '7 Días' },
  { value: '30', label: '30 Días' }
];
