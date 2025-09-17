'use client'
import React, { useState } from 'react'

const Navbar = () => {
  const [selected, setSelected] = useState<string | null>(null)

  const toggleDetail = (section: string) => {
    setSelected(prev => (prev === section ? null : section))
  }

  return (
    <div className="absolute top-4 right-6 space-x-4 text-white font-medium text-lg z-10">
      <button onClick={() => toggleDetail('home')} className="hover:underline">Home</button>
      <button onClick={() => toggleDetail('about')} className="hover:underline">About</button>
      <button onClick={() => toggleDetail('contact')} className="hover:underline">Contact</button>

      {selected === 'home' && (
        <div className="mt-4 text-sm bg-white text-black p-3 rounded shadow absolute right-0 top-10 w-48">
          <p><strong>Home:</strong> You're on the main page with a colorful background.</p>
        </div>
      )}
      {selected === 'about' && (
        <div className="mt-4 text-sm bg-white text-black p-3 rounded shadow absolute right-0 top-10 w-48">
          <p><strong>About:</strong> This site is madee by Hassan with Next.js 15 & Tailwind CSS.</p>
        </div>
      )}
      {selected === 'contact' && (
        <div className="mt-4 text-sm bg-white text-black p-3 rounded shadow absolute right-0 top-10 w-48">
          <p><strong>Contact:</strong> Email us at hello@example.com</p>
        </div>
      )}
    </div>
  )
}

export default Navbar
