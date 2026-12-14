
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { Routes, Route, useLocation } from 'react-router';

import About from './pages/About';
import Home from './pages/Home';
import Login from './pages/Login';
import Upcoming from './pages/Upcoming';
import Latest from './pages/Latest';
import Popular from './pages/Popular';
import Top from './pages/Top';
import Contact from './pages/Contact';
import Discover from './pages/Discover';
import Privacy from './pages/Privacy';
import Register from './pages/Register';
import MovieDetails from './pages/MovieDetails';

export default function App() {
  const location = useLocation();

  const hideLayout = ['/login', '/register'].includes(location.pathname);

  return (
    <>
      {!hideLayout && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/latest" element={<Latest />} />
        <Route path="/popular" element={<Popular />} />
        <Route path="/toprated" element={<Top />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}
