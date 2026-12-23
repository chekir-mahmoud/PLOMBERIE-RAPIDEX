"use client"
import { BRAND_NAME, BRAND_NAME_UPPER, SCHEMA_ADDRESS, CONTACT_EMAIL, DEFAULT_OG_IMAGE, GPS, LOGO_PATH, SITE_URL, servicePath, sousServicePath } from "@/lib/site"
import { useState } from "react"
import Image from "next/image"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import AboutSection from "@/components/sections/about-section"
import EngagementSection from "@/components/sections/engagement-section"
import PresenceLocaleSection from "@/components/sections/presence-locale-section"
import ServiceLinksSection from "@/components/sections/service-links-section"
import FaqSection from "@/components/sections/faq-section"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import { SERVICES_SECTION_TITLE, type ResolvedSousServiceConfig } from "@/lib/sous-services/plomberie"
import { avisPourDepartement } from "@/lib/testimonials/exemples-interventions"
import DynamicHead from "@/components/DynamicHead"
import FloatingButtons from "@/components/FloatingButtons"
import { TarifsPrestation } from "@/components/sections/tarifs-section"
import { chauffeEauInsecable } from "@/components/chauffe-eau-insecable"
import TestimonialsSection from "@/components/sections/testimonials-section"
import HowItWorksSection from "@/components/sections/how-it-works-section"
import BrandsSection from "@/components/sections/brands-section"
import PannesSection from "@/components/sections/pannes-section"
import WhyChooseUsSection from "@/components/sections/why-choose-us-section"
import { getDepartmentAreaPhrase } from "@/lib/department-area-phrase"
import SectionEyebrow from "@/components/section-eyebrow"

// Page d'une prestation dans une ville (/plomberie/angers, /plomberie/chauffe-eau/angers, /chauffage/cholet…)
interface ClientVillePageProps {
  cityData: { name: string; postalCode: string; population: string }
  phoneConfig: { tel: string; display: string }
  initialVilleSlug: string
  departmentSlug: string
  departmentConfig: { slug: string; name: string; displayName: string; postalCode: string }
  departmentCities?: Record<string, { name: string }>
  sousService: ResolvedSousServiceConfig
}



// ─── Nom de la ville en bleu vif dans le titre ──────────────────────────────────
const highlightCity = (text: string, city: string) => {
  const i = text.lastIndexOf(city)
  if (i === -1) return text
  // whitespace-nowrap : un nom composé (Saint-Barthélemy-d'Anjou) n'est jamais coupé à un tiret
  return <>{text.slice(0, i)}<span className="whitespace-nowrap text-(--brand-accent)">{city}</span>{text.slice(i + city.length)}</>
}

