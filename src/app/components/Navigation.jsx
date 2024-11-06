'use client';

import Link from 'next/link';
import { useState } from 'react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'AI Tiger Trek', href: '/aitt' },
    { name: 'About', href: '/about' },
    { name: 'Officers', href: '/officers' },
    { name: 'Past Presentations', href: '/past-presentations' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-gradient-to-b from-black/95 to-black/80 backdrop-blur-sm border-b border-white/10">
      {/* Desktop Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2"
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

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 
                hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`md:hidden transform transition-transform duration-200 ease-in-out ${
          isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/95 backdrop-blur-sm">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-gray-300 hover:text-princeton-orange block px-3 py-2 rounded-md text-base font-medium
                transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <button className="w-full mt-4 bg-princeton-orange text-white px-4 py-2 rounded-full text-sm font-medium 
            hover:bg-princeton-orange-dark transition-colors duration-200
            shadow-[0_0_20px_rgba(245,128,37,0.2)]">
            Join Us
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;