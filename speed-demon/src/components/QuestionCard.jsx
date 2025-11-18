import React from 'react';

const QuestionCard = ({ children, step }) => {
  return (
    <div className="relative">
      {step && (
        <div className="absolute -left-12 top-6 hidden md:flex w-8 h-8 bg-policyme-blue text-white rounded-full items-center justify-center font-bold text-sm">
          {step}
        </div>
      )}
      <div className="mb-6">
        {children}
      </div>
    </div>
  );
};

export default QuestionCard;