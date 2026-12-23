import type { Metadata } from "next"
import { BRAND_NAME, DEFAULT_OG_IMAGE, OG_IMAGE_SIZE, SITE_URL } from "@/lib/site"
import HomeClient from "./home-client"

// Page d'accueil : plombier et chauffagiste à Angers et dans tout le Maine-et-Loire
// Pas de régénération périodique : le contenu vient du code et ne change qu'au déploiement,
// qui vide le cache. Chaque page est calculée une seule fois par déploiement.
export const revalidate = false

const TITLE = "Plombier et chauffagiste à Angers 24h/24 | Plomberie Rapidex"
const DESCRIPTION =
  "Plombier et chauffagiste à Angers et en Maine-et-Loire 24h/24 et 7j/7 : fuite d'eau, débouchage, chauffe-eau, chaudière, pompe à chaleur. Devis gratuit."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "plombier Angers",
    "plombier urgence Angers",
    "chauffagiste Angers",
    "dépannage chaudière Angers",
    "fuite d'eau Angers",
    "recherche de fuite Angers",
    "débouchage canalisation Angers",
    "chauffe-eau Angers",
    "entretien chaudière Angers",
    "plombier Maine-et-Loire",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: BRAND_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/`,
    images: [{ url: DEFAULT_OG_IMAGE, ...OG_IMAGE_SIZE, type: "image/jpeg", alt: `${BRAND_NAME}, plombier et chauffagiste à Angers` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function HomePage() {
  return <HomeClient />
}
