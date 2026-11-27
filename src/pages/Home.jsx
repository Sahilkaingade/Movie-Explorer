import React from 'react'
import Hero from '../components/Hero';
import Popular from '../components/Popular';
import Curious from '../components/Curious';

export default function Home() {
  return (
    <div>
      <Hero />
      <Popular />
      <Curious />
    </div>
  )
}
