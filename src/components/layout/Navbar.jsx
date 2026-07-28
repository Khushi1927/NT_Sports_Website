import React, { useState } from 'react';
import logo from '../../assets/images/NT_sports_logo.webp';


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);


  return (
    <nav className="sticky top-0 z-50 w-full  bg-gradient-to-r from-[#031b38] via-[#052d4c]  backdrop-blur-2xl shadow-sm border-b border-white/20 transition-all duration-300 ">
      <div className="w-full flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <img 
            src={logo}
            alt="NT Sports Logo" 
            className="h-15 w-15 object-contain rounded-full" 
          />
          <div className="flex flex-col text-white font-extrabold uppercase tracking-wider text-sm leading-tight">
            <span>NT</span>
            <span>Sports</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 font-semibold text-xs tracking-wider uppercase">
          <a 
            href="#home" 
            className="text-emerald-400 hover:text-emerald-300 transition-colors duration-200"
          >
            Home
          </a>
          <a 
            href="#about" 
            className="text-white hover:text-emerald-400 transition-colors duration-200"
          >
            About
          </a>
          <a 
            href="#gallery" 
            className="text-white hover:text-emerald-400 transition-colors duration-200"
          >
            Gallery
          </a>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <a 
            href="#contact" 
            className="inline-block bg-white text-[#031b38] font-bold text-xs uppercase px-6 py-2.5 rounded-full shadow hover:bg-gray-100 transform active:scale-95 transition-all duration-200"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="blue hover:text-emerald-400 focus:outline-none p-2"
            aria-label="Toggle Menu"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-white/10 flex flex-col space-y-3 pb-2 text-center text-xs font-semibold uppercase">
          <a 
            href="#home" 
            className="text-emerald-400 py-1"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a 
            href="#about" 
            className="text-white hover:text-emerald-400 py-1"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a 
            href="#gallery" 
            className="text-white hover:text-emerald-400 py-1"
            onClick={() => setIsOpen(false)}
          >
            Gallery
          </a>
          <a 
            href="#contact" 
            className="inline-block bg-white text-[#031b38] font-bold px-6 py-2 rounded-full w-full mt-2"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;