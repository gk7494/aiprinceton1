'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'AI Tiger Trek', href: '/aitt' },
    { name: 'About', href: '/about' },
    { name: 'Officers', href: '/officers' },
    { name: 'Past Presentations', href: '/past-presentations' },
  ];

  return (
    <nav className="fixed w-full z-50">
      {/* Main Navigation Bar */}
      <div className="bg-gradient-to-b from-black/95 to-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center space-x-2 z-50"
            >
              <span className="text-princeton-orange font-bold text-xl">AI@Princeton</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-princeton-orange transition-colors duration-200 text-sm font-medium"
                >
                  {item.name}
                </Link>
              ))}
              <button className="bg-princeton-orange text-white px-4 py-2 rounded-full text-sm font-medium 
                hover:bg-princeton-orange-dark transition-colors duration-200
                shadow-[0_0_20px_rgba(245,128,37,0.2)]">
                Join Us
              </button>
            </div>

            {/* Improved Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden z-50 w-10 h-10 flex items-center justify-center rounded-full
                bg-princeton-orange/10 hover:bg-princeton-orange/20 transition-colors duration-200
                focus:outline-none"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <div className="relative w-5 h-4">
                <span 
                  className={`absolute w-5 h-0.5 bg-princeton-orange transform transition-all duration-300 ease-in-out
                    ${isMenuOpen ? 'rotate-45 translate-y-1.5' : 'translate-y-0'}`}
                />
                <span 
                  className={`absolute w-5 h-0.5 bg-princeton-orange transform transition-all duration-300 ease-in-out translate-y-1.5
                    ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}
                />
                <span 
                  className={`absolute w-5 h-0.5 bg-princeton-orange transform transition-all duration-300 ease-in-out
                    ${isMenuOpen ? '-rotate-45 translate-y-1.5' : 'translate-y-3'}`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div 
        className={`fixed inset-0 bg-black/95 backdrop-blur-lg transform transition-all duration-500 ease-in-out md:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full
            bg-princeton-orange/10 hover:bg-princeton-orange/20 transition-colors duration-200
            focus:outline-none"
          aria-label="Close menu"
        >
          <svg 
            className="w-6 h-6 text-princeton-orange" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>

        <div className="flex flex-col justify-center items-center h-full">
          <div className="space-y-6 text-center">
            {navItems.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className="text-gray-300 hover:text-princeton-orange text-xl font-medium
                    transition-colors duration-200 block py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </div>
            ))}
            <div className="pt-6">
              <button className="bg-princeton-orange/20 hover:bg-princeton-orange text-princeton-orange hover:text-white 
                px-8 py-3 rounded-full text-lg font-medium transition-all duration-300
                border-2 border-princeton-orange hover:border-transparent
                shadow-[0_0_20px_rgba(245,128,37,0.2)]">
                Join Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;