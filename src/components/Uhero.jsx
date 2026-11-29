import React from 'react';

export default function Uhero({ des, title, text }) {
  return (
    <section className="relative overflow-hidden bg-[#f1f2f4]">

      {/* Fixed alignment container */}
      <div className="mx-auto flex min-h-[45vh] max-w-7xl flex-col justify-center px-5 py-12 sm:px-8 lg:min-h-[50vh] lg:px-12">

        <p className="mb-3 text-base text-red-700 sm:text-lg lg:text-xl">
          {des}
        </p>

        <h1 className="text-4xl font-bold leading-tight tracking-tight text-black sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-700 sm:text-base lg:text-xl">
          {text}
        </p>

      </div>

      {/* Background decoration */}
      <b
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 select-none translate-x-4 translate-y-2 text-[70px] font-bold leading-none text-red-600 opacity-[0.055] sm:text-[120px] md:text-[170px] lg:text-[210px] xl:text-[280px]"
      >
        EXPLORE
      </b>

    </section>
  );
}