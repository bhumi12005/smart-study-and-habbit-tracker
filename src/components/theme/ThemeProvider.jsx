import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeContext = createContext(null)

const STORAGE_KEYS = {
  theme: 'sst_theme',
  accent: 'sst_accent',
}

function applyThemeToDom(theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
}

function applyAccentToDom(accent) {
  const root = document.documentElement
  const style = root.style

  if (accent === 'blue') {
    style.setProperty('--accent', 'var(--brand-blue)')
    style.setProperty('--accent2', 'var(--brand-purple)')
    return
  }

  style.setProperty('--accent', 'var(--brand-purple)')
  style.setProperty('--accent2', 'var(--brand-blue)')
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark')
  const [accent, setAccent] = useState('purple')

  useEffect(() => {
    const storedTheme = localStorage.getItem(STORAGE_KEYS.theme)
    const storedAccent = localStorage.getItem(STORAGE_KEYS.accent)

    const nextTheme = storedTheme === 'light' ? 'light' : 'dark'
    const nextAccent = storedAccent === 'blue' ? 'blue' : 'purple'

    setTheme(nextTheme)
    setAccent(nextAccent)
    applyThemeToDom(nextTheme)
    applyAccentToDom(nextAccent)
  }, [])

  useEffect(() => {
    applyThemeToDom(theme)
    localStorage.setItem(STORAGE_KEYS.theme, theme)
  }, [theme])

  useEffect(() => {
    applyAccentToDom(accent)
    localStorage.setItem(STORAGE_KEYS.accent, accent)
  }, [accent])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      accent,
      setAccent,
    }),
    [theme, accent],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
