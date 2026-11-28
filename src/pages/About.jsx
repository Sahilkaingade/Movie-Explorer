import React from 'react';
import Uhero from '../components/Uhero';
import Info from '../components/Info';

export default function About() {
  return (
    <div>
      <Uhero title="Made for movie lovers." des="About us" text="A simple place to discover remarkable stories without the endless scrolling." />
      <Info des="Our story" title="We make choosing a movie easy." text="Movies Explorer brings popular, upcoming and highly rated films together in one focused experience. We believe discovery should feel exciting—not overwhelming." text2="Browse curated collections, save favorites to your watchlist and find something worth watching in minutes." />
   </div>
  )
}
