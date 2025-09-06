import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinkClass = (path) => {
    return `hover:text-gray-900 transition-colors ${
      isActive(path) ? 'text-gray-900 font-bold' : ''
    }`;
  };

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-white z-50 shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-3xl font-serif font-bold text-gray-800">
            TFCWorld.
          </Link>
          <nav className="hidden md:flex items-center space-x-8 text-lg font-semibold text-gray-600">
            <Link to="/" className={navLinkClass('/')}>Home</Link>
            <Link to="/about" className={navLinkClass('/about')}>About Us</Link>
            <Link to="/trips" className={navLinkClass('/trips')}>Our Trips</Link>
            <Link to="/special-interest" className={navLinkClass('/special-interest')}>Special Interest</Link>
            <Link to="/contact" className={navLinkClass('/contact')}>Contact Us</Link>
          </nav>
          <div className="hidden md:block">
            <button className="px-6 py-2 rounded-full border-2 border-gray-800 text-gray-800 font-semibold hover:bg-gray-800 hover:text-white transition-colors">
              Request A Quote
            </button>
          </div>
          <button className="md:hidden" onClick={toggleMenu}>
            <Menu className="h-8 w-8 text-gray-800" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center space-y-8 text-2xl font-semibold animate-fade-in-down">
          <button className="absolute top-6 right-6" onClick={toggleMenu}>
            <X className="h-8 w-8 text-gray-800" />
          </button>
          <Link to="/" className="text-gray-800" onClick={toggleMenu}>Home</Link>
          <Link to="/about" className="text-gray-800" onClick={toggleMenu}>About Us</Link>
          <Link to="/trips" className="text-gray-800" onClick={toggleMenu}>Our Trips</Link>
          <Link to="/special-interest" className="text-gray-800" onClick={toggleMenu}>Special Interest</Link>
          <Link to="/contact" className="text-gray-800" onClick={toggleMenu}>Contact Us</Link>
          <button className="px-8 py-3 rounded-full border-2 border-gray-800 text-gray-800 font-semibold mt-4">
            Request A Quote
          </button>
        </div>
      )}
    </>
  );
};

export default Header;
