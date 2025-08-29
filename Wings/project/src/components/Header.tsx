import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../inverted-image-removebg-preview.png';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img src={logo} alt="WishingWings Aerospace" className="h-16 w-auto" />
          <span className="text-white font-semibold tracking-wide hidden sm:block">WishingWings Aerospace</span>
        </Link>

        <nav className="flex items-center space-x-6 text-sm">
          <NavLink to="/" end className={({ isActive }) => `text-white/80 hover:text-white transition-colors ${isActive ? 'text-white' : ''}`}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => `text-white/80 hover:text-white transition-colors ${isActive ? 'text-white' : ''}`}>About</NavLink>
          <NavLink to="/technology" className={({ isActive }) => `text-white/80 hover:text-white transition-colors ${isActive ? 'text-white' : ''}`}>Technology</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `text-white/80 hover:text-white transition-colors ${isActive ? 'text-white' : ''}`}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;


