"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { OPEN_CONSENT_EVENT, readConsent, saveConsent } from "@/lib/consent"

// Bandeau de consentement : Tout accepter / Tout refuser / Personnaliser.
// Rendu uniquement côté client (après montage) pour éviter tout écart d'hydratation.

type View = "hidden" | "banner" | "settings"

// Boutons du bandeau (fond noir) : même taille pour Refuser et Accepter
const btnRefuse =
  "inline-flex h-9 min-w-[5.5rem] items-center justify-center rounded-full bg-white px-4 text-xs font-bold text-(--brand-primary) transition-colors hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-accent) focus-visible:ring-offset-2 focus-visible:ring-offset-(--brand-primary)"
const btnAccept =
  "inline-flex h-9 min-w-[5.5rem] items-center justify-center rounded-full bg-(--brand-accent) px-4 text-xs font-bold text-(--brand-on-accent) transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-(--brand-primary)"
const btnSecondary =
  "inline-flex h-10 items-center justify-center rounded-full border-2 border-(--brand-primary) bg-white px-5 text-sm font-bold text-(--brand-primary) transition-colors hover:bg-(--brand-primary) hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-accent) focus-visible:ring-offset-2"

function Toggle({
  id,
  checked,
  disabled,
  onChange,
  label,
  description,
}: {
  id: string
  checked: boolean
  disabled?: boolean
  onChange?: (v: boolean) => void
  label: string
  description: string
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-gray-200 py-3 last:border-b-0">
      <div className="min-w-0">
        <label htmlFor={id} className="block text-sm font-bold text-(--brand-primary)">
          {label}
        </label>
        <p id={`${id}-desc`} className="mt-1 text-sm leading-relaxed text-gray-600">
          {description}
        </p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={`${id}-desc`}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-accent) focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${
          checked ? "bg-(--brand-primary)" : "bg-gray-300"
        }`}
      >
        <span className="sr-only">{checked ? "Activé" : "Désactivé"}</span>
        <span
          aria-hidden="true"
          className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`}
        />
      </button>
    </div>
  )
}

export default function CookieConsent() {
  const [view, setView] = useState<View>("hidden")
  const [ads, setAds] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)

  // Lecture du choix à chaque ouverture de page
  useEffect(() => {
    const stored = readConsent()
    if (stored) {
      setAds(stored.ads)
    } else {
      setView("banner")
    }

    const open = () => {
      const current = readConsent()
      setAds(current?.ads ?? false)
      setView("settings")
    }
    window.addEventListener(OPEN_CONSENT_EVENT, open)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open)
  }, [])

  const decide = useCallback((acceptAds: boolean) => {
    saveConsent(acceptAds)
    setAds(acceptAds)
    setView("hidden")
  }, [])

  // Panneau de personnalisation : focus et touche Échap
  useEffect(() => {
    if (view !== "settings") return
    dialogRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      // Échap ferme le panneau ; sans choix enregistré, on revient au bandeau
      if (e.key === "Escape") setView(readConsent() ? "hidden" : "banner")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [view])

  if (view === "hidden") return null

  if (view === "banner") {
    // Bandeau compact aux couleurs du site (marine / blanc / bleu vif) :
    // sur mobile, une barre basse de 2 lignes de texte et une rangée de boutons.
    // Refuser et Accepter ont la même taille et le même poids visuel (CNIL).
    return (
      <div
        role="region"
        aria-label="Gestion des cookies"
        className="theme-rose fixed inset-x-0 bottom-0 z-[10050] bg-(--brand-primary) text-white shadow-[0_-6px_24px_rgba(0,0,0,0.25)] sm:inset-x-auto sm:bottom-4 sm:left-4 sm:max-w-sm sm:rounded-2xl"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="px-3 py-2.5 sm:p-4">
          <p className="text-xs leading-snug text-white/85">
            Nous utilisons des cookies Google Ads pour mesurer nos annonces, seulement avec votre accord.{" "}
            <Link href="/cookies" className="font-semibold text-(--brand-accent) underline underline-offset-2">
              En savoir plus
            </Link>
          </p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setView("settings")}
              className="mr-auto shrink-0 py-1 text-xs font-semibold text-white/85 underline underline-offset-2 hover:text-(--brand-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-accent)"
            >
              Personnaliser
            </button>
            <button type="button" className={btnRefuse} onClick={() => decide(false)}>
              Refuser
            </button>
            <button type="button" className={btnAccept} onClick={() => decide(true)}>
              Accepter
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="theme-rose fixed inset-0 z-[10050] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-settings-title"
        className="relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white text-gray-800 shadow-2xl outline-none sm:rounded-2xl"
      >
        <div className="overflow-y-auto p-4 sm:p-6">
          <h2 id="cookie-settings-title" className="text-base font-bold sm:text-lg text-(--brand-primary)">
            Personnaliser les cookies
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
            Choisissez les catégories que vous acceptez. Votre choix est conservé 6 mois et reste modifiable à tout
            moment.
          </p>

          <div className="mt-3">
            <Toggle
              id="cc-essential"
              checked
              disabled
              label="Cookies essentiels (toujours actifs)"
              description="Nécessaires au fonctionnement du site et à la mémorisation de vos choix. Ils ne servent pas au suivi."
            />
            <Toggle
              id="cc-ads"
              checked={ads}
              onChange={setAds}
              label="Publicité"
              description="Mesure des conversions Google Ads (demande de devis, appel, WhatsApp) et conversions améliorées."
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-gray-200 bg-white p-3 sm:p-5" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
          <button type="button" className={btnSecondary} onClick={() => decide(false)}>
            Tout refuser
          </button>
          <button type="button" className={btnSecondary} onClick={() => decide(true)}>
            Tout accepter
          </button>
          <button type="button" className={`${btnAccept} col-span-2 h-10 text-sm`} onClick={() => decide(ads)}>
            Enregistrer mes choix
          </button>
        </div>
      </div>
    </div>
  )
}
