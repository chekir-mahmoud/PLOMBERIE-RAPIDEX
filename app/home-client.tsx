"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import AboutSection from "@/components/sections/about-section"
import EngagementSection from "@/components/sections/engagement-section"
import SituationsSection from "@/components/sections/situations-section"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import FaqSection from "@/components/sections/faq-section"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import BrandsSection from "@/components/sections/brands-section"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import TarifsSection from "@/components/sections/tarifs-section"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import TestimonialsSection from "@/components/sections/testimonials-section"
import { articles } from "@/app/blog/data"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { servicePath } from "@/lib/site"
import { INTERVENTIONS } from "@/lib/testimonials/exemples-interventions"
import { ChevronRight } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

// Questions fréquentes générales (affichées et transmises à Google)
export const HOME_FAQ = [
  {
    question: "J'ai une fuite d'eau : que faire en attendant le plombier ?",
    answer: "Fermez le robinet d'arrêt général (près du compteur ou sous l'évier), coupez l'électricité si l'eau approche d'une prise ou d'un appareil, épongez et placez un récipient sous la fuite. Prenez quelques photos pour votre assurance, puis appelez-nous : nous intervenons en urgence 24h/24 et 7j/7 à Angers et dans tout le Maine-et-Loire.",
  },
  {
    question: "Combien coûte l'intervention d'un plombier ?",
    answer: "Le prix dépend de la panne et des pièces à remplacer. À titre indicatif : déplacement et diagnostic dès 69 €, réparation de fuite dès 99 €, débouchage de WC ou d'évier dès 89 €, dépannage de chaudière dès 99 €, entretien de chaudière gaz dès 119 €. Le devis est gratuit et vous connaissez le prix avant toute intervention.",
  },
  {
    question: "Intervenez-vous sur toutes les marques de chaudières ?",
    answer: "Oui. Nous intervenons sur toutes les marques de chaudières, chauffe-eau et pompes à chaleur : Saunier Duval, Frisquet, De Dietrich, Viessmann, ELM Leblanc, Chaffoteaux, Vaillant, Atlantic, Thermor et bien d'autres.",
  },
  {
    question: "L'entretien de chaudière est-il obligatoire ?",
    answer: "Oui, l'entretien annuel est obligatoire pour les chaudières gaz, fioul et bois. Nos chauffagistes nettoient, contrôlent et règlent votre chaudière, puis vous remettent l'attestation d'entretien demandée par votre assureur.",
  },
  {
    question: "Intervenez-vous pour les particuliers et les professionnels ?",
    answer: "Oui. Nous intervenons chez les particuliers, les propriétaires bailleurs, dans les copropriétés et pour les commerces, restaurants et locaux professionnels, à Angers et dans tout le Maine-et-Loire, avec un devis gratuit avant toute intervention.",
  },
  {
    question: "Fournissez-vous un rapport pour l'assurance en cas de dégât des eaux ?",
    answer: "Oui. Après une recherche de fuite, nous vous remettons un rapport détaillé avec photos et localisation de la fuite, à transmettre à votre assureur ou à votre syndic.",
  },
]


// Les 6 prestations mises en avant (accueil), chacune reliée à sa page
const PRESTATIONS_ACCUEIL = [
  { slug: "depannage-plomberie", label: "Dépannage de plomberie", sub: "Fuite d'eau, robinetterie, chasse d'eau, tuyauterie", image: "/images/plomberie/urgence-plomberie.webp" },
  { slug: "depannage-chauffage", label: "Dépannage de chauffage", sub: "Chaudière en panne, radiateurs froids, perte de pression", image: "/images/plomberie/depannage-chaudiere-en-panne.webp" },
  { slug: "recherche-fuite-eau", label: "Recherche de fuite d'eau", sub: "Caméra thermique, gaz traceur, rapport pour l'assurance", image: "/images/plomberie/fuite-eau-canalisation.webp" },
  { slug: "debouchage-canalisation", label: "Débouchage de canalisations", sub: "WC, évier, douche, hydrocurage, inspection caméra", image: "/images/plomberie/debouchage-canalisation.webp" },
  { slug: "chauffe-eau", label: "Chauffe-eau et ballon d'eau chaude", sub: "Dépannage, groupe de sécurité, remplacement", image: "/images/plomberie/chauffe-eau-ballon-eau-chaude.webp" },
  { slug: "entretien-chaudiere", label: "Entretien de chaudière et pompe à chaleur", sub: "Entretien annuel, attestation, contrat", image: "/images/plomberie/entretien-chaudiere.webp" },
]

