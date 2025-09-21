import { useState } from 'react'
import logo from '../assets/logo.png'
import React from "react";  

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="fixed w-full bg-white/95 backdrop-blur-md shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center py-4">
        <img src={logo} alt="Logo" className="h-14" />
        <nav className="hidden md:flex gap-8">
            <a href="#home" className="hover:text-primary">Home</a>
          <a href="#shop" className="hover:text-primary">Shop</a>
          <a href="#gallery" className="hover:text-primary">Gallery</a>
          <a href="#shop" className="hover:text-primary">Shop</a>
          <a href="#newsletter" className="hover:text-primary">Newsletter</a>
        </nav>
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-gray-700"></span>
            <span className="block w-6 h-0.5 bg-gray-700"></span>
            <span className="block w-6 h-0.5 bg-gray-700"></span>
          </div>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg flex flex-col p-4 gap-4">
          <a href="#home" className="hover:text-primary">Home</a>
          <a href="#shop" className="hover:text-primary">Shop</a>
          <a href="#gallery" className="hover:text-primary">Gallery</a>
          <a href="#shop" className="hover:text-primary">Shop</a>
          <a href="#newsletter" className="hover:text-primary">Newsletter</a>
        </div>
      )}
    </header>
  )
}
