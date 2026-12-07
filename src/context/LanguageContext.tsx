import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en, zh, englishProjects } from '@/data/translations'
import { projects } from '@/data/projects'

type Language = 'en' | 'zh'
const LanguageContext = createContext<{
  language: Language
  copy: typeof en
  projects: typeof projects
  toggleLanguage: () => void
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem('portfolio-language') === 'zh' ? 'zh' : 'en'
    } catch {
      return 'en'
    }
  })
  const copy = language === 'en' ? en : zh
  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN'
    document.title = copy.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.pageTitle)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', copy.description)
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', language === 'en' ? 'en_US' : 'zh_CN')
    try {
      localStorage.setItem('portfolio-language', language)
    } catch {
      /* Browsing without storage remains supported. */
    }
  }, [language, copy])
  return (
    <LanguageContext.Provider
      value={{
        language,
        copy,
        projects: language === 'en' ? englishProjects : projects,
        toggleLanguage: () => setLanguage((value) => (value === 'en' ? 'zh' : 'en')),
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('LanguageProvider is required')
  return context
}
