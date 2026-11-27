import React from 'react';
import Whiteb from './Whiteb';

export default function Curious() {
  return (
    <div className="bg-red-500 h-60 lg:h-[40vh] flex flex-col items-center justify-center text-center">
      <p className="text-white text-lg font-bold">Stay curious</p>
      <h1 className="text-3xl lg:text-6xl text-white">Great movies are worth<br />discovering.</h1><br/>
      <Whiteb value="See top rated" linkTo="/discover" />
    </div>
  )
}
