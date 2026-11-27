
import React from 'react';
import { Link } from 'react-router';

export default function Button({ value, onClick, linkTo }) {
  return (
    <Link
      to={linkTo}
      onClick={onClick}
      className="bg-white text-gray-800 font-bold px-4 py-2 rounded inline-block"
    >
      {value}
    </Link>
  );
}
