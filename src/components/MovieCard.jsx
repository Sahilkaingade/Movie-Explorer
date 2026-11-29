import React from 'react';

export default function MovieCard({ title, imageUrl, year, id }) {
  return (
    <div className="group w-full min-w-0">
      {/* Movie Poster */}
      <div className="relative aspect-2/3 w-full overflow-hidden rounded-xl bg-gray-200 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
        <img
          src={imageUrl}
          alt={`${title} poster`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Movie Details */}
      <div className="mt-3 px-1">
        <h2 className="truncate text-lg font-medium text-gray-800">
          {title}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {year} <span className="mx-1">•</span> {id}
        </p>
      </div>
    </div>
  );
}