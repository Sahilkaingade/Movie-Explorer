import React from 'react';
import Uhero from '../components/Uhero';
import MovieCard from '../components/MovieCard';
import Card from '../assets/card1.jpg';
import Card2 from '../assets/card2.jpg';
import Card7 from '../assets/card7.jpg';
import Card8 from '../assets/card8.jpg';

export default function latest() {
  const movie = [
       { title: 'Ramayana', imageUrl: Card, id: 1, genre: 'Drama', year: 2021 },
       { title: 'Doomsday', imageUrl: Card2, id: 2, genre: 'Action', year: 2020 },
        { title: 'Spider-Man: Brand New Day', imageUrl: Card7, id: 7, genre: 'Action', year: 2026 },
        { title: 'Jumanji: The next level', imageUrl: Card8, id: 8, genre: 'Action', year: 2026 }
     ];
  return (
    <div>
        <Uhero title="Latest movies" des="Fresh releases" text="New films, new worlds and something fresh to watch." />
         <div className="bg-white p-8 mx-auto max-w-7xl h-fit flex flex-col justify-center">
        <div>
          <p className="text-lg text-red-500 font-bold">Curated for you</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Latest Movies</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
            {movie.map((movie) => (
                <MovieCard key={movie.id} title={movie.title} imageUrl={movie.imageUrl} id={movie.id} year={movie.year} />
            ))}
        </div>  
        </div> 
    </div>
  )
}
