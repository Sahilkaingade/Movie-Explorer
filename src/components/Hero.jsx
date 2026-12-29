import React, { useEffect, useRef, useState } from 'react';
import Button from './Button';
import bgImage from '../assets/bg.png';
import slide2 from '../assets/slide2.jpg';
import slide3 from '../assets/slide3.jpg';

// Change the text, image and background color of each slide here
const slides = [
  {
    bg: 'bg-gradient-to-br from-black via-red-950 to-red-900',
    accent: 'text-yellow-400',
    tag: 'Your next movie is here',
    title: 'Welcome to',
    highlight: 'Movies Explorer',
    text: 'Discover the latest and greatest movies, explore upcoming releases, and find your next favorite film.',
    button: 'Explore Popular Movies',
    image: bgImage,
  },
  {
    bg: 'bg-gradient-to-br from-black via-red-950 to-red-900',
    accent: 'text-yellow-400',
    tag: 'Coming soon',
    title: 'See what is',
    highlight: 'Upcoming',
    text: 'Stay ahead with the newest releases before they reach the big screen.',
    button: 'Explore Upcoming Movies',
    image: slide2,
  },
  {
    bg: 'bg-gradient-to-br from-black via-red-950 to-red-900',
    accent: 'text-yellow-400',
    tag: 'Loved by movie fans',
    title: 'Watch what is',
    highlight: 'Popular',
    text: 'Browse the movies everyone is talking about right now.',
    button: 'Browse Popular Movies',
    image: slide3,
  },
];

const INTERVAL = 4000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const total = slides.length;

  const goTo = (i) => setIndex((i + total) % total);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return;

    const timer = setTimeout(() => setIndex((i) => (i + 1) % total), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, paused, total]);

  const handleTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(index + (diff > 0 ? 1 : -1));
    touchStart.current = null;
  };

  return (
    <section className="w-full bg-white px-3 py-4 font-[DM_Sans,sans-serif] sm:px-6 lg:px-8">
      <div
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl"
        aria-roledescription="carousel"
        aria-label="Featured movies"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => {
            const Heading = i === 0 ? 'h1' : 'h2';
            return (
              <div
                key={slide.highlight}
                className={`${slide.bg} flex min-h-[80vh] w-full shrink-0 flex-col items-center justify-center gap-8 px-6 pb-24 pt-10 transition-[visibility] duration-700 sm:px-10 lg:flex-row lg:gap-16 lg:px-16 ${
                  i === index ? 'visible' : 'invisible'
                }`}
              >
                <div
                  className={`flex w-full flex-col items-start text-left transition-all delay-200 duration-700 motion-reduce:transition-none lg:w-1/2 ${
                    i === index ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                >
                  <p className={`mb-3 text-base font-bold sm:text-lg ${slide.accent}`}>{slide.tag}</p>

                  <Heading className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
                    {slide.title}
                    <br />
                    <span className={slide.accent}>{slide.highlight}</span>
                  </Heading>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
                    {slide.text}
                  </p>

                  <div className="mt-8">
                    <Button value={slide.button} linkTo="/discover" />
                  </div>
                </div>

                <div
                  className={`flex w-full justify-center transition-all delay-300 duration-700 motion-reduce:transition-none lg:w-1/2 ${
                    i === index ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt=""
                    className="aspect-video h-auto w-full max-w-2xl rounded-3xl object-cover shadow-2xl shadow-black/60 ring-1 ring-white/20"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="absolute bottom-6 left-6 flex items-center gap-3 sm:left-10 lg:left-16">
          {slides.map((slide, i) => (
            <button
              key={slide.highlight}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? 'w-8 bg-white' : 'w-2.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}