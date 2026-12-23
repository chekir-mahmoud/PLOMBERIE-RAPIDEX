// Section « À propos de nous » (accueil et pages ville) : en-tête centré puis grand panneau sombre
// (photo à gauche, texte et arguments à droite)
import type { ReactNode } from "react"
import Image from "next/image"
import { CheckCircle2, MapPin, Users } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

export default function AboutSection({
  title,
  image,
  imageAlt,
  children,
  zoneProche,
  panelClassName = "",
}: {
  title: string
  image: string
  imageAlt: string
  // Paragraphes du texte de présentation
  children: ReactNode
  // Fin de la phrase « Nous intervenons rapidement … » (ex. « à Angers et dans les communes voisines »)
  zoneProche: string
  // Classe ajoutée au panneau sombre (ex. hauteur commune avec un autre panneau)
  panelClassName?: string
}) {
  return (
    <section id="about" className="bg-white py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        {/* Zone plus large : le titre tient sur une ligne sur ordinateur */}
        <div className="apparition mx-auto mb-10 max-w-6xl text-center md:mb-12">
          <SectionEyebrow>À propos de nous</SectionEyebrow>
          <h2 className="text-3xl font-bold leading-tight text-(--brand-primary) md:text-4xl">{title}</h2>
        </div>

        <div className={`apparition relative mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-(--brand-primary) text-white lg:grid-cols-2 ${panelClassName}`}>
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-(--brand-accent) opacity-10 blur-3xl" aria-hidden="true" />

          <div className="relative min-h-[260px] md:min-h-[340px]">
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            {/* Voile noir : la photo s'accorde au panneau sombre */}
            <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
          </div>

          <div className="relative p-7 md:p-12">
            {/* Texte justifié sur mobile (aligné à gauche sur les écrans plus larges) */}
            <div lang="fr" className="space-y-4 text-justify leading-relaxed text-slate-300 hyphens-auto md:text-left md:text-lg">
              {children}
            </div>

            {/* Arguments */}
            <ul className="mt-8 space-y-5 border-t border-white/10 pt-8">
              {[
                { Icon: MapPin, title: "Plombiers proches de vous", text: `Nous intervenons rapidement ${zoneProche}, 24h/24 et 7j/7.` },
                { Icon: Users, title: "Un interlocuteur unique", text: "Une seule personne vous suit, de la demande de devis jusqu'aux tests de fonctionnement." },
                { Icon: CheckCircle2, title: "Paiement après intervention", text: "Vous ne payez qu'une fois l'intervention terminée et le bon fonctionnement vérifié avec vous." },
              ].map(({ Icon, title: t, text }) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/15 text-(--brand-accent)">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold">{t}</h3>
                    <p className="text-sm leading-relaxed text-slate-400">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
