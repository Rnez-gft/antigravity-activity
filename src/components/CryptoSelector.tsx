import React from 'react';
import { CRYPTOCURRENCIES, CryptoId } from '../types/crypto';

interface Props {
  selected: CryptoId;
  onChange: (id: CryptoId) => void;
}

export const CryptoSelector: React.FC<Props> = ({ selected, onChange }) => {
  return (
    <div className="selector-group">
      <label htmlFor="crypto-select" className="selector-label">
        Criptomoneda
      </label>
      <select
        id="crypto-select"
        value={selected}
        onChange={(e) => onChange(e.target.value as CryptoId)}
      >
        {CRYPTOCURRENCIES.map((crypto) => (
          <option key={crypto.id} value={crypto.id}>
            {crypto.name} ({crypto.symbol})
          </option>
        ))}
      </select>
    </div>
  );
};
