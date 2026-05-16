/**
 * Utils: Formatters
 * Domain: Implementation
 * Skill: sdd-apply (code writing)
 */

import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatPercentage = (value: number): string => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
};

export const formatNumber = (value: number): string => {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}k`;
  }
  return value.toString();
};

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'dd MMM yyyy', { locale: es });
};

export const formatDateShort = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'dd/MM', { locale: es });
};

export const calculateTrend = (current: number, previous: number): {
  trend: 'up' | 'down' | 'neutral';
  percentage: number;
} => {
  if (previous === 0) {
    return { trend: current > 0 ? 'up' : 'neutral', percentage: 100 };
  }
  
  const diff = current - previous;
  const percentage = (diff / previous) * 100;
  
  const threshold = 0.1; // 0.1% threshold for neutral
  
  if (Math.abs(percentage) < threshold) {
    return { trend: 'neutral', percentage: 0 };
  }
  
  return {
    trend: percentage > 0 ? 'up' : 'down',
    percentage: Math.abs(percentage),
  };
};
