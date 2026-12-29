import React from 'react';
import Uhero from '../components/Uhero';
import MovieCard from '../components/MovieCard';
import movies from '../data/movieData'; 

// Newest releases only, updated automatically from your data
const newestYear = Math.max(...movies.map((movie) => movie.year));
const latestMovies = movies.filter((movie) => movie.year === newestYear);

export default function Latest() {
  return (
    <div>
      <Uhero title="Latest movies" des="Fresh releases" text="New films, new worlds and something fresh to watch." />

      <div className="mx-auto max-w-7xl bg-white p-8 text-left">
        <p className="text-lg font-bold text-red-500">Curated for you</p>
        <h2 className="mb-4 text-4xl font-bold text-black lg:text-6xl">Latest Movies</h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {latestMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              imageUrl={movie.imageUrl}
              year={movie.year}
            />
          ))}
        </div>
      </div>
    </div>
  );
}