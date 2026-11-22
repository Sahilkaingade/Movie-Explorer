
import React, { useState } from 'react';
import { Link } from 'react-router';
import Button from './Button';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="bg-black w-full px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-white text-xl font-bold flex items-center">
          <div className="bg-red-500 rounded-xl w-10 h-10 flex items-center justify-center mr-2">
            E
          </div>
          Explorer
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-10">
          <Link to="/" className="text-white hover:text-red-500 transition">Home</Link>
          <Link to="/about" className="text-white hover:text-red-500 transition">About</Link>
          <Link to="/upcoming" className="text-white hover:text-red-500 transition">Upcoming</Link>
          <Link to="/latest" className="text-white hover:text-red-500 transition">Latest</Link>
          <Link to="/popular" className="text-white hover:text-red-500 transition">Popular</Link>
          <Link to="/top-rated" className="text-white hover:text-red-500 transition">Top Rated</Link>
          <Link to="/Contact" className="text-white hover:text-red-500 transition">Contact</Link>
        </nav>

        {/* Sign In + Mobile Menu Button */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <Button
              value="Sign In"
              onClick={() => alert('Button Clicked!')}
            />
          </div>

          {/* Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white text-3xl focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="lg:hidden mt-4 border-t border-gray-700 pt-4 flex flex-col items-center gap-4">
          <Link to="/" onClick={closeMenu} className="text-white hover:text-red-500">Home</Link>
          <Link to="/about" onClick={closeMenu} className="text-white hover:text-red-500">About</Link>
          <Link to="/upcoming" onClick={closeMenu} className="text-white hover:text-red-500">Upcoming</Link>
          <Link to="/latest" onClick={closeMenu} className="text-white hover:text-red-500">Latest</Link>
          <Link to="/popular" onClick={closeMenu} className="text-white hover:text-red-500">Popular</Link>
          <Link to="/top-rated" onClick={closeMenu} className="text-white hover:text-red-500">Top Rated</Link>
          <Link to="/Contact" onClick={closeMenu} className="text-white hover:text-red-500">Contact</Link>

          <div className="sm:hidden pt-2">
            <Button
              value="Sign In"
              onClick={() => alert('Button Clicked!')}
            />
          </div>
        </nav>
      )}
    </header>
  );
}
