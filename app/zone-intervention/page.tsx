"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin } from "lucide-react"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import SectionEyebrow from "@/components/section-eyebrow"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import TestimonialsSection from "@/components/sections/testimonials-section"
import FaqSection from "@/components/sections/faq-section"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { VALID_CITIES } from "@/lib/city-config"
import { cityPath } from "@/lib/site"
import { INTERVENTIONS } from "@/lib/testimonials/exemples-interventions"

// Questions fréquentes sur la zone d'intervention (affichées et transmises à Google)
const ZONE_FAQ = [
  {
    question: "Intervenez-vous dans ma commune ?",
    answer: "Nous intervenons dans tout le Maine-et-Loire : Angers et son agglomération, le Choletais, le Saumurois, les Mauges, le Segréen et le Baugeois. Si votre commune n'apparaît pas dans la liste, contactez-nous : nous vous confirmons la disponibilité d'un plombier et le délai d'intervention.",
  },
  {
    question: "Quel est le délai d'intervention ?",
    answer: "En cas d'urgence, nous intervenons le jour même dans la plupart des communes du Maine-et-Loire, 24h/24 et 7j/7. Le délai exact dépend de votre commune : nous vous le précisons dès votre appel.",
  },
  {
    question: "Y a-t-il des frais de déplacement ?",
    answer: "Le déplacement et le diagnostic sont proposés dès 69 €, montant annoncé avant l'intervention. Le devis détaille ensuite les pièces et la main-d'œuvre : le prix validé est celui que vous payez, sans supplément caché.",
  },
  {
    question: "Intervenez-vous en urgence le week-end ?",
    answer: "Oui. Notre service de dépannage fonctionne 24h/24 et 7j/7, y compris le week-end et les jours fériés, pour les fuites d'eau, les canalisations bouchées et les pannes de chauffage.",
  },
  {
    question: "Intervenez-vous chez les professionnels ?",
    answer: "Oui. Nous intervenons chez les particuliers, les commerçants, les restaurants, les syndics de copropriété et les entreprises, dans tout le Maine-et-Loire : sanitaires, colonnes d'évacuation, chauffe-eau et chaufferies.",
  },
  {
    question: "Le service est-il le même dans tout le Maine-et-Loire ?",
    answer: "Oui. Où que vous soyez, vous bénéficiez de la même méthode : diagnostic précis, devis gratuit avant toute intervention, réparation sur toutes les marques, pièces et main-d'œuvre garanties.",
  },
]

export default function ZonesInterventionPage() {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  // Communes du Maine-et-Loire desservies, les plus peuplées en premier
  const communes = Object.entries(VALID_CITIES).sort(([, a], [, b]) => Number(b.population) - Number(a.population))
  const nbCommunes = Object.keys(VALID_CITIES).length

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen bg-white">
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : le même que l'accueil, avec les 4 métiers en cartes */}
      <HomeHero
        ariaLabel="Zone d'intervention : plombier et chauffagiste dans tout le Maine-et-Loire"
        title={<>Un plombier près de chez vous <span className="text-(--brand-accent)">dans tout le Maine-et-Loire</span></>}
        image="/images/plomberie/plombier-reparation-tuyauterie.webp"
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* COMMUNES DESSERVIES */}
      <section className="bg-white py-12 md:py-16" id="communes">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-10 max-w-3xl text-center md:mb-12">
            <SectionEyebrow>Nos communes</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Les communes que nous desservons</h2>
            <p className="text-lg text-balance text-gray-600">
              {nbCommunes} communes du Maine-et-Loire, et toutes celles qui les entourent : choisissez la vôtre pour découvrir nos prestations près de chez vous.
            </p>
          </div>

          {/* Communes en tuiles de même taille : repère, nom et code postal */}
          <ul className="apparition mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {communes.map(([slug, ville]) => (
              <li key={slug}>
                <Link
                  prefetch={false}
                  href={cityPath("maine-et-loire", slug)}
                  className="group flex h-full items-center gap-3 rounded-2xl border-2 border-gray-200 bg-white p-2.5 pr-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-primary) hover:bg-(--brand-primary) hover:shadow-lg"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-(--brand-primary) text-(--brand-accent) transition-colors duration-300 group-hover:bg-(--brand-accent) group-hover:text-(--brand-on-accent)">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-tight text-(--brand-primary) transition-colors duration-300 group-hover:text-white">{ville.name}</span>
                    <span className="block text-xs text-gray-500 transition-colors duration-300 group-hover:text-gray-300">{ville.postalCode}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PresenceLocaleSection
        title="Intervention dans tout le Maine-et-Loire"
        text="D'Angers à Cholet, de Saumur à Segré, des Mauges au Baugeois, nos plombiers et chauffagistes sont répartis dans tout le département : où que vous soyez, un professionnel proche de chez vous intervient rapidement pour vos fuites, canalisations bouchées, chauffe-eau et chaudières."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      <HowItWorksSection className="bg-gray-50" variant="home" phone={phoneConfig} />

      <WhyChooseUsSection variant="home" padding="py-12 md:py-20" />

      <TestimonialsSection testimonials={INTERVENTIONS} examples className="bg-gray-50" padding="py-12 md:py-16" variant="home" />

      <FaqSection
        title="Vos questions sur notre zone d'intervention"
        items={ZONE_FAQ}
        ctaTitle="Votre commune n'est pas dans la liste ?"
        ctaText="Contactez-nous : nos plombiers interviennent dans tout le Maine-et-Loire, 24h/24 et 7j/7, avec un devis gratuit avant toute intervention."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
        schema
      />

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}
