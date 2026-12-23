import type { Metadata } from "next"
import { BRAND_NAME, DEFAULT_OG_IMAGE, OG_IMAGE_SIZE } from "@/lib/site"

// Métadonnées d'une page : titre, description, URL canonique et aperçus de partage
// (Open Graph / Twitter) propres à la page. Les pages qui n'utilisaient que la configuration
// générale annonçaient l'URL et l'image de l'accueil au partage.

const DEFAULT_IMAGE = DEFAULT_OG_IMAGE

export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  imageAlt,
}: {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
}): Metadata {
  const images = [{ url: image, alt: imageAlt ?? title, ...(image.endsWith(".jpg") ? { ...OG_IMAGE_SIZE, type: "image/jpeg" } : {}) }]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: BRAND_NAME,
      title,
      description,
      url: path,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}

// Titre de 65 caractères au plus (au-delà, Google le coupe) : on retire d'abord le nom
// de la marque en fin de titre, puis on garde le premier candidat assez court.
export const TITLE_MAX = 65
export function fitTitle(...candidates: string[]): string {
  for (const c of candidates) {
    if (c.length <= TITLE_MAX) return c
    const sansMarque = c.replace(new RegExp(`\\s*\\|\\s*${BRAND_NAME}$`), "")
    if (sansMarque.length <= TITLE_MAX) return sansMarque
  }
  return candidates[candidates.length - 1]
}
