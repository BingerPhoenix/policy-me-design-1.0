import React from 'react';

const YearsSlider = ({ value, onChange }) => {
  const min = 0;
  const max = 25;
  const step = 1;

  const percentage = ((value - min) / (max - min)) * 100;

  const getDisplayText = (years) => {
    if (years === 0) return 'No dependent children';
    if (years === 1) return '1 year';
    return `${years} years`;
  };

  return (
    <div className="w-full">
      <div className="mb-2">
        <h3 className="text-lg font-semibold text-policyme-text mb-1">
          How many years until your kids are independent?
        </h3>
        <p className="text-sm text-policyme-secondary">
          Typically when they finish college (around age 22)
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="text-3xl font-bold text-policyme-blue mb-4 text-center">
          {getDisplayText(value)}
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
            <span>0 years</span>
            <span>25 years</span>
          </div>
        </div>

        {value > 0 && (
          <div className="mt-4 p-3 bg-policyme-light rounded-lg animate-fade-in">
            <p className="text-xs text-policyme-text">
              We'll include $90,000 for education expenses
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default YearsSlider;