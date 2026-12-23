import { servicePath } from "@/lib/site"

// Les 4 métiers mis en avant sur l'accueil (menu de l'en-tête et cartes du hero)
export interface HomeCategory {
  label: string
  description: string
  href: string
  image: string
  // Prestation correspondante (permet aux pages ville de pointer vers leur propre page prestation)
  slug?: string
}

export const HOME_CATEGORIES: HomeCategory[] = [
  {
    label: "Plomberie",
    description: "Fuite d'eau, robinetterie, chasse d'eau, sanitaires, tuyauterie et chauffe-eau : dépannage 24h/24 et 7j/7.",
    href: servicePath("depannage-plomberie"),
    image: "/images/plomberie/urgence-plomberie.webp",
    slug: "depannage-plomberie",
  },
  {
    label: "Chauffage",
    description: "Chaudière en panne, radiateurs froids, perte de pression, entretien annuel et pompe à chaleur.",
    href: servicePath("depannage-chauffage"),
    image: "/images/plomberie/depannage-chaudiere-en-panne.webp",
    slug: "depannage-chauffage",
  },
  {
    label: "Recherche de fuite",
    description: "Détection non destructive par caméra thermique, gaz traceur et test de pression, rapport pour l'assurance.",
    href: servicePath("recherche-fuite-eau"),
    image: "/images/plomberie/fuite-eau-canalisation.webp",
    slug: "recherche-fuite-eau",
  },
  {
    label: "Débouchage de canalisation",
    description: "WC, évier, douche, colonne et regard bouchés : furet, hydrocurage haute pression et inspection caméra.",
    href: servicePath("debouchage-canalisation"),
    image: "/images/plomberie/debouchage-canalisation.webp",
    slug: "debouchage-canalisation",
  },
]
