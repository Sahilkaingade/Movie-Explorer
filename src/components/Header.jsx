
import React, { useState } from 'react';
import { Link } from 'react-router';
import Button from './Button';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Upcoming', path: '/upcoming' },
    { name: 'Latest', path: '/latest' },
    { name: 'Popular', path: '/popular' },
    { name: 'Top Rated', path: '/toprated' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="w-full bg-linear-to-r from-black via-red-950 to-red-900 px-4 md:px-8 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-white text-xl font-bold flex items-center"
        >
          <div className="bg-[#f52b38] rounded-xl w-10 h-10 flex items-center justify-center mr-2 text-white shadow-md">
            E
          </div>
          Explorer
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-white font-medium hover:text-red-400 transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Sign In + Mobile Menu */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <Button
              value="Sign In"
              linkTo="/login"
            />
          </div>

          {/* Hamburger */}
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
        <nav className="lg:hidden mt-4 border-t border-red-800 pt-4 flex flex-col items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeMenu}
              className="text-white font-medium hover:text-red-400 transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}

          <div className="sm:hidden pt-2">
            <Button
              value="Sign In"
              linkTo="/login"
            />
          </div>
        </nav>
      )}
    </header>
  );
}