// ─── Helpers JSON-LD ──────────────────────────────────────────────────────────
const serializeJsonLd = (data: unknown): string => {
  try { return JSON.stringify(data) } catch { return "{}" }
}
// ─── Builder LocalBusiness ────────────────────────────────────────────────────
// Offres reprises de la prestation de la page (prix « à partir de »)
const buildLocalBusinessData = (
  cityData: { name: string; postalCode: string },
  departmentSlug: string,
  initialVilleSlug: string,
  phoneConfig: { tel: string },
  departmentConfig: { name: string; displayName: string },
  ss: ResolvedSousServiceConfig,
) => {
  const pageId = `${SITE_URL}${sousServicePath(departmentSlug, initialVilleSlug, ss.slug)}`
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Plumber", "HVACBusiness"],
    "@id": pageId,
    "name": `${BRAND_NAME_UPPER} - ${ss.label} ${cityData.name}`,
    "alternateName": `Plombier chauffagiste ${cityData.name} - ${BRAND_NAME_UPPER}`,
    "image": [
      `${SITE_URL}${ss.heroImage}`,
      `${SITE_URL}${ss.aboutImage}`,
      `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    ],
    "logo": `${SITE_URL}${LOGO_PATH}`,
    "description": ss.schemaDescription,
    "address": SCHEMA_ADDRESS,
    "parentOrganization": { "@id": `${SITE_URL}/#organization` },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": GPS.lat,
      "longitude": GPS.lng,
    },
    "telephone": phoneConfig.tel,
    "email": CONTACT_EMAIL,
    "url": pageId,
    "sameAs": [
    ],
    "priceRange": "€€",
    "currenciesAccepted": "EUR",
    "paymentAccepted": "Cash, Carte bancaire, Virement, Chèque",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59",
      },
    ],
    "areaServed": [
      { "@type": "City", "name": cityData.name },
      { "@type": "AdministrativeArea", "name": departmentConfig.name },
    ],
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": { "@type": "GeoCoordinates", "latitude": GPS.lat, "longitude": GPS.lng },
      "geoRadius": "60000",
    },
    "knowsAbout": ss.knowsAbout,
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `${ss.label} à ${cityData.name}`,
      "itemListElement": ss.schemaOffers.map((offer) => ({
        "@type": "Offer",
        "name": `${offer.name} à ${cityData.name}`,
        "description": offer.desc,
        ...(offer.price
          ? { "priceSpecification": { "@type": "UnitPriceSpecification", "price": offer.price, "priceCurrency": "EUR", "minPrice": offer.price, "unitText": offer.unit ?? "intervention" } }
          : {}),
        "itemOffered": { "@type": "Service", "name": `${offer.name} à ${cityData.name}`, "provider": { "@id": pageId }, "areaServed": { "@type": "City", "name": cityData.name } },
      })),
    },
    "slogan": ss.schemaSlogan,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": pageId,
      "potentialAction": [
        { "@type": "ReserveAction", "target": { "@type": "EntryPoint", "urlTemplate": pageId, "actionPlatform": ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"] }, "result": { "@type": "Reservation", "name": `Demande de devis ${ss.label.toLowerCase()}` } },
        { "@type": "CommunicateAction", "target": { "@type": "EntryPoint", "urlTemplate": `tel:${phoneConfig.tel}` } },
      ],
    },
  }
}

