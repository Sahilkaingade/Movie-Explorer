import React from 'react'
import Hero from '../components/Hero';
import PopularCard from '../components/Popularcard';
import Curious from '../components/Curious';

export default function Home() {
  return (
    <div>
      <Hero />
      <PopularCard />
      <Curious />
    </div>
  )
}
