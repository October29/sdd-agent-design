/**
 * Component: DateRangePicker
 * Domain: Implementation
 * Skill: sdd-apply (code writing)
 */

import React, { useState } from 'react';
import { format, subDays, startOfDay, endOfDay } from 'date-fns';
import type { DateRange, DateRangePreset } from '../types/dashboard';

interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
}

const PRESETS: { label: string; value: DateRangePreset }[] = [
  { label: '7 días', value: '7d' },
  { label: '30 días', value: '30d' },
  { label: '90 días', value: '90d' },
];

export const DateRangePicker: React.FC<DateRangePickerProps> = ({ value, onChange }) => {
  const [showCustom, setShowCustom] = useState(value.preset === 'custom');
  const [customStart, setCustomStart] = useState(format(value.start, 'yyyy-MM-dd'));
  const [customEnd, setCustomEnd] = useState(format(value.end, 'yyyy-MM-dd'));

  const handlePresetClick = (preset: DateRangePreset) => {
    const days = parseInt(preset);
    const end = endOfDay(new Date());
    const start = startOfDay(subDays(end, days));
    
    onChange({ start, end, preset });
    setShowCustom(false);
  };

  const handleCustomApply = () => {
    onChange({
      start: startOfDay(new Date(customStart)),
      end: endOfDay(new Date(customEnd)),
      preset: 'custom',
    });
  };

  const isActive = (preset: DateRangePreset) => value.preset === preset;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Preset Buttons */}
      {PRESETS.map(({ label, value: preset }) => (
        <button
          key={preset}
          onClick={() => handlePresetClick(preset)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive(preset)
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
          aria-pressed={isActive(preset)}
        >
          {label}
        </button>
      ))}

      {/* Custom Button */}
      <button
        onClick={() => setShowCustom(!showCustom)}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          isActive('custom')
            ? 'bg-blue-600 text-white'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
        aria-pressed={isActive('custom')}
      >
        Custom
      </button>

      {/* Custom Date Inputs */}
      {showCustom && (
        <div className="flex items-center gap-2 mt-2 sm:mt-0">
          <input
            type="date"
            value={customStart}
            onChange={(e) => setCustomStart(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm"
            aria-label="Fecha inicio"
          />
          <span className="text-gray-500">-</span>
          <input
            type="date"
            value={customEnd}
            onChange={(e) => setCustomEnd(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm"
            aria-label="Fecha fin"
          />
          <button
            onClick={handleCustomApply}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Aplicar
          </button>
        </div>
      )}

      {/* Current Range Display */}
      <div className="text-sm text-gray-500 dark:text-gray-400 ml-2">
        {format(value.start, 'dd/MM/yy')} - {format(value.end, 'dd/MM/yy')}
      </div>
    </div>
  );
};
