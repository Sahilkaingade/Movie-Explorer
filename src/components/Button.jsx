import React from 'react'

export default function Button({value, onClick}) {
  return (
      <button onClick={onClick} className="bg-red-500 text-white font-bold px-4 py-2 rounded">
        {value}
      </button>
  )
}
