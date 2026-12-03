import React from 'react';
import Uhero from '../components/Uhero';
import Info from '../components/Info';
import Partners from '../components/Partners';
import Partner1 from '../assets/partnerlogo1.png';
import Partner2 from '../assets/partnerlogo2.png';
import Partner3 from '../assets/partnerlogo3.png';

export default function About() {
  return (
    <div>
      <Uhero
        title="Made for movie lovers."
        des="About us"
        text="A simple place to discover remarkable stories without the endless scrolling."
      />

      <Info
        des="Our story"
        title="We make choosing a movie easy."
        text="Movies Explorer brings popular, upcoming and highly rated films together in one focused experience. We believe discovery should feel exciting—not overwhelming."
        text2="Browse curated collections, save favorites to your watchlist and find something worth watching in minutes."
      />

      {/* Partners Section */}
      <div className="flex flex-wrap flex-row items-center justify-center gap-8 sm:gap-12 lg:gap-20 px-4 py-10 sm:py-14 lg:py-16">
        <Partners partnerlogo={Partner1} />
        <Partners partnerlogo={Partner2} />
        <Partners partnerlogo={Partner3} />
      </div>
    </div>
  );
}