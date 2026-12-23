// Section « Présence locale » (accueil et pages ville) : message simple dans un grand panneau sombre,
// l'essentiel en 4 cases à droite
import { FileText, MapPin, Phone, Users, Zap } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

export default function PresenceLocaleSection({
  title,
  text,
  phone,
  onQuote,
}: {
  title: string
  text: string
  phone: { tel: string; display: string }
  onQuote: () => void
}) {
  return (
    <section id="zones" className="bg-white py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="apparition relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-3xl bg-(--brand-primary) p-7 text-white md:p-12 lg:grid-cols-2 lg:gap-14">
          <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-(--brand-accent) opacity-10 blur-3xl" aria-hidden="true" />

          {/* Tout est centré, sauf le paragraphe qui reste justifié */}
          <div className="relative text-center">
            <SectionEyebrow>Présence locale</SectionEyebrow>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{title}</h2>
            <p lang="fr" className="text-justify text-lg leading-relaxed text-slate-300 hyphens-auto">{text}</p>
            {/* 2 colonnes égales : les deux boutons ont exactement la même largeur */}
            <div className="mx-auto mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onQuote}
                className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-(--brand-accent) bg-(--brand-accent) px-6 font-bold text-(--brand-on-accent) transition-colors duration-300 hover:border-white hover:bg-white"
              >
                <FileText className="h-5 w-5" aria-hidden="true" />
                Demander un devis
              </button>
              <a
                href={`tel:${phone.tel}`}
                className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/30 px-6 font-bold transition-colors duration-300 hover:border-white hover:bg-white hover:text-(--brand-primary)"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {phone.display}
              </a>
            </div>
          </div>

          {/* L'essentiel en 4 points, séparés par des filets fins.
              Titres de 2 mots et sous-titres de 4 mots, de longueurs proches : les 4 cases restent identiques. */}
          <ul className="relative grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
            {[
              { Icon: MapPin, val: "Zone desservie", label: "Tout le département couvert" },
              { Icon: Users, val: "Équipes locales", label: "Plombiers proches de vous" },
              { Icon: Zap, val: "Urgence 24h/24", label: "Nuits, week-ends, jours fériés" },
              { Icon: Phone, val: "Rappel rapide", label: "Moins de 30 minutes" },
            ].map(({ Icon, val, label }) => (
              <li key={label} className="bg-(--brand-primary) p-5 text-center md:p-7">
                <Icon className="mx-auto h-6 w-6 text-(--brand-accent)" aria-hidden="true" />
                <p className="mt-4 text-xl font-bold leading-tight text-(--brand-accent)">{val}</p>
                <p className="mt-2 text-sm text-slate-400">{label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
