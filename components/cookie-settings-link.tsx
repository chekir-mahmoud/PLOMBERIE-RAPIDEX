"use client"

import { OPEN_CONSENT_EVENT } from "@/lib/consent"

// Lien « Gérer les cookies » : rouvre le panneau de consentement
export default function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Gérer les cookies
    </button>
  )
}
