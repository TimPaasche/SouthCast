import React, { createContext, useContext, useEffect, useState } from "react"

type Theme = "light" | "dark"
export type Language = "en" | "de"

type PreferencesContextValue = {
  theme: Theme
  setTheme: (t: Theme) => void
  toggleTheme: () => void
  language: Language
  setLanguage: (l: Language) => void
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const s = localStorage.getItem("theme")
      return (s as Theme) ?? "light"
    } catch {
      return "light"
    }
  })

  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const s = localStorage.getItem("language")
      return ((s as Language) ?? "en")
    } catch {
      return "en"
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem("theme", theme)
    } catch {}

    // Apply theme class to document element for Tailwind's "class" dark mode.
    try {
      const root = document.documentElement
      if (theme === "dark") {
        root.classList.add("dark")
      } else {
        root.classList.remove("dark")
      }
    } catch {}
  }, [theme])

  useEffect(() => {
    try {
      localStorage.setItem("language", language)
    } catch {}
  }, [language])

  const setTheme = (t: Theme) => setThemeState(t)
  const toggleTheme = () => setThemeState((t) => (t === "light" ? "dark" : "light"))
  const setLanguage = (l: Language) => setLanguageState(l)

  return (
    <PreferencesContext.Provider
      value={{ theme, setTheme, toggleTheme, language, setLanguage }}
    >
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error("usePreferences must be used within PreferencesProvider")
  return ctx
}

