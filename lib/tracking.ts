// Événements envoyés à Google Tag Manager (dataLayer).
// Les balises GTM s'appuient sur ces événements personnalisés :
//   generate_lead     → envoi réussi d'un formulaire de devis (conversion principale)
//   phone_call_click  → clic sur un numéro de téléphone
//   whatsapp_click    → clic sur un lien WhatsApp

import { hasAdsConsent } from "@/lib/consent"

export type TrackedEvent = "generate_lead" | "phone_call_click" | "whatsapp_click"

function push(data: Record<string, unknown>) {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(data)
}

export function pushEvent(event: TrackedEvent, params: Record<string, unknown> = {}) {
  push({ event, page_path: window.location.pathname, ...params })
}

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

function newLeadId(): string {
  try {
    return crypto.randomUUID()
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  }
}

// Identifiants déjà envoyés (protection contre un double appel)
const sentLeads = new Set<string>()

/**
 * À appeler UNIQUEMENT après une réponse serveur positive (response.ok).
 * `email` doit provenir du champ e-mail du formulaire soumis par le visiteur.
 * Il n'est transmis (en clair dans le dataLayer, haché en SHA-256 par Google)
 * que si le visiteur a accepté les cookies publicitaires.
 */
export function trackLead({ formId, email, leadId = newLeadId() }: { formId: string; email?: unknown; leadId?: string }) {
  if (sentLeads.has(leadId)) return
  sentLeads.add(leadId)

  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : ""
  const withUserData = EMAIL_RE.test(cleanEmail) && hasAdsConsent()

  // Le modèle de données GTM conserve les valeurs : une fois les balises de cet
  // événement exécutées, on les efface pour qu'aucun événement suivant
  // (clic téléphone, WhatsApp…) ne transporte l'e-mail.
  let cleared = false
  const clear = () => {
    if (cleared) return
    cleared = true
    push({ user_data: undefined, lead_id: undefined, form_id: undefined })
  }

  pushEvent("generate_lead", {
    form_id: formId,
    lead_id: leadId,
    ...(withUserData ? { user_data: { email: cleanEmail } } : {}),
    eventCallback: clear, // appelé par GTM après le déclenchement des balises
    eventTimeout: 3000,
  })
  // Filet de sécurité si GTM n'appelle pas eventCallback (bloqueur de publicité…)
  setTimeout(clear, 5000)
}
