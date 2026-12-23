"use client"

import { useState } from "react"
import Image from "next/image"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import SectionEyebrow from "@/components/section-eyebrow"
import BrandsSection from "@/components/sections/brands-section"
import PannesSection from "@/components/sections/pannes-section"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import AboutSection from "@/components/sections/about-section"
import EngagementSection from "@/components/sections/engagement-section"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import { TarifsPrestation } from "@/components/sections/tarifs-section"
import { chauffeEauInsecable } from "@/components/chauffe-eau-insecable"
import TestimonialsSection from "@/components/sections/testimonials-section"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import FaqSection from "@/components/sections/faq-section"
import ServiceLinksSection from "@/components/sections/service-links-section"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { BRAND_NAME, servicePath } from "@/lib/site"
import { INTERVENTIONS, type AvisClient } from "@/lib/testimonials/exemples-interventions"
import { SERVICES_SECTION_TITLE, type ResolvedSousServiceConfig } from "@/lib/sous-services/plomberie"

// Carte horizontale numérotée (même style que « Nos prestations » sur l'accueil)
const CARTE = "group flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-2 pr-4 transition-all duration-300 md:gap-5 md:pr-5"

export default function ServiceClient({
  ss,
  phoneConfig = DEFAULT_PHONE,
  place = "à Angers et en Maine-et-Loire",
  testimonials = INTERVENTIONS,
}: {
  ss: ResolvedSousServiceConfig
  phoneConfig?: { tel: string; display: string }
  place?: string
  // Page département : avis rattachés aux villes du département
  testimonials?: AvisClient[]
}) {
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)
  const [h1Main] = ss.h1.split(" – ")

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen bg-white">
      {/* FAQ transmise à Google en tête de page (la section FAQ en bas ne la répète pas) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: ss.faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />

      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : le même que l'accueil, titre propre à la prestation */}
      <HomeHero
        ariaLabel={`${h1Main} ${place}`}
        // Point final, comme le titre des pages ville
        title={<>{chauffeEauInsecable(h1Main)} <span className="text-(--brand-accent)">{place}</span>.</>}
        image={ss.heroImage}
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
        titleSize="lg:text-[3.25rem]"
      />

      {/* NOS SERVICES : cartes horizontales numérotées, comme sur l'accueil */}
      <section className="bg-white py-12 md:py-16" id="services">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-10 max-w-6xl text-center md:mb-12">
            <SectionEyebrow>Nos services</SectionEyebrow>
            <h2 className="text-3xl font-bold text-(--brand-primary) md:text-4xl">{SERVICES_SECTION_TITLE[ss.slug] ?? `${ss.label} : nos interventions`}</h2>
          </div>

          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-5">
            {ss.serviceCards.map((card, i) => (
              <article key={card.title} className={`apparition ${CARTE}`}>
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl md:h-28 md:w-28">
                  <Image src={card.image || "/placeholder.svg"} alt={card.title} fill sizes="112px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold tracking-[0.16em] text-gray-400">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-0.5 text-base font-bold leading-tight text-(--brand-primary) md:text-lg">{card.title}</h3>
                  <p className="mt-1 line-clamp-3 text-sm leading-snug text-gray-600">{card.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {ss.slug === "depannage-plomberie" && <PannesSection className="bg-white" padding="pt-0 pb-10 md:pb-14" />}
      {ss.slug === "depannage-chauffage" && <PannesSection variante="chauffage" className="bg-white" padding="pt-0 pb-10 md:pb-14" />}
      {ss.slug === "recherche-fuite-eau" && <PannesSection variante="fuite" className="bg-white" padding="pt-0 pb-10 md:pb-14" />}
      {ss.slug === "debouchage-canalisation" && <PannesSection variante="debouchage" className="bg-white" padding="pt-0 pb-10 md:pb-14" />}
      {!["recherche-fuite-eau", "debouchage-canalisation", "installation-sanitaire"].includes(ss.slug) && <BrandsSection className="bg-white" padding="pt-0 pb-10 md:pb-14" />}

      <HowItWorksSection className="bg-gray-50" variant="home" phone={phoneConfig} etapes={ss.etapes} />

      {/* Même ordre que les pages ville : avantages et avis juste après « Comment ça marche » */}
      <WhyChooseUsSection variant="home" padding="py-12 md:py-20" />

      <TestimonialsSection testimonials={testimonials} examples className="bg-white" padding="py-12 md:py-16" variant="home" />

      {/* TARIFS : même design que l'accueil */}
      <TarifsPrestation slug={ss.slug} title={ss.tarifTitle} subtitle={ss.tarifSubtitle} />

      {/* NOTRE SAVOIR-FAIRE : panneau sombre partagé avec l'accueil */}
      <AboutSection
        title={ss.aboutTitle}
        image={ss.aboutImage}
        imageAlt={`${ss.label} par ${BRAND_NAME}`}
        zoneProche={place}
      >
        <p>{ss.aboutParagraph}</p>
      </AboutSection>

      <EngagementSection image={ss.engagementImage} imageAlt={`Plombier en intervention : ${ss.label.toLowerCase()}`} />

      <PresenceLocaleSection
        title="Intervention dans tout le Maine-et-Loire"
        text="D'Angers à Cholet, de Saumur à Segré, des Mauges au Baugeois, nos plombiers et chauffagistes sont répartis dans tout le département : où que vous soyez, un professionnel proche de chez vous intervient rapidement pour vos fuites, canalisations bouchées, chauffe-eau et chaudières."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* FAQ (déjà transmise à Google en tête de page) */}
      <FaqSection
        title={ss.faqSectionTitle}
        items={ss.faqItems.map((f) => ({ question: f.q, answer: f.a }))}
        ctaTitle={ss.ctaTitle}
        ctaText={ss.ctaText}
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* En bas de page : liens vers les autres services principaux (pages générales) */}
      <ServiceLinksSection currentSlug={ss.slug} hrefFor={servicePath} />

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}
