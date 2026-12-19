
import React from 'react';
import { useParams } from 'react-router';
import movies from '../data/movieData';
import Pages from '../components/moviepages/Pages';

export default function MovieDetails() {
  const { id } = useParams();

  const movie = movies.find(
    (item) => item.id === Number(id)
  );

  if (!movie) {
    return <h1 className="text-center text-3xl p-20">
      Movie Not Found
    </h1>;
  }

  return (
    <Pages
      text={`${movie.year} | ${movie.genre} | ${movie.duration}`}
      names={movie.title}
      des={movie.description}
      bgImage={movie.imageUrl}
      link={movie.Link}
      movie={movie}
    />
  );
}
