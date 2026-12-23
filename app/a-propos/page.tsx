"use client"

import { useState } from "react"
import Image from "next/image"
import { BadgeCheck, CalendarDays, Clock, Eye, MapPin, Wrench } from "lucide-react"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import SectionEyebrow from "@/components/section-eyebrow"
import AboutSection from "@/components/sections/about-section"
import EngagementSection from "@/components/sections/engagement-section"
import BrandsSection from "@/components/sections/brands-section"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import TestimonialsSection from "@/components/sections/testimonials-section"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import FaqSection from "@/components/sections/faq-section"
import { HOME_FAQ } from "@/app/home-client"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { INTERVENTIONS } from "@/lib/testimonials/exemples-interventions"

// Ce qui guide chacune de nos interventions
const VALEURS = [
  { Icon: Clock, title: "Réactivité", text: "Dépannage d'urgence 24h/24 et 7j/7, y compris le week-end et les jours fériés." },
  { Icon: Wrench, title: "Expertise", text: "Des plombiers et chauffagistes formés sur toutes les marques de chaudières et d'équipements." },
  { Icon: Eye, title: "Transparence", text: "Un devis clair et gratuit, remis avant l'intervention, sans frais cachés." },
  { Icon: BadgeCheck, title: "Durabilité", text: "Réparer plutôt que remplacer, avec des pièces de qualité garanties." },
]

// Chiffres clés de l'entreprise (section Notre histoire), présentés comme les arguments de « À propos de nous »
const CHIFFRES = [
  { Icon: CalendarDays, title: "Plomberie et chauffage", text: "Un seul interlocuteur pour l'eau, le chauffage et l'eau chaude." },
  { Icon: MapPin, title: "Tout le Maine-et-Loire", text: "D'Angers à Cholet, de Saumur à Segré, des Mauges au Baugeois." },
  { Icon: Clock, title: "24h/24 et 7j/7", text: "Un dépannage d'urgence disponible le week-end et les jours fériés." },
]

