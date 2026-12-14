
import React from 'react';
import Button from '../Button';

export default function Pages({
  text,
  names,
  des,
  link,
  bgImage,
  movie
}) {
  return (
    <section className="w-full bg-gray-100 font-[DM_Sans,sans-serif]">

      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center gap-10 px-5 py-12 sm:px-8 lg:min-h-[90vh] lg:flex-row lg:gap-16 lg:px-12">

        {/* Left Content */}
        <div className="flex w-full flex-col items-start text-left lg:w-1/2">

          <p className="mb-3 text-base font-bold text-red-500 sm:text-lg">
            {text}
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-black sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl">
            <span className="text-red-500">{names}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            {des}
          </p>

          <div className="mt-8">
            <Button
              value="Explore Popular Movies"
              linkTo={link}
            />
          </div>

          {/* Movie Information */}
          {movie && (
            <div className="mt-8 space-y-3 text-gray-700">

              <p>
                <strong>Rating:</strong> {movie.rating}/10
              </p>

              <p>
                <strong>Director:</strong> {movie.director}
              </p>

              <p>
                <strong>Cast:</strong> {movie.cast.join(', ')}
              </p>

            </div>
          )}

        </div>

        {/* Right Image */}
        <div className="flex w-full items-center justify-center lg:w-1/2">

          <img
            src={bgImage}
            alt={names}
            className="h-auto w-full max-w-sm rounded-2xl object-contain sm:max-w-md lg:max-w-lg xl:max-w-xl"
          />

        </div>

      </div>

      {/* About Movie */}
      {movie && (
        <div className="max-w-7xl mx-auto px-5 pb-16 sm:px-8 lg:px-12">

          <h2 className="text-3xl font-bold text-black mb-4">
            About {names}
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-4xl">
            {movie.about}
          </p>

        </div>
      )}

    </section>
  );
}
