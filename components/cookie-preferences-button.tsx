"use client"

import type { ReactNode } from "react"

type ZarazConsent = { showConsentModal?: () => void; consent?: { modal?: boolean } }

// Çerez onayı Cloudflare Zaraz'da (kenarda eklenir, bu repoda değil; stil/metin: docs/zaraz/).
// Zaraz yoksa (localhost, *.vercel.app önizlemeleri) sessizce hiçbir şey yapmaz.
export function openCookiePreferences() {
  const zaraz = (window as unknown as { zaraz?: ZarazConsent }).zaraz
  if (typeof zaraz?.showConsentModal === "function") {
    zaraz.showConsentModal()
  } else if (zaraz?.consent) {
    zaraz.consent.modal = true
  }
}

export function CookiePreferencesButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" onClick={openCookiePreferences} className={`cursor-pointer ${className ?? ""}`}>
      {children}
    </button>
  )
}
