import React, { useState, useEffect } from 'react';
import { formatCurrency, DEFAULT_VALUES } from '../utils/calculations';

const DebtSelector = ({ value, onChange }) => {
  const [selectedOption, setSelectedOption] = useState('no');
  const [debtAmount, setDebtAmount] = useState('');

  useEffect(() => {
    if (value === 0) {
      setSelectedOption('no');
      setDebtAmount('');
    } else if (value === DEFAULT_VALUES.averageDebt) {
      setSelectedOption('not-sure');
      setDebtAmount('');
    } else {
      setSelectedOption('yes');
      setDebtAmount(value.toString());
    }
  }, [value]);

  const handleOptionChange = (option) => {
    setSelectedOption(option);

    if (option === 'no') {
      onChange(0);
      setDebtAmount('');
    } else if (option === 'not-sure') {
      onChange(DEFAULT_VALUES.averageDebt);
      setDebtAmount('');
    }
  };

  const handleDebtAmountChange = (e) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    const numValue = parseInt(rawValue) || 0;

    if (numValue <= 5000000) {
      setDebtAmount(rawValue);
      onChange(numValue);
    }
  };

  const formatInputValue = (value) => {
    if (!value) return '';
    return parseInt(value).toLocaleString('en-US');
  };

  const options = [
    { id: 'yes', label: 'Yes', icon: '✓' },
    { id: 'no', label: 'No', icon: '✗' },
    { id: 'not-sure', label: 'Not sure', icon: '?' }
  ];

  return (
    <div className="w-full">
      <div className="mb-2">
        <h3 className="text-lg font-semibold text-policyme-text mb-1">
          Do you have a mortgage or major debts?
        </h3>
        <p className="text-sm text-policyme-secondary">
          Include mortgage, car loans, student loans, and other significant debts
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="grid grid-cols-3 gap-3 mb-4">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleOptionChange(option.id)}
              className={`
                relative py-4 px-3 rounded-lg border-2 transition-all
                ${selectedOption === option.id
                  ? 'border-policyme-blue bg-policyme-light text-policyme-blue'
                  : 'border-gray-200 bg-white text-policyme-text hover:border-gray-300'
                }
                font-medium text-center
              `}
            >
              <div className="text-2xl mb-1">{option.icon}</div>
              <div className="text-sm">{option.label}</div>
            </button>
          ))}
        </div>

        {selectedOption === 'yes' && (
          <div className={`animate-slide-up`}>
            <label className="block text-sm font-medium text-policyme-text mb-2">
              Total debt amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-policyme-secondary">
                $
              </span>
              <input
                type="text"
                value={formatInputValue(debtAmount)}
                onChange={handleDebtAmountChange}
                placeholder="450,000"
                className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-policyme-blue focus:border-transparent text-lg"
              />
            </div>
            <p className="text-xs text-policyme-secondary mt-1">
              Maximum: {formatCurrency(5000000)}
            </p>
          </div>
        )}

        {selectedOption === 'not-sure' && (
          <div className="p-4 bg-policyme-light rounded-lg animate-fade-in">
            <p className="text-sm text-policyme-text">
              We'll use the Canadian average of <strong>{formatCurrency(DEFAULT_VALUES.averageDebt)}</strong> for your calculation
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DebtSelector;