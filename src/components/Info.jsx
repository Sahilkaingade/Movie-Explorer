import React from 'react';

export default function Info({ des, title, text, text2 }) {
  return (
    <div className="flex flex-col md:flex-row h-125 justify-between items-start gap-0 lg:gap-10 px-5 sm:px-10 lg:px-20 xl:pl-40 py-12">
        <div className="flex flex-col gap-4 w-full md:w-[50%] h-full justify-center">
            <p className="text-base sm:text-lg lg:text-xl text-red-700">{des}</p>
            <h1 className="text-2xl sm:text-3xl lg:text-6xl font-bold text-black">{title}</h1>
        </div>
        <div className="flex flex-col gap-4 w-full md:w-[50%] align-middle h-full justify-center">
            <p className="text-base sm:text-md lg:text-lg text-gray-600">{text}</p>
            <p className="text-base sm:text-md lg:text-lg text-gray-600">{text2}</p>
        </div>
    </div>
  )
}
