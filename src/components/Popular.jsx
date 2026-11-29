import MovieCard from './MovieCard';
import Card from '../assets/card1.jpg';
import Card2 from '../assets/card2.jpg';
import Card3 from '../assets/card3.jpg';
import Card4 from '../assets/card4.jpg';
import React, { useState } from 'react';

export default function Popular() {
  const [genre, setGenre] = useState('');
  const movies = [
    { title: 'Ramayana', imageUrl: Card, id: 'Drama', year: 2021 },
    { title: 'Doomsday', imageUrl: Card2, id: 'Action', year: 2020 },
    { title: 'Jailer2', imageUrl: Card3, id: 'Comedy', year: 2019 },
    { title: 'Endgame', imageUrl: Card4, id: 'Horror', year: 2022 }
  ];
  const filteredMovies = movies.filter((movie) => {
    return genre === '' || movie.id.toLowerCase() === genre;
  });
  return (
    <div className="bg-white p-8 mx-auto max-w-7xl">
        <div className="lg:flex text-black text-left">
            <div>
                <p className="text-lg text-red-500 font-bold">Curated for you</p>
                <h1 className="text-4xl lg:text-6xl font-bold mb-4">Popular Movies</h1>
            </div>
            <div className="ml-auto flex flex-row space-x-2 mt-10">
                <input type="search" placeholder="Search for movies..." className="w-fit h-fit p-2 rounded-3xl bg-white border-2 text-black border-red-500" />
                <select value={genre} onChange={(e) => setGenre(e.target.value)} className="w-full h-fit p-2 rounded-3xl bg-red-500 border-2 text-white border-red-500">
                    <option value="">All Genres</option>
                    <option value="action">Action</option>
                    <option value="comedy">Comedy</option>
                    <option value="drama">Drama</option>
                    <option value="horror">Horror</option>
                </select>
            </div>
        </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
                {filteredMovies.map((movie) => (
                    <MovieCard key={movie.id} title={movie.title} imageUrl={movie.imageUrl} id={movie.id} year={movie.year} />
                ))}
        </div>
    </div>
  )
}
