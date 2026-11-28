import React from 'react';
import Button from './Button';

export default function MovieCard({ title, imageUrl, year, id }) {
  return (
    <div className="flex flex-col">
    <div className=" text-white p-4 rounded-2xl h-100 lg:h-125" style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      
    </div>
    <div className="p-4 rounded">
        <h2 className="text-xl text-gray-700">{title}</h2>
        <p className="text-sm text-gray-500 font-bold">{year}.&nbsp;&nbsp;{id}</p>
      </div>
    </div>
  )
}

