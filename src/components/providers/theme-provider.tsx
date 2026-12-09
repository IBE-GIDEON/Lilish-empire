"use client"

import { createContext, useContext, useEffect, useMemo } from "react"

type Theme = "dark"

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: "light" | "dark") => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const NOOP = () => {}

/**
 * Lilish Beauty Empire uses its signature black & crimson luxury dark theme
 * consistently across both the hero portal and the online store.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("dark")
  }, [])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: "dark",
      setTheme: NOOP,
      toggleTheme: NOOP
    }),
    []
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return value
}
