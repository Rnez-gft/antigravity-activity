import React from 'react';
import { Database, AlertTriangle } from 'lucide-react';

export const StatCardSkeleton: React.FC = () => {
  return (
    <div className="fintech-card stat-card">
      <div className="stat-header">
        <div className="skeleton skeleton-icon"></div>
        <div className="skeleton skeleton-title"></div>
      </div>
      <div className="skeleton skeleton-value" style={{ marginTop: '0.25rem' }}></div>
    </div>
  );
};

export const ChartSkeleton: React.FC = () => {
  return (
    <div className="chart-container" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="skeleton" style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-sm)', opacity: 0.7 }}></div>
    </div>
  );
};

export const EmptyState: React.FC = () => {
  return (
    <div className="loading-container" style={{ textAlign: 'center' }}>
      <Database size={48} color="var(--text-secondary)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
      <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Sin datos</h3>
      <p style={{ color: 'var(--text-secondary)' }}>No hay datos históricos disponibles para este periodo.</p>
    </div>
  );
};

interface ErrorStateProps {
  message: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message }) => {
  return (
    <div className="loading-container" style={{ textAlign: 'center' }}>
      <AlertTriangle size={48} color="var(--danger)" style={{ marginBottom: '1rem', opacity: 0.8 }} />
      <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Error de conexión</h3>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto', lineHeight: '1.5' }}>
        {message}
      </p>
    </div>
  );
};
