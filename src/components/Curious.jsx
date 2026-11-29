import React from 'react';
import Whiteb from './Whiteb';

export default function Curious() {
  return (
    <section className="w-full bg-red-500 px-4 py-12 sm:px-6 sm:py-16 lg:py-20 flex flex-col items-center justify-center text-center">

      <p className="mb-3 text-base font-bold text-white sm:text-lg">
        Stay curious
      </p>

      <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
        Great movies are worth
        <br className="hidden sm:block" />
        discovering.
      </h1>

      <div className="mt-6 sm:mt-8">
        <Whiteb value="See top rated" linkTo="/discover" />
      </div>

    </section>
  );
}