import React from 'react';
import Button from './Button';
import bgImage from '../assets/bg.png';

export default function Uhero({ des, title, text }) {
  return (
    <div className="relative overflow-hidden bg-[#f1f2f4] min-h-[60vh] md:min-h-[45vh] lg:min-h-[50vh] flex flex-col justify-center px-5 sm:px-10 lg:px-20 xl:pl-40 py-12">
      <p className="text-base sm:text-lg lg:text-xl text-red-700">{des}</p>

      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black leading-tight">
        {title}
      </h1>

      <p className="text-sm sm:text-base lg:text-xl text-gray-700 pt-4 max-w-xl lg:max-w-2xl">
        {text}
      </p>

      <b aria-hidden="true" className="absolute flex right-2.5 text-red-600 opacity-[0.055] font-bold select-none pointer-events-none leading-none text-[64px] sm:text-[120px] md:text-[170px] lg:text-[210px] xl:text-[280px]">
        EXPLORE
      </b>
    </div>
  );
}