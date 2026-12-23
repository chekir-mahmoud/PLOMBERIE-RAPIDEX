import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BRAND_NAME, HOME_DEPARTMENT, OG_IMAGE_SIZE, SITE_URL, ogServiceImage, servicePath } from "@/lib/site"
import { ACTIVE_DEPARTMENTS } from "@/lib/departments"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { SOUS_SERVICES, getSousServiceBySlug, resolveSousServiceDepartment } from "@/lib/sous-services/plomberie"
import ServiceClient from "./service-client"
import BreadcrumbSchema from "@/components/breadcrumb-schema"
import { fitTitle } from "@/lib/seo"

// Page générale d'une prestation (/plomberie, /chauffage…) : version Maine-et-Loire des textes.
// Les pages /plomberie/angers, /plomberie/cholet… gardent, elles, le nom de la ville.
const DEPT = ACTIVE_DEPARTMENTS[HOME_DEPARTMENT]

export const dynamicParams = false

export function generateStaticParams() {
  return SOUS_SERVICES.map((ss) => ({ slug: ss.slug }))
}

type Params = { params: Promise<{ slug: string }> }

const pageUrl = (slug: string) => `${SITE_URL}${servicePath(slug)}`

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const config = getSousServiceBySlug(slug)
  if (!config) return { title: "Page non trouvée" }
  const ss = resolveSousServiceDepartment(config, DEPT, pageUrl(slug))
  const title = fitTitle(
    `${ss.label} à Angers et en Maine-et-Loire | ${BRAND_NAME}`,
    `${ss.label} à Angers (49) | ${BRAND_NAME}`,
    `${ss.label} à Angers`,
  )
  return {
    title,
    description: ss.metaDescription,
    keywords: ss.knowsAbout,
    alternates: { canonical: servicePath(slug) },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: BRAND_NAME,
      title,
      description: ss.metaDescription,
      url: pageUrl(slug),
      images: [{ url: ogServiceImage(slug), ...OG_IMAGE_SIZE, type: "image/jpeg", alt: `${ss.label} à Angers et en Maine-et-Loire, ${BRAND_NAME}` }],
    },
    twitter: { card: "summary_large_image", title, description: ss.metaDescription, images: [ogServiceImage(slug)] },
  }
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  const config = getSousServiceBySlug(slug)
  if (!config) notFound()
  const ss = resolveSousServiceDepartment(config, DEPT, pageUrl(slug))

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl(slug)}#service`,
    name: ss.label,
    description: ss.schemaDescription,
    slogan: ss.schemaSlogan,
    serviceType: ss.label,
    url: pageUrl(slug),
    image: `${SITE_URL}${ss.heroImage}`,
    provider: { "@type": ["Plumber", "HVACBusiness"], "@id": `${SITE_URL}/#organization`, name: BRAND_NAME, url: SITE_URL, telephone: DEFAULT_PHONE.tel },
    areaServed: { "@type": "AdministrativeArea", name: "Maine-et-Loire" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Tarifs ${ss.label}`,
      itemListElement: ss.schemaOffers.map((offer) => ({
        "@type": "Offer",
        name: offer.name,
        description: offer.desc,
        ...(offer.price ? { price: offer.price, priceCurrency: "EUR" } : {}),
      })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <BreadcrumbSchema items={[{ name: "Nos services", path: "/nos-services" }, { name: ss.label, path: servicePath(slug) }]} />
      <ServiceClient ss={ss} />
    </>
  )
}
