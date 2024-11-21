'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="fixed top-4 right-4 z-50 p-3 rounded-lg bg-white/10 dark:bg-gray-800 
        backdrop-blur-sm border border-white/20 dark:border-gray-700
        text-white dark:text-gray-900"
    >
      {theme === 'dark' ? '🌞' : '🌙'}
    </button>
  )
}