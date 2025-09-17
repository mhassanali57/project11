'use client'
import React from 'react'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <div className="relative h-screen w-full bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 text-white flex flex-col justify-center items-center text-center">
      <Navbar />

      <h1 className="text-5xl font-bold mb-6">🎉 Welcome to my Site!</h1>

      <button className="absolute bottom-6 left-6 bg-white text-blue-600 font-semibold px-6 py-2 rounded hover:bg-gray-100 shadow-lg transition">
        Get Started
      </button>
    </div>
  )
}

export default Home
