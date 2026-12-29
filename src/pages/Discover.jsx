import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Uhero from '../components/Uhero';

// If your project already has a TMDB key or API helper, use that instead
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMG = 'https://image.tmdb.org/t/p/';

const TABS = [
  { label: 'Trending this week', path: 'trending/movie/week' },
  { label: 'Popular', path: 'movie/popular' },
  { label: 'Top rated', path: 'movie/top_rated' },
];

const heading = "font-['Roboto_Condensed'] font-bold";
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500';

export default function Discover() {
  const [tab, setTab] = useState(TABS[0]);
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    fetch(`https://api.themoviedb.org/3/${tab.path}?api_key=${API_KEY}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => {
        setMovies(data.results.slice(0, 11));
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [tab]);

  const [top, ...rest] = movies;

  return (
    <div className="bg-gray-100">
      <Uhero title="Discover" des="Audience favorites" text="The films everyone is watching and talking about." />

      <section className="mx-auto max-w-[1600px] px-6 pb-20 md:px-40">
        <div className="mb-8 flex flex-wrap gap-3">
          {TABS.map((t) => (
            <button
              key={t.path}
              onClick={() => setTab(t)}
              aria-pressed={tab.path === t.path}
              className={`rounded px-5 py-2.5 text-lg ${heading} ${focus} ${
                tab.path === t.path ? 'bg-red-500 text-white' : 'bg-white text-gray-800 hover:bg-red-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {status === 'loading' && <p className="py-20 text-center text-gray-600">Loading movies…</p>}

        {status === 'error' && (
          <p className="py-20 text-center text-red-700">
            Couldn’t load movies. Check your connection and refresh the page.
          </p>
        )}

        {status === 'ready' && top && (
          <>
            {/* Number one spotlight */}
            <article className="relative mb-10 flex min-h-90 items-end overflow-hidden rounded-xl bg-black">
              {top.backdrop_path && (
                <img
                  src={`${IMG}w1280${top.backdrop_path}`}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-linear-to-r from-black via-red-950/80 to-transparent" />
              <div className="relative max-w-xl p-8 text-white">
                <p className="mb-2 text-red-300">Number 1 in {tab.label.toLowerCase()}</p>
                <h2 className={`text-4xl md:text-5xl ${heading}`}>{top.title}</h2>
                <p className="mt-3 line-clamp-3 text-gray-200">{top.overview}</p>
                <p className="mt-4">
                  ★ {top.vote_average.toFixed(1)} <span className="ml-4">{top.release_date?.slice(0, 4)}</span>
                </p>
              </div>
            </article>

            {/* Ranked grid: 2 to 11 */}
            <ol className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {rest.map((movie, i) => (
                <li key={movie.id}>
                  <div className="relative aspect-2/3 overflow-hidden rounded-lg bg-red-950">
                    {movie.poster_path && (
                      <img
                        src={`${IMG}w500${movie.poster_path}`}
                        alt={`${movie.title} poster`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className={`absolute bottom-0 left-0 rounded-tr-lg bg-red-500 px-4 py-1 text-3xl text-white ${heading}`}>
                      {i + 2}
                    </span>
                  </div>
                  <h3 className={`mt-3 truncate text-xl ${heading}`}>{movie.title}</h3>
                  <p className="text-gray-600">
                    ★ {movie.vote_average.toFixed(1)} <span className="ml-3">{movie.release_date?.slice(0, 4)}</span>
                  </p>
                </li>
              ))}
            </ol>
          </>
        )}

        {/* CTA in the navbar/footer gradient */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-xl bg-linear-to-r from-black to-red-900 p-10 text-white md:flex-row md:items-center">
          <div>
            <h2 className={`text-3xl ${heading}`}>Want to see what’s next?</h2>
            <p className="mt-1 text-gray-300">Browse the films arriving soon.</p>
          </div>
          <Link to="/upcoming" className={`rounded bg-red-500 px-6 py-3 text-lg hover:bg-red-600 ${heading} ${focus}`}>
            See upcoming movies
          </Link>
        </div>
      </section>
    </div>
  )
}