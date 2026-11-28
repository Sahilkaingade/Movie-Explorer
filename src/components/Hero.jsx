import React from 'react';
import Button from './Button';
import bgImage from '../assets/bg.png';

export default function Hero() {
  return (
    <div className="bg-gray-100 h-screen lg:h-[90vh] flex flex-col lg:flex-row items-center justify-center space-x-0 lg:space-x-50 font-[DM Sans, sans-serif]">
    <div className="text-black p-8 text-left h-screen lg:h-[90vh] flex flex-col justify-center items-left">
      <p className="text-xl lg:text-xl font-bold text-red-500">Your next movie is here</p>
      <h1 className="text-4xl lg:text-8xl text-black">Welcome to <br /><span className="text-red-500">Movies Explorer</span></h1>
      <p className="text-lg text-gray-600 mt-4">Discover the latest and greatest movies, explore upcoming releases,<br/> and find your next favorite film. </p>
      <div className="mt-8">
        <Button value="Explore Popular Movies" onClick={() => alert("Button clicked!")} />  
      </div>
    </div>
    <div>
      <img src={bgImage} alt="Background" className="w-112.5 h-full object-cover p-10" />
    </div>
    </div>
  )
}
