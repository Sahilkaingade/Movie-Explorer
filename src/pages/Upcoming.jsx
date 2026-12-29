
import React from 'react';
import Uhero from '../components/Uhero';
import MovieCard from '../components/MovieCard';

import upcoming1 from '../assets/upcoming1.jpg';
import upcoming2 from '../assets/upcoming2.jpg';
import upcoming3 from '../assets/upcoming3.jpg';
import upcoming4 from '../assets/upcoming4.jpg';
import upcoming5 from '../assets/upcoming5.jpg';
import upcoming6 from '../assets/upcoming6.jpg';
import upcoming7 from '../assets/upcoming7.jpg';
import upcoming8 from '../assets/upcoming8.jpg';

const upcomingMovies = [
  {
    id: 9,
    title: 'Golmaal 5',
    releaseDate: '2027-01-08',
    imageUrl: upcoming1,
    imdbUrl: 'https://www.imdb.com/find/?q=Golmaal%205',
  },
  {
    id: 10,
    title: 'Love & War',
    releaseDate: '2027-01-21',
    imageUrl: upcoming2,
    imdbUrl: 'https://www.imdb.com/find/?q=Love%20%26%20War',
  },
  {
    id: 11,
    title: 'Varanasi',
    releaseDate: '2027-04-07',
    imageUrl: upcoming3,
    imdbUrl: 'https://www.imdb.com/find/?q=Varanasi',
  },
  {
    id: 12,
    title: 'Spider-Man: Beyond the Spider-Verse',
    releaseDate: '2027-06-18',
    imageUrl: upcoming4,
    imdbUrl: 'https://www.imdb.com/find/?q=Spider-Man%20Beyond%20the%20Spider-Verse',
  },
  {
    id: 13,
    title: 'Shrek 5',
    releaseDate: '2027-06-30',
    imageUrl: upcoming5,
    imdbUrl: 'https://www.imdb.com/find/?q=Shrek%205',
  },
  {
    id: 14,
    title: 'Man of Tomorrow',
    releaseDate: '2027-07-09',
    imageUrl: upcoming6,
    imdbUrl: 'https://www.imdb.com/find/?q=Man%20of%20Tomorrow',
  },
  {
    id: 15,
    title: 'Spirit',
    releaseDate: '2027-10-29',
    imageUrl: upcoming7,
    imdbUrl: 'https://www.imdb.com/find/?q=Spirit',
  },
  {
    id: 16,
    title: 'Avengers: Secret Wars',
    releaseDate: '2027-12-17',
    imageUrl: upcoming8,
    imdbUrl: 'https://www.imdb.com/find/?q=Avengers%20Secret%20Wars',
  },
];

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export default function Upcoming() {
  return (
    <div>
      <Uhero
        title="Upcoming movies"
        des="Coming soon"
        text="The stories making their way to the big screen."
      />

      <div className="mx-auto max-w-7xl bg-white p-8 text-left">
        <p className="text-lg font-bold text-red-500">
          Curated for you
        </p>

        <h2 className="mb-4 text-4xl font-bold text-black lg:text-6xl">
          Upcoming Movies
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {upcomingMovies.map((movie) => (
            <a
              key={movie.id}
              href={movie.imdbUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${movie.title} on IMDb`}
              title={`View ${movie.title} on IMDb`}
              className="block cursor-pointer rounded-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-red-500"
            >
              <MovieCard
                id={movie.id}
                title={movie.title}
                imageUrl={movie.imageUrl}
                year={formatDate(movie.releaseDate)}
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
