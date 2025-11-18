import React from 'react';
import { formatCurrency } from '../utils/calculations';

const IncomeSlider = ({ value, onChange }) => {
  const min = 30000;
  const max = 300000;
  const step = 5000;

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="w-full">
      <div className="mb-2">
        <h3 className="text-lg font-semibold text-policyme-text mb-1">
          What's your annual household income?
        </h3>
        <p className="text-sm text-policyme-secondary">
          This includes you and your spouse's combined pre-tax income
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="text-3xl font-bold text-policyme-blue mb-4 text-center">
          {formatCurrency(value)}
        </div>

        <div className="relative">
          <style jsx>{`
            input[type="range"]::-webkit-slider-track {
              background: linear-gradient(to right,
                #0066CC 0%,
                #0066CC ${percentage}%,
                #E5E7EB ${percentage}%,
                #E5E7EB 100%);
            }
            input[type="range"]::-moz-range-track {
              background: linear-gradient(to right,
                #0066CC 0%,
                #0066CC ${percentage}%,
                #E5E7EB ${percentage}%,
                #E5E7EB 100%);
            }
          `}</style>

          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />

          <div className="flex justify-between mt-2 text-xs text-policyme-secondary">
            <span>{formatCurrency(min)}</span>
            <span>{formatCurrency(max)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncomeSlider;