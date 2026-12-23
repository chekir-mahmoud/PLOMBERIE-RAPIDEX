"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Clock, FileText, Mail, MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Footer from "@/components/Footer"
import ContactFormInline from "@/components/contact-form-inline"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import SectionEyebrow from "@/components/section-eyebrow"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import TestimonialsSection from "@/components/sections/testimonials-section"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import FaqSection from "@/components/sections/faq-section"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { LOGO_HEIGHT, LOGO_WIDTH } from "@/lib/site"
import { INTERVENTIONS } from "@/lib/testimonials/exemples-interventions"

const EMAIL = "contact@plomberie-rapidex.fr"

// Questions fréquentes avant de nous contacter (affichées et transmises à Google)
const CONTACT_FAQ = [
  {
    question: "En combien de temps êtes-vous rappelé après votre demande ?",
    answer: "Nous vous rappelons en moins de 30 minutes, 24h/24 et 7j/7. Pour une urgence (fuite d'eau, dégât des eaux, WC bouché, panne de chauffage), appelez-nous directement : notre service de dépannage fonctionne 24h/24.",
  },
  {
    question: "Puis-je obtenir un devis sans visite ?",
    answer: "Oui, pour de nombreuses interventions. Envoyez-nous par WhatsApp ou par e-mail une photo de la fuite, de l'équipement ou de la plaque signalétique de votre chaudière ou chauffe-eau : c'est souvent suffisant pour vous donner un prix. Pour une installation, une visite sur place est nécessaire.",
  },
  {
    question: "Le devis est-il vraiment gratuit ?",
    answer: "Oui, le devis est 100 % gratuit et sans engagement, qu'il soit établi sur photos ou après le diagnostic sur place. Il vous est toujours remis avant toute intervention.",
  },
  {
    question: "Quelles informations préparer avant de nous contacter ?",
    answer: "L'adresse d'intervention, le problème constaté (fuite, bouchon, plus d'eau chaude, chaudière en panne), l'équipement concerné et sa marque si vous la connaissez, et si possible quelques photos. Pour une installation, décrivez votre projet.",
  },
  {
    question: "Intervenez-vous en urgence ?",
    answer: "Oui. Fuite d'eau, dégât des eaux, WC bouché ou chaudière en panne : appelez-nous directement, un plombier intervient 24h/24 et 7j/7, y compris le week-end et les jours fériés.",
  },
  {
    question: "Où intervenez-vous ?",
    answer: "À Angers et dans tout le Maine-et-Loire : Angers Loire Métropole, le Choletais, le Saumurois, les Mauges, le Segréen et le Baugeois, des grandes villes aux petites communes rurales.",
  },
]

