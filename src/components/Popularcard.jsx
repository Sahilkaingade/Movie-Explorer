import MovieCard from './MovieCard';
import Card from '../assets/card1.jpg';
import Card2 from '../assets/card2.jpg';
import Card3 from '../assets/card3.jpg';
import Card4 from '../assets/card4.jpg';
import Card5 from '../assets/card5.jpg';
import Card6 from '../assets/card6.jpg';
import Card7 from '../assets/card7.jpg';
import Card8 from '../assets/card8.jpg';
import React, { useState } from 'react';

export default function Popular() {
  const [genre, setGenre] = useState('');
  const movies = [
  { title: 'Ramayana', imageUrl: Card, id: 1, genre: 'Drama', year: 2021 },
  { title: 'Doomsday', imageUrl: Card2, id: 2, genre: 'Action', year: 2020 },
  { title: 'Jailer2', imageUrl: Card3, id: 3, genre: 'Comedy', year: 2019 },
  { title: 'Endgame', imageUrl: Card4, id: 4, genre: 'Horror', year: 2022 },
  { title: 'Deadpool & Wolverine', imageUrl: Card5, id: 5, genre: 'Comedy', year: 2010 },
  { title: 'Oppenheimer', imageUrl: Card6, id: 6, genre: 'Drama', year: 2018 },
  { title: 'Spider-Man: Brand New Day', imageUrl: Card7, id: 7, genre: 'Action', year: 2026 },
  { title: 'Jumanji: The next level', imageUrl: Card8, id: 8, genre: 'Action', year: 2026 }
];
  const filteredMovies = movies.filter((movie) => {
  return genre === '' || movie.genre.toLowerCase() === genre;
});
  return (
    <div className="bg-white p-8 mx-auto max-w-7xl h-fit flex flex-col justify-center">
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
