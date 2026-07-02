import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { translations, type Language, type Translation } from '../config/translations'
import { getLanguageFromRoute } from '../utils/routing'

interface LanguageContextValue {
  language: Language
  t: Translation
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = getLanguageFromRoute()
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = t.dir
    document.title = t.pageTitle

    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', t.metaDescription)
  }, [language, t])

  return (
    <LanguageContext.Provider value={{ language, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
