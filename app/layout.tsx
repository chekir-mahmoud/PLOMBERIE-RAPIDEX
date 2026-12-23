import type React from "react"
import type { Metadata } from "next"
import { BRAND_NAME, CONTACT_EMAIL, DEFAULT_OG_IMAGE, GPS, LOGO_HEIGHT, LOGO_PATH, LOGO_WIDTH, SCHEMA_ADDRESS, SITE_URL, servicePath } from "@/lib/site"
import { SOUS_SERVICES } from "@/lib/sous-services/plomberie"
import { Geist, Geist_Mono } from "next/font/google"
import CookieConsent from "@/components/CookieConsent"
import ClickTracking from "@/components/ClickTracking"
import { CONSENT_AND_GTM_SCRIPT, GTM_ID } from "@/lib/consent"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import "./globals.css"


const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist"
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono"
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Plombier et chauffagiste à Angers 24h/24 | Plomberie Rapidex",
    template: "%s",
  },

  description:
    "Plomberie Rapidex : plombier et chauffagiste à Angers et dans tout le Maine-et-Loire, 24h/24 et 7j/7. Fuite d'eau, débouchage, chauffe-eau, chaudière et pompe à chaleur. Devis gratuit.",

  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  applicationName: BRAND_NAME,
  category: "Plomberie et chauffage",
  classification: "Business Services",

  formatDetection: { telephone: true, email: true, address: true },

  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${SITE_URL}/`,
    siteName: BRAND_NAME,
    title: "Plombier et chauffagiste à Angers 24h/24 | Plomberie Rapidex",
    description: "Plombier et chauffagiste à Angers et dans tout le Maine-et-Loire : fuite d'eau, débouchage, chauffe-eau, chaudière et pompe à chaleur. Devis gratuit.",
    images: [
      {
        url: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
        width: 1200,
        height: 630,
        alt: "Plomberie Rapidex, plombier et chauffagiste à Angers",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Plombier et chauffagiste à Angers 24h/24 | Plomberie Rapidex",
    description: "Plombier et chauffagiste à Angers et dans tout le Maine-et-Loire. Devis gratuit.",
    images: [`${SITE_URL}${DEFAULT_OG_IMAGE}`],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "48x48" },
      { url: "/icon-32x32.png?v=3", type: "image/png", sizes: "32x32" },
      { url: "/favicon.png?v=3", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png?v=3", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png?v=3", sizes: "180x180" }],
  },

  manifest: "/site.webmanifest",
  appleWebApp: { capable: true, title: BRAND_NAME, statusBarStyle: "default" },

  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
  },
}

// ─── Script 1 : l'entreprise (plombier et chauffagiste) ───────────────────────
// Plumber et HVACBusiness sont des LocalBusiness (donc des Organization) : les autres
// données structurées du site y renvoient par leur @id.
const VILLES_PRINCIPALES = ["Angers", "Cholet", "Saumur", "Trélazé", "Avrillé", "Les Ponts-de-Cé", "Segré-en-Anjou Bleu", "Sèvremoine", "Beaupréau-en-Mauges", "Chemillé-en-Anjou"]
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Plumber", "HVACBusiness"],
  "@id": `${SITE_URL}/#organization`,
  "name": BRAND_NAME,
  "legalName": BRAND_NAME,
  "description": "Plombier et chauffagiste à Angers et dans tout le Maine-et-Loire : dépannage de plomberie, recherche de fuite, débouchage, chauffe-eau, chaudière et pompe à chaleur.",
  "url": SITE_URL,
  "logo": {
    "@type": "ImageObject",
    "url": `${SITE_URL}${LOGO_PATH}`,
    "width": LOGO_WIDTH,
    "height": LOGO_HEIGHT
  },
  "image": `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  "telephone": DEFAULT_PHONE.tel,
  "email": CONTACT_EMAIL,
  "address": SCHEMA_ADDRESS,
  "geo": { "@type": "GeoCoordinates", "latitude": GPS.lat, "longitude": GPS.lng },
  "priceRange": "€€",
  "currenciesAccepted": "EUR",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "00:00",
    "closes": "23:59"
  },
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "Maine-et-Loire" },
    ...VILLES_PRINCIPALES.map((name) => ({ "@type": "City", "name": name })),
  ],
  "knowsAbout": ["Plomberie", "Chauffage", "Recherche de fuite", "Débouchage de canalisation", "Chauffe-eau", "Chaudière", "Pompe à chaleur", "Installation sanitaire"],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services de plomberie et de chauffage",
    "itemListElement": SOUS_SERVICES.map((ss) => ({
      "@type": "Offer",
      "itemOffered": { "@type": "Service", "name": ss.label, "url": `${SITE_URL}${servicePath(ss.slug)}` }
    }))
  },
  "slogan": "Votre plombier et chauffagiste à Angers, 24h/24 et 7j/7",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": DEFAULT_PHONE.tel,
    "contactType": "customer service",
    "availableLanguage": "French",
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  }
}

// ─── Script 2 : WebSite ───────────────────────────────────────────────────────
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  "url": SITE_URL,
  "name": BRAND_NAME,
  "inLanguage": "fr-FR",
  "publisher": {
    "@id": `${SITE_URL}/#organization`
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // suppressHydrationWarning : des extensions (Google Tag Assistant…) ajoutent des attributs à <html>
    <html lang="fr" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Consent Mode v2 (tout refusé par défaut, puis choix enregistré) et Google Tag Manager.
            Google Ads est géré uniquement dans GTM : pas de gtag.js en double. */}
        <script id="consent-and-gtm" dangerouslySetInnerHTML={{ __html: CONSENT_AND_GTM_SCRIPT }} />
        {/* Schema Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {/* Schema WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* Theme Color */}
        <meta name="theme-color" content="#001E56" />
        <meta name="msapplication-TileColor" content="#001E56" />

        {/* Viewport */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />

      </head>

      <body className="font-sans antialiased" suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}

        <CookieConsent />
        <ClickTracking />
      </body>
    </html>
  )
}