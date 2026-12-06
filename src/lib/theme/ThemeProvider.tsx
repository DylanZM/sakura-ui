import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ThemeContext } from './context'
import { isAccent, type Accent, type Theme } from './types'

export interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: Theme
  defaultAccent?: Accent
  themeStorageKey?: string
  accentStorageKey?: string
}

function getSystemTheme(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'paper'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'ink' : 'paper'
}

export function ThemeProvider({
  children,
  defaultTheme = 'paper',
  defaultAccent = 'sakura',
  themeStorageKey = 'sakura-theme',
  accentStorageKey = 'sakura-accent',
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return defaultTheme
    const saved = window.localStorage.getItem(themeStorageKey)
    if (saved === 'ink' || saved === 'paper') return saved
    return getSystemTheme()
  })

  const [accent, setAccent] = useState<Accent>(() => {
    if (typeof window === 'undefined') return defaultAccent
    const saved = window.localStorage.getItem(accentStorageKey)
    return isAccent(saved) ? saved : defaultAccent
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'ink') root.dataset.theme = 'ink'
    else delete root.dataset.theme
    window.localStorage.setItem(themeStorageKey, theme)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'ink' ? '#121118' : '#f7f2e8')
  }, [theme, themeStorageKey])

  useEffect(() => {
    document.documentElement.dataset.accent = accent
    window.localStorage.setItem(accentStorageKey, accent)
  }, [accent, accentStorageKey])

  const value = useMemo(
    () => ({ theme, setTheme, accent, setAccent }),
    [theme, accent],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
