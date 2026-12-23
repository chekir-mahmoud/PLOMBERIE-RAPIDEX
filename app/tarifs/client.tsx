"use client"

import { useState } from "react"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import TarifsSection from "@/components/sections/tarifs-section"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import TestimonialsSection from "@/components/sections/testimonials-section"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import FaqSection from "@/components/sections/faq-section"
import { INTERVENTIONS } from "@/lib/testimonials/exemples-interventions"

interface TarifsClientProps {
  phoneConfig: { tel: string; display: string }
}

// Questions sur les prix (affichées et transmises à Google)
const FAQ = [
  {
    question: "Comment est calculé le prix d'un dépannage ?",
    answer: "Le prix dépend de la panne, des pièces à remplacer, et de l'accessibilité de l'installation. Le devis détaille le déplacement, les pièces et la main-d'œuvre : vous connaissez le prix avant l'intervention.",
  },
  {
    question: "Le déplacement est-il payant ?",
    answer: "Le déplacement et le diagnostic sont proposés dès 69 €. Ce montant vous est toujours annoncé avant le déplacement du technicien.",
  },
  {
    question: "Le devis est-il payant ?",
    answer: "Non. Le devis est 100 % gratuit et sans engagement. Il est établi à partir de votre description et de vos photos, ou après le diagnostic sur place.",
  },
  {
    question: "Vaut-il mieux réparer ou remplacer son équipement ?",
    answer: "La réparation est souvent plus économique. Le remplacement d'un chauffe-eau, d'une chaudière ou d'un équipement sanitaire se justifie surtout s'il est très ancien, si les pannes se répètent ou si vous souhaitez réduire votre consommation d'eau ou d'énergie.",
  },
  {
    question: "Le prix est-il plus élevé la nuit ou le week-end ?",
    answer: "Une majoration peut s'appliquer pour une intervention d'urgence la nuit, le week-end ou un jour férié. Elle vous est toujours annoncée au téléphone, avant le déplacement du technicien.",
  },
  {
    question: "Quand dois-je payer ?",
    answer: "Le paiement s'effectue à la fin de l'intervention, une fois que vous avez constaté le bon fonctionnement de votre installation. Une facture détaillée vous est remise.",
  },
]

export default function TarifsClient({ phoneConfig }: TarifsClientProps) {
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen bg-white">
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : le même que l'accueil, avec les 4 métiers en cartes */}
      <HomeHero
        ariaLabel="Tarifs de plombier et chauffagiste à Angers et en Maine-et-Loire"
        title={<>Des tarifs transparents <span className="text-(--brand-accent)">et sans surprise</span></>}
        image="/images/plomberie/robinetterie-mitigeur.webp"
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      <TarifsSection place="en Maine-et-Loire" className="bg-white" padding="py-12 md:py-16" variant="categories" />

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
        title="Vos questions sur nos prix"
        items={FAQ}
        ctaTitle="Besoin d'un prix précis ?"
        ctaText="Décrivez votre panne ou votre projet : nous vous rappelons rapidement et vous remettons un devis gratuit et détaillé, à Angers et dans tout le Maine-et-Loire."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
        schema
      />

      <Footer phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />

      <QuoteForm
        isOpen={isQuoteFormOpen}
        onClose={() => setIsQuoteFormOpen(false)}
        phoneConfig={phoneConfig}
        title="Demandez votre devis gratuit"
        subtitle="Dépannage, réparation, installation et entretien"
      />
    </div>
  )
}
