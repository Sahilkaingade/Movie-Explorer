import React from 'react';
import { Link } from 'react-router';

export default function MovieCard({ title, imageUrl, id, year }) {
  return (
    <Link
      to={`/movie/${id}`}
      className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-red-500"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white text-left shadow-sm transition duration-300 group-hover:-translate-y-2 group-hover:border-red-200 group-hover:shadow-xl">
        <div className="overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="h-80 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-4">
          <h2 className="truncate text-lg font-bold text-black transition-colors group-hover:text-red-500">
            {title}
          </h2>
          <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-sm font-bold text-gray-700 transition-colors group-hover:bg-red-500 group-hover:text-white">
            {year}
          </span>
        </div>
      </div>
    </Link>
  );
}