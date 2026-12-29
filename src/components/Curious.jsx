import React from 'react';
import Whiteb from './Whiteb';

export default function Curious() {
  return (
    <section className="w-full  bg-linear-to-br from-black via-red-950 to-red-900">
      <div className="flex w-full flex-col items-center px-6 py-14 text-center lg:py-20">
        <p className="mb-3 text-base font-bold text-white sm:text-lg">Stay curious</p>

        <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
          Great movies are worth
          <br className="hidden sm:block" />{' '}
          <span className="text-yellow-400">discovering.</span>
        </h2>

        <div className="mt-8">
          <Whiteb value="See top rated" linkTo="/discover" />
        </div>
      </div>
    </section>
  );
}