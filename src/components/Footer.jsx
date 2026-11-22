import React from 'react'

export default function Footer() {
  return (
    <div className="lg:flex justify-between items-center bg-black text-white p-8 text-center">
      <div className="text-white text-xl font-bold flex items-center justify-center"><div className="bg-red-500 rounded-xl w-10 h-10 flex items-center justify-center mr-2">E</div>Explorer</div>
      <div className="text-white text-sm mt-4 lg:mt-0">
        &copy; {new Date().getFullYear()} Movies Explorer. All rights reserved.
      </div>
      <div className="mb-2 mt-4 lg:mt-0">
        <a href="/about" className="text-white hover:text-gray-300 mx-2">
          Discover
        </a>
        <a href="/privacy" className="text-white hover:text-gray-300 mx-2">
          Privacy Policy
        </a>
      </div>
    </div>
  )
}
