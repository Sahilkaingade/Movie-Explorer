import React from 'react';
import { Link } from 'react-router';

export default function MovieCard({ title, imageUrl, id, year }) {
  return (
    <Link to={`/movie/${id}`} className="block">
      <div className="group overflow-hidden rounded-xl cursor-pointer">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="p-3">
          <h2 className="text-lg font-bold text-black">
            {title}
          </h2>
          <p className="text-gray-500">{year}</p>
        </div>
      </div>
    </Link>
  );
}
