"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import BreadcrumbSchema from "@/components/breadcrumb-schema"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import SectionEyebrow from "@/components/section-eyebrow"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import TarifsSection from "@/components/sections/tarifs-section"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import FaqSection from "@/components/sections/faq-section"
import { HOME_FAQ } from "@/app/home-client"
import { servicePath } from "@/lib/site"

// Les 9 prestations, détaillées pour Angers et le Maine-et-Loire (sans ville)
const SERVICES = [
  {
    slug: "depannage-plomberie",
    title: "Dépannage de plomberie 24h/24 et 7j/7",
    subtitle: "Fuite d'eau, robinetterie, chasse d'eau, tuyauterie",
    image: "/images/plomberie/urgence-plomberie.webp",
    paragraphes: [
      "Fuite sous l'évier, flexible percé, robinet qui goutte, chasse d'eau qui coule en continu ou canalisation qui suinte : nos plombiers interviennent 24h/24 et 7j/7 à Angers et dans tout le Maine-et-Loire. Ils commencent par couper l'eau si nécessaire et par un diagnostic précis, puis vous remettent un devis gratuit avant toute réparation, sans surprise.",
      "Nous remplaçons uniquement les pièces nécessaires : joints, raccords, flexibles, cartouches de mitigeur, mécanismes de chasse, groupes de sécurité ou portions de canalisation en cuivre, PER ou multicouche. Nos véhicules embarquent les pièces les plus courantes, ce qui permet de régler la plupart des pannes dès la première visite.",
    ],
  },
  {
    slug: "depannage-chauffage",
    title: "Dépannage de chaudière et de chauffage, toutes marques",
    subtitle: "Chaudière en panne, radiateurs froids, perte de pression",
    image: "/images/plomberie/depannage-chaudiere-en-panne.webp",
    paragraphes: [
      "Chaudière en sécurité, brûleur qui ne s'allume plus, code erreur, radiateurs tièdes ou pression qui chute : nos chauffagistes interviennent rapidement, 7j/7, sur les chaudières gaz, fioul et électriques de toutes marques, ainsi que sur les pompes à chaleur et les planchers chauffants.",
      "Nous identifions la pièce en cause (électrode, vanne gaz, circulateur, vase d'expansion, carte électronique, sonde) et la remplaçons par une pièce adaptée. Purge, remise en pression, équilibrage ou désembouage redonnent ensuite un chauffage homogène et économe.",
    ],
  },
  {
    slug: "recherche-fuite-eau",
    title: "Recherche et réparation de fuite d'eau et dégât des eaux",
    subtitle: "Caméra thermique, gaz traceur, rapport pour l'assurance",
    image: "/images/plomberie/fuite-eau-canalisation.webp",
    paragraphes: [
      "Facture d'eau anormale, compteur qui tourne robinets fermés, tache d'humidité au plafond ou dégât des eaux chez le voisin : nous localisons les fuites cachées sans casse inutile, grâce à la caméra thermique, au gaz traceur, au test de pression et à l'inspection caméra.",
      "Vous recevez un rapport détaillé avec photos à transmettre à votre assurance, puis nous réparons la fuite. Nous intervenons chez les particuliers, en copropriété et pour les professionnels, y compris sur les planchers chauffants.",
    ],
  },
  {
    slug: "debouchage-canalisation",
    title: "Débouchage de WC et de canalisation en urgence",
    subtitle: "WC, évier, douche, colonne, hydrocurage",
    image: "/images/plomberie/debouchage-canalisation.webp",
    paragraphes: [
      "WC qui déborde, évier qui ne se vide plus, douche qui stagne ou odeurs d'égout : nos plombiers débouchent vos canalisations 24h/24 et 7j/7, à la pompe, au furet électrique ou par hydrocurage haute pression, sans produit chimique agressif.",
      "En cas de bouchons à répétition, l'inspection par caméra permet de repérer une contre-pente, un tuyau écrasé ou des racines, et de vous proposer une solution durable. Nous intervenons aussi sur les colonnes d'immeuble et les regards extérieurs.",
    ],
  },
  {
    slug: "depannage-urgence",
    title: "Dépannage d'urgence 24h/24 et 7j/7 en chauffage et plomberie",
    subtitle: "Fuite, dégât des eaux, WC bouché, plus de chauffage",
    image: "/images/plomberie/plombier-intervention.webp",
    paragraphes: [
      "Canalisation qui éclate, WC qui déborde, ballon percé ou chaudière arrêtée en plein hiver : nous répondons de jour comme de nuit, week-end et jours fériés compris. Dès l'appel, nous vous donnons les premiers gestes pour limiter les dégâts.",
      "Sur place, nous mettons l'installation en sécurité, recherchons l'origine de la panne et vous annonçons le prix avant de réparer. En cas de dégât des eaux, la facture précise l'origine du sinistre pour votre assurance.",
    ],
  },
  {
    slug: "chauffe-eau",
    title: "Dépannage et installation de chauffe-eau et ballon d'eau chaude",
    subtitle: "Dépannage, groupe de sécurité, remplacement",
    image: "/images/plomberie/chauffe-eau-ballon-eau-chaude.webp",
    paragraphes: [
      "Plus d'eau chaude, ballon qui fuit, groupe de sécurité qui goutte en permanence ou disjoncteur qui saute : nous dépannons les chauffe-eau électriques, thermodynamiques et gaz de toutes marques, en contrôlant l'alimentation, le thermostat, la résistance et l'anode.",
      "Lorsque le ballon est percé ou trop ancien, nous le remplaçons en une journée par un modèle adapté à la taille de votre foyer, avec évacuation de l'ancien appareil. Nous vous conseillons aussi sur le chauffe-eau thermodynamique, jusqu'à trois fois plus économe.",
    ],
  },
  {
    slug: "installation-sanitaire",
    title: "Installation et rénovation de sanitaires et de salle de bain",
    subtitle: "WC, douche, baignoire, lavabo, robinetterie",
    image: "/images/plomberie/renovation-salle-de-bain.webp",
    paragraphes: [
      "Remplacement d'un WC, pose d'un WC suspendu, nouveau meuble vasque, douche à l'italienne ou remplacement d'une baignoire par une douche extra-plate : nos plombiers réalisent vos installations sanitaires de l'alimentation à l'évacuation, proprement et dans les délais annoncés.",
      "Nous adaptons aussi les salles de bain aux seniors et aux personnes à mobilité réduite, et vous orientons vers les aides disponibles. Vous pouvez nous confier la fourniture des équipements ou la pose de votre propre matériel.",
    ],
  },
  {
    slug: "entretien-chaudiere",
    title: "Entretien annuel de chaudière gaz, fioul et à condensation",
    subtitle: "Entretien annuel obligatoire, attestation, contrat",
    image: "/images/plomberie/entretien-chaudiere.webp",
    paragraphes: [
      "L'entretien annuel de la chaudière est obligatoire. Nos chauffagistes nettoient le corps de chauffe et le brûleur, contrôlent les organes de sécurité et l'évacuation des fumées, mesurent le monoxyde de carbone et règlent la combustion.",
      "Vous recevez l'attestation d'entretien exigée par votre assureur. Avec un contrat d'entretien annuel, nous vous recontactons chaque année et vous bénéficiez d'une priorité d'intervention en cas de panne.",
    ],
  },
  {
    slug: "pompe-a-chaleur",
    title: "Installation, entretien et dépannage de pompe à chaleur",
    subtitle: "Installation, entretien et dépannage",
    image: "/images/plomberie/pompe-a-chaleur.webp",
    paragraphes: [
      "Une pompe à chaleur air/eau peut remplacer votre chaudière en se raccordant à vos radiateurs ou à votre plancher chauffant, et produire votre eau chaude. Elle consomme jusqu'à trois fois moins d'énergie qu'un chauffage classique.",
      "Nous étudions votre logement, dimensionnons l'installation, réalisons la pose et la mise en service, puis assurons l'entretien et le dépannage. Nous vous informons sur les aides à la rénovation énergétique auxquelles votre projet peut prétendre.",
    ],
  },
]