const LATEST_ARTICLES =[...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

export default function HomeClient() {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  return (
    <div className="theme-rose min-h-screen bg-white">
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* HERO (partagé avec les pages ville) */}
      <HomeHero
        ariaLabel="Plombier et chauffagiste à Angers et dans tout le Maine-et-Loire"
        title={<>Plombier à Angers <span className="text-(--brand-accent)">et en Maine-et-Loire</span></>}
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* NOS PRESTATIONS */}
      <section className="bg-white py-12 md:py-16" id="services">
        <div className="container mx-auto px-4 md:px-8">
          {/* En-tête centré, comme le hero */}
          <div className="mx-auto mb-10 max-w-6xl text-center md:mb-12">
            <SectionEyebrow>Nos prestations</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Une solution pour chaque besoin</h2>
            <p className="text-lg text-balance text-gray-600 lg:whitespace-nowrap">Dépannage, réparation, installation et entretien, avec un devis gratuit avant toute intervention.</p>
          </div>

          {/* Cartes horizontales numérotées : photo carrée, texte, flèche */}
          <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-5">
            {PRESTATIONS_ACCUEIL.map((ss, i) => (
              <li key={ss.label}>
                <Link
                  href={servicePath(ss.slug)}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-2 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-primary) hover:shadow-lg md:gap-5 md:pr-5"
                >
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl md:h-28 md:w-28">
                    <Image
                      src={ss.image || "/placeholder.svg"}
                      alt={ss.label}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold tracking-[0.16em] text-gray-400">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-0.5 text-base font-bold leading-tight text-(--brand-primary) md:text-lg">{ss.label}</h3>
                    <p className="mt-1 text-sm leading-snug text-gray-600">{ss.sub}</p>
                  </div>
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-white transition-colors duration-300 group-hover:bg-(--brand-accent) group-hover:text-(--brand-on-accent)">
                    <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BrandsSection className="bg-white" padding="pt-0 pb-10 md:pb-14" />

      <HowItWorksSection className="bg-gray-50" variant="home" phone={phoneConfig} />

      <WhyChooseUsSection variant="home" padding="py-12 md:py-20" />

      <TestimonialsSection testimonials={INTERVENTIONS} examples className="bg-gray-50" padding="py-12 md:py-16" variant="home" />

      <TarifsSection place="en Maine-et-Loire" className="bg-white" padding="py-12 md:py-16" variant="home" />

      <AboutSection
        title="Votre plombier chauffagiste à Angers"
        image="/images/plomberie/plombier-intervention.webp"
        imageAlt="Plombier réparant une évacuation sous un évier à Angers"
        zoneProche="à Angers et dans tout le Maine-et-Loire, de Cholet à Saumur"
      >
        <p>
          À Angers et dans tout le Maine-et-Loire, nos plombiers et chauffagistes dépannent, réparent, installent et entretiennent les installations
          de plomberie et de chauffage des particuliers, des propriétaires, des syndics de copropriété et des professionnels, 24h/24 et 7j/7.
        </p>
        <p>
          Chaque intervention commence par un diagnostic précis : nous remplaçons uniquement les pièces nécessaires,
          sur toutes les marques (Saunier Duval, Frisquet, De Dietrich, Atlantic, Grohe…), avec un devis clair remis avant l&apos;intervention.
        </p>
        <p>
          Nous testons ensuite votre installation, vérifions l&apos;étanchéité et la pression, et vous expliquons l&apos;entretien : pièces et main-d&apos;œuvre sont garanties.
        </p>
      </AboutSection>

      <EngagementSection imageAlt="Plombier réparant le siphon d'un lavabo à Angers" />

      <SituationsSection lieu="à Angers et dans tout le Maine-et-Loire" phone={phoneConfig} />

      <PresenceLocaleSection
        title="Intervention dans tout le Maine-et-Loire"
        text="D'Angers à Cholet, de Saumur à Segré, des Mauges au Baugeois, nos plombiers et chauffagistes sont répartis dans tout le département : où que vous soyez, un professionnel proche de chez vous intervient rapidement pour vos fuites, canalisations bouchées, chauffe-eau et chaudières."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* DERNIERS ARTICLES */}
      <section className="bg-white py-12 md:py-16" id="blog">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-12 max-w-3xl text-center">
            <SectionEyebrow>Blog & conseils</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Nos derniers conseils</h2>
            <p className="text-lg text-balance text-gray-600">Fuites, chaudière, chauffe-eau, économies d'eau : nos plombiers partagent leurs conseils.</p>
          </div>

          {/* Mise en page magazine : l'article le plus récent en grand, les deux suivants à droite */}
          <div className="apparition mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            {LATEST_ARTICLES.slice(0, 1).map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="brand-dark group relative flex min-h-[420px] overflow-hidden rounded-3xl"
              >
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative mt-auto p-7 md:p-9">
                  <span className="rounded-full bg-(--brand-accent) px-3 py-1 text-xs font-bold uppercase tracking-widest text-(--brand-on-accent)">
                    {article.category}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold leading-tight text-white md:text-3xl">{article.title}</h3>
                  <p className="mt-3 line-clamp-2 text-slate-200">{article.excerpt}</p>
                  <p className="mt-4 flex items-center gap-4 text-sm text-slate-300">
                    <span>{new Date(article.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime} de lecture</span>
                  </p>
                </div>
              </Link>
            ))}

            <div className="grid gap-6">
              {LATEST_ARTICLES.slice(1).map((article) => (
                <Link
                  key={article.id}
                  href={`/blog/${article.slug}`}
                  className="group flex items-center gap-5 rounded-3xl border border-gray-200 bg-white p-3 pr-6 transition-colors duration-300 hover:border-(--brand-primary)"
                >
                  <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-2xl md:h-40 md:w-40">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{article.category}</span>
                    <h3 className="mt-1 line-clamp-2 text-lg font-bold leading-snug text-(--brand-primary)">{article.title}</h3>
                    <p className="mt-2 text-sm text-gray-500">
                      {new Date(article.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })} · {article.readTime}
                    </p>
                  </div>
                  <span className="hidden h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-white transition-colors duration-300 group-hover:bg-(--brand-accent) group-hover:text-(--brand-on-accent) sm:flex">
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/blog"
              className="group inline-flex h-12 items-center gap-1 rounded-full border-2 border-(--brand-primary) px-7 font-bold text-(--brand-primary) transition-colors duration-300 hover:bg-(--brand-primary) hover:text-white"
            >
              Tous nos articles
              <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        title="Vos questions sur nos interventions"
        items={HOME_FAQ}
        ctaTitle="Une fuite, une panne de chauffage ?"
        ctaText="Dépannage d'urgence 24h/24 et 7j/7, devis gratuit avant intervention, plombiers qualifiés et réparations garanties, à Angers et dans tout le Maine-et-Loire."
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
