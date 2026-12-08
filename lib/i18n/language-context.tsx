"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Locale = "tr" | "en"

interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const STORAGE_KEY = "h3s-locale"

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("tr")

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored === "tr" || stored === "en") {
        setLocaleState(stored)
      }
    } catch {
      // localStorage erişilemiyorsa (gizli sekme vb.) sessizce varsayılanda kal
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    // Çerez penceresi (Cloudflare Zaraz) sitenin dil seçimini izlesin; varsayılan TR. Zaraz değeri tarayıcıda
    // saklar ve pencere metnini sayfa yüklenirken sunucuda hazırladığı için yeni dil bir sonraki tam sayfa
    // yüklemesinde geçerli olur. İlk ziyarette tarayıcı dili belirler. Zaraz yoksa (localhost, önizlemeler) bir şey yapmaz.
    try {
      const zaraz = (window as unknown as { zaraz?: { set?: (key: string, value: string) => void } }).zaraz
      zaraz?.set?.("__zarazConsentLanguage", locale)
    } catch {
      // yoksay
    }
  }, [locale])

  const setLocale = (next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // yoksay
    }
  }

  const toggleLocale = () => setLocale(locale === "tr" ? "en" : "tr")

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