export default function NosServicesPage() {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen bg-white">
      <BreadcrumbSchema items={[{ name: "Nos services", path: "/nos-services" }]} />
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : le même que l'accueil, avec les 4 métiers en cartes */}
      <HomeHero
        ariaLabel="Nos services de plomberie et de chauffage à Angers et en Maine-et-Loire"
        title={<>Plomberie et chauffage <span className="text-(--brand-accent)">à Angers et en Maine-et-Loire</span></>}
        image="/images/plomberie/collecteur-plomberie-multicouche.webp"
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* TOUTES LES PRESTATIONS */}
      <section className="bg-white py-12 md:py-16" id="services">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-10 max-w-3xl text-center md:mb-12">
            <SectionEyebrow>Nos prestations</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Une solution pour chaque besoin</h2>
            <p className="text-lg text-balance text-gray-600">
              Choisissez la prestation qui correspond à votre besoin : chaque intervention commence par un diagnostic et un devis gratuit.
            </p>
          </div>

          {/* Un service par ligne : photo d'un côté, texte détaillé et lien de l'autre, en alternant gauche / droite */}
          <div className="services-lignes mx-auto max-w-6xl gap-6">
            {SERVICES.map((service, i) => (
              <article
                key={service.title}
                className={`apparition group grid overflow-hidden rounded-3xl border-2 border-gray-200 bg-white transition-all duration-300 hover:shadow-xl md:grid-cols-[2fr_3fr] ${i % 2 ? "service-ligne-inverse" : ""}`}
              >
                <div className="relative min-h-[220px] overflow-hidden md:min-h-full">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
                </div>

                <div className="flex flex-col p-6 md:p-8">
                  {/* Trait bleu vif, rappel de la couleur du site */}
                  <span className="mb-4 block h-1 w-14 rounded-full bg-(--brand-accent)" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gray-400">{service.subtitle}</p>
                  <h3 className="mt-2 text-2xl font-bold leading-tight text-(--brand-primary) md:text-3xl">{service.title}</h3>
                  <div lang="fr" className="mt-3 space-y-3 text-justify leading-relaxed text-gray-600 hyphens-auto">
                    {service.paragraphes.map((texte) => (
                      <p key={texte}>{texte}</p>
                    ))}
                  </div>

                  {/* Lien vers la page détaillée : centré sur mobile, à droite sur ordinateur */}
                  <div className="mt-auto flex justify-center pt-6 md:justify-end">
                    <Link
                      href={servicePath(service.slug)}
                      aria-label={`En savoir plus : ${service.title}`}
                      className="group/link inline-flex h-12 items-center justify-center gap-3 rounded-full border-2 border-(--brand-primary) pr-1.5 pl-6 font-bold text-(--brand-primary) transition-colors duration-300 hover:bg-(--brand-primary) hover:text-white"
                    >
                      En savoir plus
                      {/* Flèche dans une pastille bleu marine (blanche au survol) */}
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-(--brand-primary) text-white transition-colors duration-300 group-hover/link:bg-white group-hover/link:text-(--brand-primary)" aria-hidden="true">
                        <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowItWorksSection className="bg-white" variant="home" phone={phoneConfig} />

      <TarifsSection place="en Maine-et-Loire" className="bg-white" padding="py-12 md:py-16" variant="home" />

      <WhyChooseUsSection variant="home" padding="py-12 md:py-20" />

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
        ctaText="Dépannage d'urgence 24h/24 et 7j/7, devis gratuit avant intervention, plombiers qualifiés et réparations garanties, à Angers et dans tout le Maine-et-Loire."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}
