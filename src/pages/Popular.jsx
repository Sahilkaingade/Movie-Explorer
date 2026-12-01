import React from 'react';
import Uhero from '../components/Uhero';
import PopularCard from '../components/Popularcard';

export default function Popular() {
  return (
    <div>
        <Uhero title="Popular movies" des="Audience favorites" text="The films everyone is watching and talking about." />
        <PopularCard />
    </div>
  )
}