export default function ClientVillePage({
  cityData,
  phoneConfig,
  initialVilleSlug,
  departmentSlug,
  departmentConfig,
  departmentCities,
  sousService: ss,
}: ClientVillePageProps) {
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen bg-white">

      {/* ── Scripts JSON-LD injectés SSR ── */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildLocalBusinessData(cityData, departmentSlug, initialVilleSlug, phoneConfig, departmentConfig, ss)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": ss.faqItems.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Accueil", "item": `${SITE_URL}/` },
          // Accueil › (Plomberie ›) prestation › ville, comme l'adresse /plomberie/chauffe-eau/angers
          ...[
            ...(servicePath(ss.slug).startsWith("/plomberie/") ? [{ name: "Plomberie", path: "/plomberie" }] : []),
            ...(servicePath(ss.slug).startsWith("/chauffage/") ? [{ name: "Chauffage", path: "/chauffage" }] : []),
            { name: ss.label, path: servicePath(ss.slug) },
            { name: cityData.name, path: sousServicePath(departmentSlug, initialVilleSlug, ss.slug) },
          ].map((item, i) => ({ "@type": "ListItem", "position": i + 2, "name": item.name, "item": `${SITE_URL}${item.path}` })),
        ],
      }) }} />

      <DynamicHead
        cityName={cityData.name}
        postalCode={cityData.postalCode}
        department={departmentConfig.displayName}
        lat={parseFloat(GPS.lat)}
        lng={parseFloat(GPS.lng)}
        phone={phoneConfig.tel}
      />

      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : même en-tête que l'accueil, titre propre à la prestation et à la ville */}
      <HomeHero
        ariaLabel={`${ss.label} à ${cityData.name}`}
        image={ss.heroImage}
        title={
          <>
            {chauffeEauInsecable(ss.h1.split(" – ")[0], (t) => highlightCity(t, cityData.name))} et{" "}
            {getDepartmentAreaPhrase(departmentConfig, departmentSlug)}
            .
            {ss.h1.includes(" – ") && <span className="mt-3 block text-base font-medium text-(--brand-accent) md:text-xl">{ss.h1.split(" – ").slice(1).join(" – ")}.</span>}
          </>
        }
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
        // Titre un peu plus petit qu'à l'accueil, et encore un peu plus pour les noms longs (Saint-Barthélemy-d'Anjou) : 2 lignes sur ordinateur
        titleSize={cityData.name.length > 14 ? "lg:text-[2.75rem]" : "lg:text-[3.25rem]"}
        categoryHref={(c) => (c.slug ? sousServicePath(departmentSlug, initialVilleSlug, c.slug) : c.href)}
      />

      {/* NOS SERVICES : cartes horizontales numérotées, comme « Nos prestations » sur l'accueil */}
      <section id="services" className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-10 max-w-6xl text-center md:mb-12">
            <SectionEyebrow>Nos services</SectionEyebrow>
            <h2 className="text-3xl font-bold text-(--brand-primary) md:text-4xl">
              {SERVICES_SECTION_TITLE[ss.slug] ?? ss.label}
            </h2>
          </div>

          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-5">
            {ss.serviceCards.map((card, i) => (
              <article
                key={card.title}
                className="apparition group flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-2 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-primary) hover:shadow-lg md:gap-5 md:pr-5"
              >
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl md:h-28 md:w-28">
                  <Image
                    src={card.image || "/placeholder.svg"}
                    alt={card.title}
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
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
      {/* Sections partagées : versions de l'accueil */}
      <HowItWorksSection className="bg-gray-50" variant="home" phone={phoneConfig} etapes={ss.etapes} />
      <WhyChooseUsSection variant="home" padding="py-12 md:py-20" />
      <TestimonialsSection padding="py-12 md:py-16" testimonials={avisPourDepartement(departmentConfig.postalCode, [{ name: cityData.name }, ...Object.values(departmentCities ?? {}).filter((c) => c.name !== cityData.name)])} examples className="bg-white" variant="home" />
      {/* TARIFS : même design que l'accueil */}
      <TarifsPrestation slug={ss.slug} title={ss.tarifTitle} subtitle={ss.tarifSubtitle} />
      <AboutSection
        title={ss.aboutTitle}
        image={ss.aboutImage}
        imageAlt={`${ss.label} à ${cityData.name} par ${BRAND_NAME}`}
        zoneProche={`à ${cityData.name} et dans les communes voisines`}
      >
        <p>{ss.aboutParagraph}</p>
      </AboutSection>
      <EngagementSection
        image={ss.engagementImage}
        imageAlt={`Plombier en intervention : ${ss.label.toLowerCase()} à ${cityData.name}`}
      />
      <PresenceLocaleSection
        title={`Intervention partout ${departmentConfig.displayName}`}
        text={`De ${cityData.name} aux plus petites communes, nos plombiers et chauffagistes sont répartis dans tout le département : où que vous soyez, un professionnel proche de chez vous intervient rapidement pour vos fuites, canalisations bouchées, chauffe-eau et chaudières.`}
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

      {/* En bas de page : liens vers les autres services principaux de la ville */}
      <ServiceLinksSection currentSlug={ss.slug} hrefFor={(slug) => sousServicePath(departmentSlug, initialVilleSlug, slug)} />

      {/* Footer */}
      <Footer phoneConfig={phoneConfig} />

      {/* Boutons flottants */}
      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />

      <QuoteForm
        isOpen={isQuoteFormOpen}
        onClose={() => setIsQuoteFormOpen(false)}
        phoneConfig={phoneConfig}
        title={ss.quoteFormTitle ?? "Demandez votre devis gratuit"}
        subtitle={ss.quoteFormSubtitle ?? "Dépannage, réparation, installation et entretien"}
      />

    </div>
  )
}
