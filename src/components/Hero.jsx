import React from 'react';
import Button from './Button';
import bgImage from '../assets/bg.png';

export default function Hero() {
  return (
    <section className="w-full bg-gray-100 font-[DM_Sans,sans-serif]">
      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center gap-10 px-5 py-12 sm:px-8 lg:min-h-[90vh] lg:flex-row lg:gap-16 lg:px-12">

        {/* Left Content */}
        <div className="flex w-full flex-col items-start text-left lg:w-1/2">
          <p className="mb-3 text-base font-bold text-red-500 sm:text-lg">
            Your next movie is here
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-black sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl">
            Welcome to&nbsp;
            <br className="hidden sm:block" />
            <span className="text-red-500">Movies Explorer</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Discover the latest and greatest movies, explore upcoming releases,
            and find your next favorite film.
          </p>

          <div className="mt-8">
            <Button
              value="Explore Popular Movies"
              onClick={() => alert('Button clicked!')}
            />
          </div>
        </div>

        {/* Right Image */}
        <div className="flex w-full items-center justify-center lg:w-1/2">
          <img
            src={bgImage}
            alt="Movies illustration"
            className="h-auto w-full max-w-sm rounded-2xl object-contain sm:max-w-md lg:max-w-lg xl:max-w-xl"
          />
        </div>

      </div>
     
    </section>
  );
}