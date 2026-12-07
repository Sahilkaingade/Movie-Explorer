import React from 'react'
import Hero from '../components/Hero';
import PopularCard from '../components/Popularcard';
import Curious from '../components/Curious';
import Singleinfo from '../components/Singleinfo';
import Contactform from '../components/Contactform';

export default function Home() {
  return (
    <div>
      <Hero />
      <PopularCard />
      <Curious />
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center gap-20 px-5 py-14 sm:px-8 sm:py-16 md:flex-row md:items-center md:gap-12 lg:px-12 lg:py-20"> 
        <Singleinfo des="Contact" title="Get in touch" text="Have a movie recommendation, a question about an upcoming release, or feedback on something you spotted on the site? Fill in the form and let us know. We read every message and love hearing what fellow movie fans are watching." text2="We usually reply within 1 to 2 business days. If you're reporting an issue, add a few details about what you saw so we can fix it faster." />
        <Contactform />
      </div> 
    </div>
  )
}
