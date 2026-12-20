import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
<nav className="bg-gray-800 p-4">
  <div className="container mx-auto flex items-center justify-between">
    <div className="text-white font-bold text-xl">My Website</div>
    <div className="space-x-4">
      <Link to="/register" className="text-gray-300 hover:text-white">Home</Link>
      <Link to="/login" className="text-gray-300 hover:text-white">About</Link>
      <Link to="/register" className="text-gray-300 hover:text-white">Login</Link>
    </div>
  </div>
</nav>
  )
}
