import React, { useState, useEffect } from 'react';
import QuestionCard from './QuestionCard';
import IncomeSlider from './IncomeSlider';
import DebtSelector from './DebtSelector';
import YearsSlider from './YearsSlider';
import ResultDisplay from './ResultDisplay';
import BreakdownModal from './BreakdownModal';
import CTAButton from './CTAButton';
import { calculateCoverage, DEFAULT_VALUES } from '../utils/calculations';

const CoverageCalculator = () => {
  const [income, setIncome] = useState(DEFAULT_VALUES.income);
  const [debt, setDebt] = useState(DEFAULT_VALUES.debt);
  const [yearsToIndependence, setYearsToIndependence] = useState(DEFAULT_VALUES.yearsToIndependence);
  const [coverage, setCoverage] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);

  useEffect(() => {
    const result = calculateCoverage(income, debt, yearsToIndependence);
    setCoverage(result);
  }, [income, debt, yearsToIndependence]);

  const handleCTAClick = () => {
    console.log('Analytics Event: CTA Clicked', {
      income,
      debt,
      yearsToIndependence,
      coverage: coverage?.total
    });
    alert('Redirecting to quote flow...');
  };

  const handleBreakdownClick = () => {
    console.log('Analytics Event: Breakdown Modal Opened');
    setShowBreakdown(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-policyme-bg to-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-policyme-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-2xl font-bold text-policyme-text">PolicyMe</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-policyme-text mb-3">
            Life Insurance Coverage Calculator
          </h1>
          <p className="text-lg text-policyme-secondary">
            Get a personalized recommendation in under 90 seconds
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <svg className="w-5 h-5 text-policyme-success" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm text-policyme-secondary">No email required</span>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-8">
            <QuestionCard step="1">
              <IncomeSlider value={income} onChange={setIncome} />
            </QuestionCard>

            <QuestionCard step="2">
              <DebtSelector value={debt} onChange={setDebt} />
            </QuestionCard>

            <QuestionCard step="3">
              <YearsSlider value={yearsToIndependence} onChange={setYearsToIndependence} />
            </QuestionCard>

            <div className="block md:hidden">
              {coverage && (
                <ResultDisplay
                  coverage={coverage}
                  onBreakdownClick={handleBreakdownClick}
                />
              )}
            </div>

            <CTAButton onClick={handleCTAClick} />
          </div>

          <div className="hidden md:block sticky top-8 h-fit">
            {coverage && (
              <ResultDisplay
                coverage={coverage}
                onBreakdownClick={handleBreakdownClick}
              />
            )}
          </div>
        </div>

        {coverage && (
          <BreakdownModal
            isOpen={showBreakdown}
            onClose={() => setShowBreakdown(false)}
            breakdown={coverage.breakdown}
          />
        )}

        <footer className="mt-16 pt-8 border-t border-gray-200">
          <div className="text-center text-sm text-policyme-secondary">
            <p className="mb-2">
              This calculator provides estimates for educational purposes only.
            </p>
            <p>
              Actual coverage needs may vary based on individual circumstances.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default CoverageCalculator;