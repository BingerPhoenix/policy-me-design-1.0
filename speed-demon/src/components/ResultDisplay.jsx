import React, { useState, useEffect } from 'react';
import CoverageGauge from './CoverageGauge';
import { formatCurrency } from '../utils/calculations';

const ResultDisplay = ({ coverage, onBreakdownClick }) => {
  const [animatedAmount, setAnimatedAmount] = useState(0);

  useEffect(() => {
    const duration = 500;
    const steps = 20;
    const stepValue = (coverage.total - animatedAmount) / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setAnimatedAmount(prev => Math.round(prev + stepValue));
      } else {
        setAnimatedAmount(coverage.total);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [coverage.total]);

  return (
    <div className="w-full">
      <div className="bg-gradient-to-br from-policyme-light to-white rounded-2xl shadow-lg p-8 border border-policyme-blue/10">
        <div className="text-center mb-6">
          <h2 className="text-xl font-medium text-policyme-text mb-2">
            Your family needs approximately
          </h2>
          <div className="text-5xl font-bold text-policyme-blue mb-2">
            {formatCurrency(animatedAmount)}
          </div>
          <p className="text-sm text-policyme-secondary">
            in life insurance protection
          </p>
        </div>

        <CoverageGauge coverage={animatedAmount} />

        <button
          onClick={onBreakdownClick}
          className="mt-6 w-full text-center text-sm text-policyme-blue hover:text-policyme-blue/80 font-medium transition-colors flex items-center justify-center gap-1"
        >
          See how we calculated this
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;