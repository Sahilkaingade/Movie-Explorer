import React from 'react';

export default function Info({ des, title, text, text2 }) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center gap-8 px-5 py-14 sm:px-8 sm:py-16 md:flex-row md:items-center md:gap-12 lg:px-12 lg:py-20">

        {/* Left Content */}
        <div className="flex w-full flex-col gap-4 md:w-1/2">
          <p className="text-base text-red-700 sm:text-lg lg:text-xl">
            {des}
          </p>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-black sm:text-4xl lg:text-5xl xl:text-6xl">
            {title}
          </h1>
        </div>

        {/* Right Content */}
        <div className="flex w-full flex-col gap-4 md:w-1/2">
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            {text}
          </p>

          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            {text2}
          </p>
        </div>

      </div>
    </section>
  );
}