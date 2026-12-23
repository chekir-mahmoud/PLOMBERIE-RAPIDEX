import type { MetadataRoute } from "next"

// Liste blanche : seuls les robots de Google parcourent le site (référencement, test d'URL de la
// Search Console, Google Ads). Tous les autres robots (outils SEO, IA, autres moteurs) sont bloqués
// pour ne pas consommer le quota Vercel. Google-Extended (entraînement des IA Google) reste bloqué.
const ALLOWED_BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Google-InspectionTool",
  "AdsBot-Google",
  "AdsBot-Google-Mobile",
  // Aperçus de lien quand quelqu'un partage une page (WhatsApp, Facebook, Messenger, X, LinkedIn)
  "facebookexternalhit",
  "WhatsApp",
  "Twitterbot",
  "LinkedInBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ALLOWED_BOTS,
        allow: "/",
        disallow: ["/api/", "/copier"],
      },
      {
        userAgent: "*",
        disallow: "/",
      },
    ],
    sitemap: "https://www.plomberie-rapidex.fr/sitemap.xml",
  }
}
