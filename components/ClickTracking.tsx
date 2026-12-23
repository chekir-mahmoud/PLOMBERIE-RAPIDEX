"use client"

import { useEffect } from "react"
import { pushEvent } from "@/lib/tracking"

// Suivi global des clics téléphone et WhatsApp (tous les liens du site, quel que soit le numéro).
// Aucune donnée personnelle n'est transmise : seulement le type de clic et la page.

const THROTTLE_MS = 1500

export default function ClickTracking() {
  useEffect(() => {
    const last: Record<string, number> = {}

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!link) return
      const href = link.getAttribute("href") ?? ""

      let event: "phone_call_click" | "whatsapp_click" | null = null
      if (href.startsWith("tel:")) event = "phone_call_click"
      else if (/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\/|^whatsapp:/i.test(href)) event = "whatsapp_click"
      if (!event) return

      // Anti double-clic : un seul événement par type sur une courte période
      const now = Date.now()
      if (now - (last[event] ?? 0) < THROTTLE_MS) return
      last[event] = now

      pushEvent(event)
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return null
}
