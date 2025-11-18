export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US').format(num);
};

export const calculateCoverage = (income, debt, yearsToIndependence) => {
  const incomeReplacement = income * 10;
  const debtCoverage = debt;
  const educationFund = yearsToIndependence > 0 ? 90000 : 0;

  const totalCoverage = incomeReplacement + debtCoverage + educationFund;

  return {
    total: totalCoverage,
    breakdown: {
      incomeReplacement,
      debtCoverage,
      educationFund
    }
  };
};

export const getGaugePercentage = (coverage) => {
  const maxCoverage = 2000000;
  return Math.min((coverage / maxCoverage) * 100, 100);
};

export const DEFAULT_VALUES = {
  income: 80000,
  debt: 0,
  yearsToIndependence: 15,
  averageDebt: 350000
};