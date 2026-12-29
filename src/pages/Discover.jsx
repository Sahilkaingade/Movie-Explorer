import React from 'react'
import { Link } from 'react-router'
import Uhero from '../components/Uhero';

const heading = "font-['Roboto_Condensed'] font-bold";

// Change the "to" values if your route names are different
const SECTIONS = [
  { title: 'Upcoming', text: 'See what is arriving in cinemas soon and plan your next watch.', to: '/upcoming' },
  { title: 'Latest', text: 'Catch up on the newest releases before everyone spoils them.', to: '/latest' },
  { title: 'Popular', text: 'The films people are watching and talking about right now.', to: '/popular' },
  { title: 'Top rated', text: 'Well-loved films that audiences keep coming back to.', to: '/top-rated' },
];

const GENRES = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Drama', 'Horror', 'Romance', 'Science fiction', 'Thriller'];

export default function Discover() {
  return (
    <div className="bg-gray-100">
      <Uhero title="Discover" des="Audience favorites" text="The films everyone is watching and talking about." />

      <section className="mx-auto max-w-[1600px] px-6 pb-20 md:px-40">
        <h2 className={`text-3xl ${heading}`}>Find your next movie</h2>
        <p className="mt-2 max-w-2xl text-gray-600">
          Not sure what to watch? Start with one of these collections.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((item) => (
            <div key={item.title} className="flex flex-col rounded-xl border-t-4 border-red-500 bg-white p-6">
              <h3 className={`text-2xl ${heading}`}>{item.title}</h3>
              <p className="mt-2 flex-1 text-gray-600">{item.text}</p>
              <Link to={item.to} className="mt-5 font-semibold text-red-600 hover:underline">
                Browse {item.title.toLowerCase()}
              </Link>
            </div>
          ))}
        </div>

        <h2 className={`mt-16 text-3xl ${heading}`}>Something for every mood</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {GENRES.map((genre) => (
            <li key={genre} className={`rounded bg-white px-5 py-2.5 text-lg text-gray-800 ${heading}`}>
              {genre}
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-xl bg-linear-to-r from-black to-red-900 p-10 text-white md:flex-row md:items-center">
          <div>
            <h2 className={`text-3xl ${heading}`}>Want to see what’s next?</h2>
            <p className="mt-1 text-gray-300">Browse the films arriving soon.</p>
          </div>
          <Link to="/upcoming" className={`rounded bg-red-500 px-6 py-3 text-lg hover:bg-red-600 ${heading}`}>
            See upcoming movies
          </Link>
        </div>
      </section>
    </div>
  )
}