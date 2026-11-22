import React from 'react'
import MovieCard from './MovieCard';
import Card from '../assets/card1.jpg';
import Card2 from '../assets/card2.jpg';
import Card3 from '../assets/card3.jpg';
import Card4 from '../assets/card4.jpg';

export default function Popular() {
  return (
    <div className="bg-black p-8">
        <div className="lg:flex text-white text-left">
            <div>
                <p className="text-lg text-red-500 font-bold">Curated for you</p>
                <h1 className="text-4xl lg:text-6xl font-bold mb-4">Popular Movies</h1>
            </div>
            <div className="ml-auto flex flex-row space-x-2 mt-10">
                <input type="search" placeholder="Search for movies..." className="w-full h-fit p-2 rounded bg-gray-800 text-white" />
                <select className="w-full h-fit p-2 rounded bg-gray-800 text-white">
                    <option value="">All Genres</option>
                    <option value="action">Action</option>
                    <option value="comedy">Comedy</option>
                    <option value="drama">Drama</option>
                    <option value="horror">Horror</option>
                </select>
            </div>
           
        </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
                <MovieCard title="Ramayana"  imageUrl={Card} id="Drama" />
                <MovieCard title="Doomsday"  imageUrl={Card2} id="Action" />
                <MovieCard title="Jailer2"  imageUrl={Card3} id="Comedy" />
                <MovieCard title="Endgame"  imageUrl={Card4} id="Horror" />
        </div>
    </div>
  )
}
