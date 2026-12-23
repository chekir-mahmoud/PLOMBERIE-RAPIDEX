"use client"

import { ChevronDown, ChevronUp, Euro, FileText, Mail, Phone } from "lucide-react"
import { CONTACT_EMAIL } from "@/lib/site"

interface FloatingButtonsProps {
  phoneConfig: { tel: string }
  onQuoteClick: () => void
}

const EMAIL = CONTACT_EMAIL

// Logo WhatsApp (pas d'équivalent dans lucide-react)
function IconeWhatsApp({ className }: { className: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

// Ordinateur : petite télécommande flottante à droite.
// ▲ remonte en haut de page, ▼ descend en bas.
const toucheClass =
  "flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-150 hover:bg-white/20 active:translate-y-0.5 active:bg-(--brand-accent) active:text-(--brand-on-accent)"

function defiler(sens: "haut" | "bas") {
  window.scrollTo({ top: sens === "haut" ? 0 : document.documentElement.scrollHeight, behavior: "smooth" })
}

// Mobile : barre d'actions en bas d'écran, bouton d'appel central surélevé
const actionClass = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold text-white/70 transition-colors active:text-(--brand-accent)"

export default function FloatingButtons({ phoneConfig, onQuoteClick }: FloatingButtonsProps) {
  const whatsapp = `https://wa.me/${phoneConfig.tel.replace(/[^0-9]/g, "")}`

  return (
    <>
      <div
        role="group"
        aria-label="Télécommande : haut et bas de page"
        className="fixed right-6 bottom-6 z-[100] hidden flex-col items-center gap-2 rounded-[1.75rem] bg-(--brand-primary) px-2 pt-3 pb-4 shadow-2xl ring-1 ring-white/15 md:flex"
      >
        {/* Voyant, comme sur une vraie télécommande */}
        <span className="mb-1 h-1.5 w-1.5 rounded-full bg-(--brand-accent) shadow-[0_0_6px_var(--brand-accent)]" aria-hidden="true" />
        <button type="button" onClick={() => defiler("haut")} className={toucheClass} aria-label="Remonter en haut de la page" title="Haut de page">
          <ChevronUp className="h-6 w-6" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => defiler("bas")} className={toucheClass} aria-label="Descendre en bas de la page" title="Bas de page">
          <ChevronDown className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile : espace en bas de page, pour que la barre ne masque jamais le pied de page */}
      <div className="h-24 md:hidden" aria-hidden="true" />

      <nav
        aria-label="Nous contacter"
        className="fixed inset-x-3 bottom-3 z-[100] md:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="relative flex items-stretch rounded-3xl bg-(--brand-primary) px-1 shadow-2xl ring-1 ring-white/10">
          <button type="button" onClick={onQuoteClick} className={actionClass}>
            <FileText className="h-5 w-5" aria-hidden="true" />
            Devis
          </button>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={actionClass}>
            <IconeWhatsApp className="h-5 w-5" />
            WhatsApp
          </a>

          {/* Bouton central surélevé : appel (icône seule, le libellé reste lu par les lecteurs d'écran) */}
          <a href={`tel:${phoneConfig.tel}`} aria-label="Appeler" className="flex flex-1 flex-col items-center justify-end">
            <span className="absolute -top-7 flex h-16 w-16 items-center justify-center rounded-full bg-(--brand-accent) text-(--brand-on-accent) shadow-lg ring-4 ring-white">
              <span className="absolute inset-0 animate-ping rounded-full bg-(--brand-accent) opacity-30 [animation-duration:2.5s] motion-reduce:animate-none" aria-hidden="true" />
              <Phone className="relative h-7 w-7" aria-hidden="true" />
            </span>
          </a>

          <a href={`mailto:${EMAIL}`} className={actionClass}>
            <Mail className="h-5 w-5" aria-hidden="true" />
            E-mail
          </a>
          <a href="/tarifs" className={actionClass}>
            <Euro className="h-5 w-5" aria-hidden="true" />
            Tarifs
          </a>
        </div>
      </nav>
    </>
  )
}
