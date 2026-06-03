import React from 'react';
import { LucideIcon } from 'lucide-react';

interface Props {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: string;
  isPercentage?: boolean;
}

export const StatCard: React.FC<Props> = ({ title, value, icon: Icon, color = '#848e9c', isPercentage = false }) => {
  let displayColor = color;
  
  if (isPercentage && typeof value === 'number') {
    displayColor = value >= 0 ? 'var(--success)' : 'var(--danger)';
  }

  const formatValue = () => {
    if (isPercentage && typeof value === 'number') {
      const prefix = value >= 0 ? '+' : '';
      return `${prefix}${value.toFixed(2)}%`;
    }
    return value;
  };

  return (
    <div className="fintech-card stat-card">
      <div className="stat-header">
        <div className="stat-icon-wrapper" style={{ color: displayColor }}>
          <Icon size={16} strokeWidth={2.5} />
        </div>
        <span className="stat-title">{title}</span>
      </div>
      <div className="stat-value" style={{ color: isPercentage ? displayColor : 'var(--text-primary)' }}>
        {formatValue()}
      </div>
    </div>
  );
};
