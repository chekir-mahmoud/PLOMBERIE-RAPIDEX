"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"

// Le texte de la demande arrive après le # (base64url) : il ne quitte jamais le navigateur
function lireTexte() {
  try {
    const code = window.location.hash.slice(1).replace(/-/g, "+").replace(/_/g, "/")
    const octets = Uint8Array.from(atob(code), (c) => c.charCodeAt(0))
    return new TextDecoder().decode(octets)
  } catch {
    return ""
  }
}

// Ouverte depuis l'email : copie la demande dès l'ouverture puis tente de fermer l'onglet.
// Si le navigateur refuse la copie automatique (iPhone notamment), un seul bouton « Copier » s'affiche.
export default function CopierClient() {
  const [texte, setTexte] = useState("")
  const [etat, setEtat] = useState<"attente" | "copie" | "bouton">("attente")

  const copier = async (valeur: string) => {
    try {
      await navigator.clipboard.writeText(valeur)
      setEtat("copie")
      setTimeout(() => window.close(), 600)
    } catch {
      setEtat("bouton")
    }
  }

  useEffect(() => {
    const t = lireTexte()
    setTexte(t)
    if (t) copier(t)
    else setEtat("bouton")
  }, [])

  return (
    <main className="theme-rose flex min-h-screen items-center justify-center bg-white px-4">
      {etat === "copie" ? (
        <p className="flex items-center gap-2 text-lg font-bold text-(--brand-primary)">
          <Check className="size-6 text-green-600" aria-hidden="true" />
          Copié
        </p>
      ) : etat === "bouton" && texte ? (
        <button
          type="button"
          onClick={() => copier(texte)}
          className="inline-flex h-16 w-full max-w-md items-center justify-center gap-2 rounded-full border-2 border-(--brand-accent) bg-(--brand-accent) px-6 text-lg font-bold text-(--brand-on-accent)"
        >
          <Copy className="size-5" aria-hidden="true" />
          Copier la demande
        </button>
      ) : null}
    </main>
  )
}
