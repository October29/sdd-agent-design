/**
 * Component: KPICard
 * Domain: Implementation
 * Skill: sdd-apply (code writing)
 */

import React from 'react';
import type { KPIData } from '../types/dashboard';
import { formatCurrency, formatPercentage, formatNumber, calculateTrend } from '../utils/formatters';

interface KPICardProps {
  data: KPIData;
}

const SparklineChart: React.FC<{ data: number[]; trend: 'up' | 'down' | 'neutral' }> = ({ 
  data, 
  trend 
}) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 60;
    const y = 20 - ((value - min) / range) * 16;
    return `${x},${y}`;
  }).join(' ');
  
  const color = trend === 'up' ? '#22c55e' : trend === 'down' ? '#ef4444' : '#6b7280';
  
  return (
    <svg width="60" height="24" className="sparkline">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        points={points}
      />
    </svg>
  );
};

export const KPICard: React.FC<KPICardProps> = ({ data }) => {
  const { trend, percentage } = calculateTrend(data.value, data.previousValue);
  
  const formatValue = (value: number, format: KPIData['format']) => {
    switch (format) {
      case 'currency': return formatCurrency(value);
      case 'percentage': return formatPercentage(value);
      case 'number': return formatNumber(value);
      default: return value.toString();
    }
  };
  
  const trendColor = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-600',
  }[trend];
  
  const trendIcon = {
    up: '↑',
    down: '↓',
    neutral: '−',
  }[trend];
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            {data.label}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            {formatValue(data.value, data.format)}
          </p>
          <div className={`flex items-center gap-1 mt-2 ${trendColor}`}>
            <span className="text-lg">{trendIcon}</span>
            <span className="text-sm font-medium">
              {formatPercentage(percentage)}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
              vs mes anterior
            </span>
          </div>
        </div>
        <div className="flex-shrink-0">
          <SparklineChart data={data.sparklineData} trend={trend} />
        </div>
      </div>
    </div>
  );
};
