import React from 'react';
import { formatCurrency } from '../utils/calculations';

const BreakdownModal = ({ isOpen, onClose, breakdown }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-policyme-text">
              YOUR COVERAGE BREAKDOWN
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <div>
                <div className="text-policyme-text font-medium">
                  Income Replacement
                </div>
                <div className="text-xs text-policyme-secondary">
                  10 years of income protection
                </div>
              </div>
              <div className="text-lg font-semibold text-policyme-blue">
                {formatCurrency(breakdown.incomeReplacement)}
              </div>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <div>
                <div className="text-policyme-text font-medium">
                  Mortgage & Debt Coverage
                </div>
                <div className="text-xs text-policyme-secondary">
                  Outstanding debts and obligations
                </div>
              </div>
              <div className="text-lg font-semibold text-policyme-blue">
                {formatCurrency(breakdown.debtCoverage)}
              </div>
            </div>

            {breakdown.educationFund > 0 && (
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <div>
                  <div className="text-policyme-text font-medium">
                    Children's Education Fund
                  </div>
                  <div className="text-xs text-policyme-secondary">
                    College and university expenses
                  </div>
                </div>
                <div className="text-lg font-semibold text-policyme-blue">
                  {formatCurrency(breakdown.educationFund)}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-4 border-t-2 border-policyme-blue">
              <div className="text-lg font-bold text-policyme-text">
                TOTAL RECOMMENDED COVERAGE
              </div>
              <div className="text-2xl font-bold text-policyme-blue">
                {formatCurrency(
                  breakdown.incomeReplacement +
                  breakdown.debtCoverage +
                  breakdown.educationFund
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-policyme-light rounded-lg">
            <p className="text-sm text-policyme-text">
              <strong>Why 10X income?</strong> Industry experts recommend 10 years of income replacement to ensure your family can maintain their lifestyle, pay off debts, and build financial security.
            </p>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full bg-policyme-blue text-white py-3 rounded-lg font-semibold hover:bg-policyme-blue/90 transition-colors"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

export default BreakdownModal;