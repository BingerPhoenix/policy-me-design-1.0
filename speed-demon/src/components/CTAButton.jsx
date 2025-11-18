import React from 'react';

const CTAButton = ({ onClick }) => {
  return (
    <div className="w-full">
      <button
        onClick={onClick}
        className="
          w-full bg-policyme-blue text-white py-4 px-6 rounded-xl
          font-bold text-lg hover:bg-policyme-blue/90 transition-all
          shadow-lg hover:shadow-xl transform hover:scale-[1.02]
          flex items-center justify-center gap-2
        "
      >
        Get Your Quote in 2 Minutes
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>
    </div>
  );
};

export default CTAButton;