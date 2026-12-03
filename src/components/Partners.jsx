import React from 'react';

export default function Partners({ partnerlogo }) {
  return (
    <div className="flex items-center justify-center w-[40%] sm:w-auto">
      <img
        src={partnerlogo}
        alt="Partner Logo"
        className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto max-w-full object-contain"
      />
    </div>
  );
}