export default function AProposPage() {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen bg-white">
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : le même que l'accueil, avec les 4 métiers en cartes */}
      <HomeHero
        ariaLabel="À propos de Plomberie Rapidex"
        title={<>À propos de <span className="text-(--brand-accent)">votre plombier chauffagiste à Angers</span></>}
        image="/images/plomberie/chauffagiste-intervention-chauffage.webp"
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* NOTRE MÉTIER : panneau sombre partagé avec l'accueil */}
      <AboutSection
        title="La plomberie et le chauffage, c'est notre métier !"
        image="/images/plomberie/plombier-intervention.webp"
        imageAlt="Plombier réparant une évacuation sous un évier à Angers"
        zoneProche="à Angers et dans tout le Maine-et-Loire, de Cholet à Saumur"
        panelClassName="panneau-egal"
      >
        <p>
          Plomberie Rapidex accompagne les particuliers, les propriétaires, les syndics de copropriété et les professionnels
          pour tous leurs besoins en plomberie et en chauffage, à Angers et dans tout le Maine-et-Loire.
        </p>
        <p>
          Fuite d&apos;eau, canalisation bouchée, chauffe-eau ou chaudière en panne : chaque intervention commence par un diagnostic
          précis. Nos plombiers remplacent uniquement les pièces nécessaires, entretiennent vos équipements et installent
          chauffe-eau, chaudières, pompes à chaleur et sanitaires neufs.
        </p>
        <p>
          Saunier Duval, Frisquet, De Dietrich, Atlantic, Grohe ou Geberit : nous intervenons sur toutes les marques, avec des pièces de qualité
          et une garantie sur les pièces et la main-d&apos;œuvre.
        </p>
      </AboutSection>

      {/* NOTRE HISTOIRE : même panneau sombre que « À propos de nous », photo à droite, chiffres clés en bas */}
      <section className="bg-white py-12 md:py-16" id="histoire">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-10 max-w-6xl text-center md:mb-12">
            <SectionEyebrow>Notre histoire</SectionEyebrow>
            <h2 className="text-3xl font-bold leading-tight text-(--brand-primary) md:text-4xl">Un dépannage simple, rapide et fiable</h2>
          </div>

          <div className="panneau-egal apparition relative mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-(--brand-primary) text-white lg:grid-cols-2">
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-(--brand-accent) opacity-10 blur-3xl" aria-hidden="true" />

            <div className="relative min-h-[260px] md:min-h-[340px] lg:order-2">
              <Image
                src="/images/plomberie/collecteur-plomberie-multicouche.webp"
                alt="Plombier raccordant un collecteur de plomberie"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              {/* Voile noir : la photo s'accorde au panneau sombre */}
              <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
            </div>

            <div className="relative p-7 md:p-12">
              <div lang="fr" className="space-y-4 text-justify leading-relaxed text-slate-300 hyphens-auto md:text-left md:text-lg">
                <p>
                  Une fuite d&apos;eau, c&apos;est un plafond qui s&apos;abîme, un voisin inondé, une facture qui grimpe&nbsp;; une chaudière en
                  panne, c&apos;est une maison froide en plein hiver. Plomberie Rapidex est né de cette conviction&nbsp;: chacun
                  mérite un plombier réactif, compétent et transparent sur ses prix.
                </p>
                <p>
                  Nos plombiers et chauffagistes interviennent à Angers et dans tout le Maine-et-Loire avec la même méthode&nbsp;: un diagnostic clair, un devis
                  gratuit remis avant toute intervention, une réparation durable et des conseils pour bien entretenir votre installation.
                </p>
                <p>
                  Fuite, débouchage, chauffe-eau, sanitaires, chaudière ou pompe à chaleur&nbsp;: un seul numéro pour toute votre
                  plomberie et votre chauffage.
                </p>
              </div>

              {/* Chiffres clés, même présentation que les arguments de « À propos de nous » */}
              <ul className="mt-8 space-y-5 border-t border-white/10 pt-8">
                {CHIFFRES.map(({ Icon, title, text }) => (
                  <li key={title} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/15 text-(--brand-accent)">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-bold">{title}</h3>
                      <p className="text-sm leading-relaxed text-slate-400">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NOS VALEURS */}
      <section className="bg-gray-50 py-12 md:py-16" id="valeurs">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-10 max-w-5xl text-center md:mb-12">
            <SectionEyebrow>Nos valeurs</SectionEyebrow>
            <h2 className="text-3xl font-bold leading-tight text-(--brand-primary) md:text-4xl">Ce qui guide chacune de nos interventions</h2>
          </div>

          <ul className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {VALEURS.map(({ Icon, title, text }) => (
              <li
                key={title}
                className="apparition flex flex-col items-center rounded-3xl border-2 border-gray-200 bg-white p-7 text-center transition-shadow duration-300 hover:shadow-xl"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent)">
                  <Icon className="icone-vivante h-8 w-8" aria-hidden="true" />
                </span>
                <span className="mt-5 block h-1 w-10 rounded-full bg-(--brand-accent)" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-(--brand-primary)">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EngagementSection imageAlt="Plombier réparant le siphon d'un lavabo à Angers" />

      <BrandsSection className="bg-white" padding="py-12 md:py-16" />

      <WhyChooseUsSection variant="home" padding="py-12 md:py-20" />

      <HowItWorksSection className="bg-gray-50" variant="home" phone={phoneConfig} />

      <TestimonialsSection testimonials={INTERVENTIONS} examples className="bg-white" padding="py-12 md:py-16" variant="home" />

      <PresenceLocaleSection
        title="Intervention dans tout le Maine-et-Loire"
        text="D'Angers à Cholet, de Saumur à Segré, des Mauges au Baugeois, nos plombiers et chauffagistes sont répartis dans tout le département : où que vous soyez, un professionnel proche de chez vous intervient rapidement pour vos fuites, canalisations bouchées, chauffe-eau et chaudières."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* Mêmes questions que l'accueil (déjà transmises à Google par l'accueil) */}
      <FaqSection
        title="Vos questions sur nos interventions"
        items={HOME_FAQ}
        ctaTitle="Une fuite, une panne de chauffage ?"
        ctaText="Décrivez-nous votre besoin : nous vous rappelons rapidement et vous remettons un devis gratuit, à Angers et dans tout le Maine-et-Loire, 24h/24 et 7j/7."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}
