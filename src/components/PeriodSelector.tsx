import React from 'react';
import { PERIODS, Period } from '../types/crypto';

interface Props {
  selected: Period;
  onChange: (period: Period) => void;
}

export const PeriodSelector: React.FC<Props> = ({ selected, onChange }) => {
  return (
    <div className="selector-group">
      <label htmlFor="period-select" className="selector-label">
        Período
      </label>
      <select
        id="period-select"
        value={selected}
        onChange={(e) => onChange(e.target.value as Period)}
      >
        {PERIODS.map((period) => (
          <option key={period.value} value={period.value}>
            {period.label}
          </option>
        ))}
      </select>
    </div>
  );
};
