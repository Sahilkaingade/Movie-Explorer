import React from 'react'; 
import { Link } from 'react-router'
import Button from './Button';
import MovieCard from './MovieCard';

export default function Header() {
  return (
    <div className="bg-black p-4 flex justify-between items-center">
      <div className="text-white text-xl font-bold flex items-center"><div className="bg-red-500 rounded-xl w-10 h-10 flex items-center justify-center mr-2">E</div>Explorer</div>
      <nav className="flex space-x-4 lg:space-x-12">
        <Link to="/" className="text-white hover:text-gray-300">
          Home
        </Link>
        <Link to="/about" className="text-white hover:text-gray-300">
          About
        </Link>
        <Link to="/upcoming" className="text-white hover:text-gray-300">
          Upcoming
        </Link>
        <Link to="/latest" className="text-white hover:text-gray-300">
          Latest
        </Link>
        <Link to="/popular" className="text-white hover:text-gray-300">
          Popular
        </Link>
        <Link to="/top-rated" className="text-white hover:text-gray-300">
          Top Rated
        </Link>
        <Link to="/Contact" className="text-white hover:text-gray-300">
          Contact
        </Link>
      </nav>
      <div className="flex items-center space-x-4">
        <Button value="Sign In" onClick={() => alert('Button Clicked!')} />
      </div>
    </div>
  )
}
