import React from 'react'
import './App.css';

import { Routes, Route, NavLink } from 'react-router-dom'
import Discover from './components/Discover'
import Collection from './components/Collection'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-400 to-purple-500 text-center p-6 text-white">
      <h1 className="text-4xl font-bold mb-2">🔥 Pokemon Collection App</h1>
      <p className="mb-6 text-lg">Discover, collect, and organize your favorite Pokemon!</p>
      
      <div className="space-x-4 mb-8">
        <NavLink
          to="/"
          className={({ isActive }) => `px-4 py-2 rounded-full ${isActive ? 'bg-purple-700' : 'bg-white text-black'}`}
        >
          🔍 Discover Pokemon
        </NavLink>
        <NavLink
          to="/collection"
          className={({ isActive }) => `px-4 py-2 rounded-full ${isActive ? 'bg-purple-700' : 'bg-white text-black'}`}
        >
          📦 My Collection
        </NavLink>
      </div>

      <Routes>
        <Route path="/" element={<Discover />} />
        <Route path="/collection" element={<Collection />} />
      </Routes>
    </div>
  )
}

export default App