export default function ContactPage() {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  // Moyens de contact, affichés en cartes dans le hero
  const moyens = [
    { Icon: Phone, titre: "Téléphone", valeur: phoneConfig.display, detail: "24h/24 et 7j/7", href: `tel:${phoneConfig.tel}` },
    { Icon: MessageCircle, titre: "WhatsApp", valeur: "Envoyez vos photos", detail: "Devis rapide sur photos", href: `https://wa.me/${phoneConfig.tel.replace(/[^0-9]/g, "")}`, externe: true },
    { Icon: Mail, titre: "E-mail", valeur: "Écrivez-nous", detail: EMAIL, href: `mailto:${EMAIL}` },
    { Icon: Clock, titre: "Horaires", valeur: "Dépannage 24h/24, 7j/7", detail: "Rappel sous 30 minutes" },
  ]

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen bg-white">
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* HERO : même construction que l'accueil (logo, titre centré, accroche, 2 boutons), moyens de contact en cartes */}
      <section aria-label="Contacter Plomberie Rapidex" className="relative isolate overflow-hidden bg-(--brand-primary) text-white" id="hero">
        <Image
          src="/images/plomberie/plombier-tuyauterie-cuivre.webp"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-primary)_85%,transparent)_0%,color-mix(in_srgb,var(--brand-primary)_50%,transparent)_50%,color-mix(in_srgb,var(--brand-primary)_85%,transparent)_100%)]" />

        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-8 pb-10 text-center md:px-8 md:pt-10 md:pb-14">
          <Link href="/" className="mb-4 inline-flex">
            <Image
              src="/images/logo-plomberie-rapidex-blanc.png"
              alt="Plomberie Rapidex"
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              priority
              sizes="(min-width: 768px) 305px, 230px"
              className="h-[60px] w-auto md:h-20"
              style={{ width: "auto" }}
            />
          </Link>
          <h1 className="max-w-4xl text-3xl font-bold leading-tight text-balance text-white md:text-5xl lg:text-6xl">
            Besoin d&apos;aide ? <span className="text-(--brand-accent)">Contactez-nous dès maintenant.</span>
          </h1>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 md:text-sm">
            Rappel sous 30 min · Devis gratuit · 24h/24 et 7j/7
          </p>

          <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <Button
              size="lg"
              className="h-12 w-full justify-center rounded-full border-2 border-(--brand-accent) bg-(--brand-accent) px-6 text-base font-bold text-(--brand-on-accent) transition-colors duration-300 hover:border-white hover:bg-white hover:text-(--brand-primary) sm:w-64"
              onClick={() => setIsQuoteFormOpen(true)}
            >
              <FileText className="size-5" aria-hidden="true" />
              Demander un devis
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 w-full justify-center rounded-full border-2 border-white/40 bg-transparent px-6 text-base font-bold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-(--brand-primary) sm:w-64"
            >
              <a href={`tel:${phoneConfig.tel}`}>
                <Phone className="size-5" aria-hidden="true" />
                {phoneConfig.display}
              </a>
            </Button>
          </div>

          {/* Les 4 moyens de contact */}
          <ul className="mt-8 grid w-full grid-cols-2 gap-3 md:mt-10 lg:grid-cols-4 lg:gap-5">
            {moyens.map(({ Icon, titre, valeur, detail, href, externe }) => {
              const contenu = (
                <>
                  <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent) md:h-20 md:w-20">
                    <Icon className="h-7 w-7 md:h-9 md:w-9" aria-hidden="true" />
                  </span>
                  <span className="mt-4 block min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-gray-500">{titre}</span>
                    <span className="mt-1 block text-lg font-bold text-(--brand-primary)">{valeur}</span>
                    <span className="mt-1 block text-sm break-all text-gray-600">{detail}</span>
                  </span>
                </>
              )
              // Cartes verticales, à la hauteur des cartes métiers de l'accueil : le hero a la même hauteur
              const classes =
                "flex h-full flex-col items-center justify-center rounded-2xl bg-white/90 px-4 py-6 text-center shadow-lg ring-1 ring-white/40 backdrop-blur-md min-h-[17.5rem] md:min-h-[15rem]"
              return (
                <li key={titre}>
                  {href ? (
                    <a
                      href={href}
                      {...(externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`${classes} transition-all duration-300 hover:-translate-y-1 hover:bg-white`}
                    >
                      {contenu}
                    </a>
                  ) : (
                    <div className={classes}>{contenu}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section className="bg-white py-12 md:py-16" id="coordonnees">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-10 max-w-3xl text-center md:mb-12">
            <SectionEyebrow>Nous contacter</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Parlons de votre projet</h2>
            <p className="text-lg text-balance text-gray-600">
              Plomberie, chauffage, chauffe-eau ou salle de bain : décrivez votre panne ou votre projet, nous vous rappelons en moins de 30 minutes, à Angers et dans tout le Maine-et-Loire.
            </p>
          </div>
          <div className="apparition mx-auto max-w-5xl">
            <ContactFormInline messagePlaceholder="Décrivez votre panne ou votre projet (fuite, débouchage, chauffe-eau, chaudière, marque, photos...)" />
          </div>
        </div>
      </section>

      {/* Après votre demande : les étapes */}
      <HowItWorksSection className="bg-gray-50" variant="home" phone={phoneConfig} />

      <WhyChooseUsSection variant="home" padding="py-12 md:py-20" />

      <TestimonialsSection testimonials={INTERVENTIONS} examples className="bg-gray-50" padding="py-12 md:py-16" variant="home" />

      <PresenceLocaleSection
        title="Intervention dans tout le Maine-et-Loire"
        text="D'Angers à Cholet, de Saumur à Segré, des Mauges au Baugeois, nos plombiers et chauffagistes sont répartis dans tout le département : où que vous soyez, un professionnel proche de chez vous intervient rapidement pour vos fuites, canalisations bouchées, chauffe-eau et chaudières."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      <FaqSection
        title="Vos questions avant de nous contacter"
        items={CONTACT_FAQ}
        ctaTitle="Une fuite, une panne de chauffage ?"
        ctaText="Appelez-nous directement : un plombier intervient 24h/24 et 7j/7, y compris le week-end et les jours fériés, à Angers et dans tout le Maine-et-Loire."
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
