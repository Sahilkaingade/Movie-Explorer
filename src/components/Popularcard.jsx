import React, { useState } from 'react';
import MovieCard from './MovieCard';
import Card from '../assets/card1.jpg';
import Card2 from '../assets/card2.jpg';
import Card3 from '../assets/card3.jpg';
import Card4 from '../assets/card4.jpg';
import Card5 from '../assets/card5.jpg';
import Card6 from '../assets/card6.jpg';
import Card7 from '../assets/card7.jpg';
import Card8 from '../assets/card8.jpg';

const movies = [
  { title: 'Ramayana', imageUrl: Card, id: 1, genre: 'Drama', year: 2026 },
  { title: 'Doomsday', imageUrl: Card2, id: 2, genre: 'Action', year: 2026 },
  { title: 'Jailer2', imageUrl: Card3, id: 3, genre: 'Action', year: 2026 },
  { title: 'Endgame', imageUrl: Card4, id: 4, genre: 'Action', year: 2019 },
  { title: 'Deadpool & Wolverine', imageUrl: Card5, id: 5, genre: 'Comedy', year: 2024 },
  { title: 'Oppenheimer', imageUrl: Card6, id: 6, genre: 'Drama', year: 2023 },
  { title: 'Spider-Man: Brand New Day', imageUrl: Card7, id: 7, genre: 'Action', year: 2026 },
  { title: 'Jumanji: The Next Level', imageUrl: Card8, id: 8, genre: 'Comedy', year: 2019 },
];

// Genre buttons are built from the data, so new genres appear automatically
const genres = ['All', ...new Set(movies.map((movie) => movie.genre))];

const sortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'newest', label: 'Newest first' },
  { value: 'title', label: 'A to Z' },
];

export default function Popular() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [sort, setSort] = useState('default');

  const visibleMovies = movies
    .filter((movie) => genre === 'All' || movie.genre === genre)
    .filter((movie) => movie.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (sort === 'newest') return b.year - a.year;
      if (sort === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

  const clearFilters = () => {
    setSearch('');
    setGenre('All');
  };

  return (
    <div className="mx-auto max-w-7xl bg-white p-8 text-left text-black">
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) { .fade-up { animation: fadeUp 0.5s ease both; } }
      `}</style>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-lg font-bold text-red-500">Curated for you</p>
          <h1 className="text-4xl font-bold lg:text-6xl">Popular Movies</h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for movies..."
            aria-label="Search for movies"
            className="rounded-3xl border-2 border-red-500 bg-white px-4 py-2 text-black"
          />
          <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              className="flex w-44 items-center justify-between rounded-3xl border-2 border-red-500 bg-red-500 px-4 py-2 text-white"
            >
              {sortOptions.find((option) => option.value === sort).label}
              <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
            </button>

            {open && (
              <div className="absolute right-0 top-full z-20 w-44 pt-2">
                <ul className="overflow-hidden rounded-2xl border border-gray-100 bg-white py-1 shadow-xl">
                  {sortOptions.map((option) => (
                    <li key={option.value}>
                      <button
                        type="button"
                        onClick={() => {
                          setSort(option.value);
                          setOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left transition hover:bg-red-100 hover:text-red-600 ${
                          sort === option.value ? 'bg-red-500 font-bold text-white' : 'text-gray-700'
                        }`}
                      >
                        {option.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {genres.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setGenre(item)}
            aria-pressed={genre === item}
            className={`rounded-full px-5 py-2 font-bold transition ${
              genre === item ? 'bg-black text-white' : 'bg-gray-100 text-gray-700 hover:bg-red-100'
            }`}
          >
            {item}
          </button>
        ))}
        <span className="ml-auto text-gray-500">
          {visibleMovies.length} {visibleMovies.length === 1 ? 'movie' : 'movies'}
        </span>
      </div>

      {visibleMovies.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visibleMovies.map((movie, i) => (
            <div key={movie.id} className="fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <MovieCard title={movie.title} imageUrl={movie.imageUrl} id={movie.id} year={movie.year} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl bg-gray-100 p-12 text-center">
          <p className="text-xl font-bold">No movies match your search</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-full bg-red-500 px-5 py-2 font-bold text-white"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}