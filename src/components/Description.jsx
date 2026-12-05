import React from 'react';
import Paragraph from './Paragraph';

export default function Description({ title, text }) {
  return (
    <div className="mx-auto flex min-h-[25vh] max-w-7xl flex-col justify-center px-5 sm:px-8 lg:min-h-[25vh] lg:px-12">
      <h1 className="text-2xl font-bold leading-tight tracking-tight text-black sm:text-2xl md:text-3xl lg:text-4xl">
          {title}
        </h1>
        <Paragraph text={text} />
    </div>
  )
}
