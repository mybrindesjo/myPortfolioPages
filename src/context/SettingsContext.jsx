import { createContext, useContext, useEffect, useState } from 'react'

// Delar tema (ljust/mörkt) och språk (sv/en) mellan alla sidor
// och sparar valen i localStorage, precis som tidigare.
const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [lang, setLang] = useState(() => localStorage.getItem('language') || 'sv')

  useEffect(() => {
    document.body.classList.remove('light-mode', 'dark-mode')
    document.body.classList.add(`${theme}-mode`)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('language', lang)
  }, [lang])

  const value = {
    theme,
    lang,
    toggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
    toggleLang: () => setLang((l) => (l === 'sv' ? 'en' : 'sv')),
    // t('Hem', 'Home') ger rätt text för valt språk
    t: (sv, en) => (lang === 'sv' ? sv : en),
  }

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  return useContext(SettingsContext)
}
