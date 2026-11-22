
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { Routes, Route, useLocation } from 'react-router';

import About from './pages/About';
import Home from './pages/Home';
import Login from './pages/Login';

export default function App() {
  const location = useLocation();

  const hideLayout = ['/login'].includes(location.pathname);

  return (
    <>
      {!hideLayout && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}
