'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import Link from 'next/link'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <nav className="fixed w-full z-50 bg-black/80 dark:bg-white/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-white dark:text-gray-900 font-bold text-xl flex items-center">
              <span className="text-2xl mr-2">🐯</span> AI@Princeton
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
              Home
            </Link>
            <Link href="/about" className="text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
              About
            </Link>
            <Link href="/officers" className="text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
              Officers
            </Link>
            <Link href="/aitt" className="text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
              AITT
            </Link>
            <Link href="/events" className="text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
              Events
            </Link>
            {/* Theme Toggle for Desktop */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900"
            >
              {theme === 'dark' ? '🌞' : '🌙'}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-black/90 dark:bg-white/90 backdrop-blur-md`}>
        <div className="px-2 pt-2 pb-3 space-y-1">
          <Link href="/" className="block px-3 py-2 text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
            Home
          </Link>
          <Link href="/about" className="block px-3 py-2 text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
            About
          </Link>
          <Link href="/officers" className="block px-3 py-2 text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
            Officers
          </Link>
          <Link href="/aitt" className="block px-3 py-2 text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
            AITT
          </Link>
          <Link href="/events" className="block px-3 py-2 text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900">
            Events
          </Link>
          {/* Theme Toggle for Mobile */}
          <button
            onClick={toggleTheme}
            className="block w-full text-left px-3 py-2 text-gray-300 dark:text-gray-600 hover:text-white dark:hover:text-gray-900"
          >
            {theme === 'dark' ? 'Switch to Light Mode 🌞' : 'Switch to Dark Mode 🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}