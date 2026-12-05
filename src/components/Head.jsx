import React from 'react'

export default function Head({ title, description, text }) {
  return (
    <div className="mx-auto flex min-h-[40vh] max-w-7xl flex-col justify-center px-5 py-12 sm:px-8 lg:min-h-[40vh] lg:px-12">
        <p className="mb-3 text-base text-red-700 sm:text-lg lg:text-xl">
          {description}
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-black sm:text-4xl md:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base lg:text-xl">
          {text}
        </p>
    </div>
  )
}
