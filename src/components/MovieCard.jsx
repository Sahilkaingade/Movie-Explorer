import React from 'react';
import Button from './Button';

export default function MovieCard({ title, description, imageUrl, value }) {
  return (
    <div className="text-white p-4 rounded h-100 lg:h-125" style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="p-4 rounded">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
      </div>
    </div>
  )
}

