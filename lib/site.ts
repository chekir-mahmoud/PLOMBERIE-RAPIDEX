// Identité du site : à modifier ici seulement (nom, domaine, e-mail, adresse)
export const SITE_URL = "https://www.plomberie-rapidex.fr"
export const BRAND_NAME = "Plomberie Rapidex"
export const BRAND_NAME_UPPER = "PLOMBERIE RAPIDEX"
export const CONTACT_EMAIL = "contact@plomberie-rapidex.fr"
export const LOGO_PATH = "/images/logo-plomberie-rapidex.png"
export const LOGO_WHITE_PATH = "/images/logo-plomberie-rapidex-blanc.png"
// Dimensions réelles des fichiers du logo (pour next/image et les données structurées)
export const LOGO_WIDTH = 2105
export const LOGO_HEIGHT = 476
export const DEFAULT_OG_IMAGE = "/images/og/accueil.jpg"
// Images de partage (aperçu des liens sur WhatsApp, Facebook, LinkedIn…) : JPG 1200 × 630
export const OG_IMAGE_SIZE = { width: 1200, height: 630 }
export const ogServiceImage = (sousServiceSlug: string) => `/images/og/${sousServiceSlug}.jpg`
export const ogBlogImage = (articleSlug: string) => `/images/og/blog-${articleSlug}.jpg`

// Identité juridique (mentions légales, CGV, données structurées).
// ⚠️ À VÉRIFIER : valeurs reprises telles quelles de l'ancien site. Si Plomberie Rapidex est une autre
// entreprise (ou si le siège a déménagé à Angers), corrigez-les ici : toutes les pages suivent.
export const LEGAL = {
  owner: "Thomas Meyrand",
  status: "Entrepreneur individuel",
  siren: "131 584 187",
  siret: "131 584 187 00010",
  street: "32 route d'Avensan",
  postalCode: "33480",
  city: "Castelnau-de-Médoc",
  region: "Gironde",
  creationDate: "15 octobre 2026",
}
export const LEGAL_ADDRESS = `${LEGAL.street}, ${LEGAL.postalCode} ${LEGAL.city}`

// Adresse du siège (données structurées Google), identique aux mentions légales
export const COMPANY_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: LEGAL.street,
  postalCode: LEGAL.postalCode,
  addressLocality: LEGAL.city,
  addressRegion: LEGAL.region,
  addressCountry: "FR",
}

// Adresse annoncée à Google dans les données structurées : Angers, sans rue.
// À compléter avec l'adresse réelle de l'entreprise dans le Maine-et-Loire (rue et code postal),
// identique à celle de la fiche Google Business Profile.
export const SCHEMA_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Angers",
  postalCode: "49000",
  addressRegion: "Pays de la Loire",
  addressCountry: "FR",
}

// Ville de référence (pages détaillées des prestations, ville mise en avant dans le Maine-et-Loire).
export const HOME_DEPARTMENT = "maine-et-loire"
export const HOME_CITY = "angers"

// Coordonnées GPS d'Angers (données structurées des pages ville)
export const GPS = { lat: "47.4784", lng: "-0.5632" }

// Page générale d'une prestation (sans ville) : /plomberie, /chauffage, /plomberie/chauffe-eau…
// Les 4 métiers ont leur propre adresse ; les autres prestations sont rangées sous /plomberie ou /chauffage.
// Servies par app/nos-services/[slug] (réécriture dans next.config.mjs).
export const SERVICE_PATHS: Record<string, string> = {
  "depannage-plomberie": "/plomberie",
  "depannage-chauffage": "/chauffage",
  "recherche-fuite-eau": "/recherche-de-fuite",
  "debouchage-canalisation": "/debouchage-canalisation",
  "depannage-urgence": "/depannage-urgence",
  "chauffe-eau": "/plomberie/chauffe-eau",
  "installation-sanitaire": "/plomberie/installation-sanitaire",
  "entretien-chaudiere": "/chauffage/entretien-chaudiere",
  "pompe-a-chaleur": "/chauffage/pompe-a-chaleur",
}
export const servicePath = (sousServiceSlug: string) => SERVICE_PATHS[sousServiceSlug] ?? `/nos-services/${sousServiceSlug}`

// Page locale d'une prestation : page générale + ville (/plomberie/angers, /plomberie/chauffe-eau/angers…).
// Servie par app/[departement]/[ville]/[sousService] (réécriture dans next.config.mjs) ; le département est toujours le Maine-et-Loire.
export const sousServicePath = (_departmentSlug: string, villeSlug: string, sousServiceSlug: string) =>
  `${servicePath(sousServiceSlug)}/${villeSlug}`

// Page principale d'une ville : son plombier (/plomberie/angers).
// Plus de page ville seule : /maine-et-loire/angers y redirige (next.config.mjs).
export const cityPath = (departmentSlug: string, villeSlug: string) => sousServicePath(departmentSlug, villeSlug, "depannage-plomberie")

// Note Google affichée dans la bande bleue de l'en-tête.
// À renseigner avec la vraie note de la fiche Google (ex. "4.8" et 480) dès qu'elle existe ;
// tant que c'est null, l'en-tête affiche « Avis vérifiés sur Google ».
export const GOOGLE_RATING: string | null = null
export const GOOGLE_REVIEW_COUNT: number | null = null
