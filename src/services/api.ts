import axios from 'axios';
import { CoinData, CryptoId, Period } from '../types/crypto';

const API_BASE_URL = 'https://api.coingecko.com/api/v3';

export const fetchCoinData = async (coinId: CryptoId, days: Period): Promise<CoinData> => {
  try {
    const response = await axios.get<CoinData>(
      `${API_BASE_URL}/coins/${coinId}/market_chart`,
      {
        params: {
          vs_currency: 'usd',
          days: days,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching coin data:', error);
    throw error;
  }
};
