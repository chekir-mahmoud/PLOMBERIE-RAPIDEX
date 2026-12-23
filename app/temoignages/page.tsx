"use client"
import { useState } from "react"
import { Quote, Star } from "lucide-react"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import SectionEyebrow from "@/components/section-eyebrow"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import FaqSection from "@/components/sections/faq-section"
import { HOME_FAQ } from "@/app/home-client"
import { INTERVENTIONS } from "@/lib/testimonials/exemples-interventions"

export default function TemoignagesPage() {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  // Avis clients (les avis provisoires n'apparaissent pas sur le site en ligne)
  const avis = INTERVENTIONS

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen bg-white">
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : le même que l'accueil, avec les 4 métiers en cartes */}
      <HomeHero
        ariaLabel="Avis clients de Plomberie Rapidex à Angers"
        title={<>Des clients satisfaits <span className="text-(--brand-accent)">de nos interventions</span></>}
        image="/images/plomberie/plombier-intervention.webp"
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* AVIS CLIENTS */}
      <section className="bg-white py-12 md:py-16" id="clients">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-10 max-w-3xl text-center md:mb-12">
            <SectionEyebrow>Avis clients</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Ce que disent nos clients</h2>
            <p className="text-lg text-balance text-gray-600">
              Particuliers, propriétaires et professionnels du Maine-et-Loire nous font confiance pour leur plomberie et leur chauffage.
            </p>
          </div>

          {avis.length > 0 ? (
            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {avis.map((a) => (
                <article
                  key={`${a.name}-${a.date}`}
                  className="apparition flex flex-col rounded-3xl border-2 border-gray-200 bg-white p-7 transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex gap-0.5" aria-label={`${a.rating} étoiles sur 5`}>
                      {[...Array(a.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-(--brand-accent) text-(--brand-accent)" aria-hidden="true" />
                      ))}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent)">
                      <Quote className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  {a.service && (
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-gray-400">{a.service}</p>
                  )}
                  <p lang="fr" className="mt-2 flex-1 text-justify leading-relaxed text-gray-700 hyphens-auto">{a.text}</p>

                  <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-accent) text-lg font-bold text-(--brand-on-accent)">
                      {a.name.charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-(--brand-primary)">{a.name}</p>
                      <p className="text-xs text-gray-500">{a.location}</p>
                    </div>
                    <span className="flex-shrink-0 text-xs text-gray-400">{a.date}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            // Pas encore de vrais avis publiés : message d'attente, sans note ni avis inventés
            <div className="apparition mx-auto flex max-w-3xl flex-col items-center rounded-3xl bg-(--brand-primary) p-8 text-center text-white md:p-12">
              <span className="flex gap-1" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-7 w-7 fill-(--brand-accent) text-(--brand-accent)" />
                ))}
              </span>
              <h3 className="mt-5 text-2xl font-bold">Les avis de nos clients arrivent bientôt</h3>
              <p lang="fr" className="mt-3 text-justify leading-relaxed text-slate-300 hyphens-auto">
                Nous publierons ici les avis de nos clients d'Angers et du Maine-et-Loire après leurs interventions. Vous avez fait appel à nous ? Votre retour nous aide à améliorer notre service et guide les prochains clients.
              </p>
            </div>
          )}
        </div>
      </section>

      <WhyChooseUsSection variant="home" padding="py-12 md:py-20" />

      <HowItWorksSection className="bg-gray-50" variant="home" phone={phoneConfig} />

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
        ctaTitle="Rejoignez nos clients satisfaits"
        ctaText="Décrivez votre panne ou votre projet : nous vous rappelons rapidement avec un devis gratuit et sans engagement, à Angers et dans tout le Maine-et-Loire."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}
