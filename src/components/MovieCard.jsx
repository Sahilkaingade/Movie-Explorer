import React from 'react';
import Button from './Button';

export default function MovieCard({ title, description, imageUrl, value }) {
  return (
    <div className="flex flex-col">
    <div className=" text-white p-4 rounded-2xl h-100 lg:h-125" style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      
    </div>
    <div className="p-4 rounded">
        <h2 className="text-md text-gray-600">{title}</h2>
      </div>
    </div>
  )
}

