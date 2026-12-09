'use client'

import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

const ThemeContext = createContext<{ isDark: boolean; toggle: () => void } | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Dark by default. A saved "light" choice is applied after load.
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'light') setIsDark(false)
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  function toggle() {
    setIsDark((value) => {
      const next = !value
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
      } catch {}
      return next
    })
  }

  return <ThemeContext.Provider value={{ isDark, toggle }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}