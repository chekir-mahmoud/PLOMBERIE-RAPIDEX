// Prestations rangées sous /plomberie et /chauffage (la page générale du métier est servie par /plomberie ou /chauffage lui-même)
const PLOMBIER_SOUS_PAGES = ["chauffe-eau", "installation-sanitaire"]
const CHAUFFAGISTE_SOUS_PAGES = ["entretien-chaudiere", "pompe-a-chaleur"]

// Métiers sans sous-page : adresse courte -> slug de la prestation
const METIERS_SIMPLES = { "recherche-de-fuite": "recherche-fuite-eau", "debouchage-canalisation": "debouchage-canalisation", "depannage-urgence": "depannage-urgence" }

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Plus de page département : la liste des villes est sur /zone-intervention
      { source: "/maine-et-loire", destination: "/zone-intervention", permanent: true },
      // Simulateur de prix supprimé : ses visiteurs arrivent sur la page tarifs
      { source: "/estimation", destination: "/tarifs", permanent: true },
      // Pas de page devis : les demandes passent par le formulaire de contact
      { source: "/devis", destination: "/contact", permanent: true },
      // Anciennes adresses des métiers
      { source: "/plombier", destination: "/plomberie", permanent: true },
      { source: "/plombier/:path*", destination: "/plomberie/:path*", permanent: true },
      { source: "/chauffagiste", destination: "/chauffage", permanent: true },
      { source: "/chauffagiste/:path*", destination: "/chauffage/:path*", permanent: true },
      { source: "/nos-services/depannage-plomberie", destination: "/plomberie", permanent: true },
      { source: "/nos-services/depannage-chauffage", destination: "/chauffage", permanent: true },
      // Plus de page ville seule : /maine-et-loire/angers -> son plombier /plomberie/angers
      { source: "/maine-et-loire/:ville", destination: "/plomberie/:ville", permanent: true },
    ]
  },
  // Adresses courtes des prestations, servies par app/nos-services/[slug] et app/[departement]/[ville]/[sousService]
  // (voir SERVICE_PATHS dans lib/site.ts)
  async rewrites() {
    const sousPages = (metier, slugMetier, pages) => [
      { source: `/${metier}`, destination: `/nos-services/${slugMetier}` },
      // Prestation rangée sous le métier : page générale /plomberie/chauffe-eau, page ville /plomberie/chauffe-eau/angers
      { source: `/${metier}/:service(${pages.join("|")})`, destination: "/nos-services/:service" },
      { source: `/${metier}/:service(${pages.join("|")})/:ville`, destination: "/maine-et-loire/:ville/:service" },
      // Page ville du métier : /plomberie/angers
      { source: `/${metier}/:ville((?!(?:${pages.join("|")})$)[^/]+)`, destination: `/maine-et-loire/:ville/${slugMetier}` },
    ]
    return {
      beforeFiles: [
        ...sousPages("plomberie", "depannage-plomberie", PLOMBIER_SOUS_PAGES),
        ...sousPages("chauffage", "depannage-chauffage", CHAUFFAGISTE_SOUS_PAGES),
        ...Object.entries(METIERS_SIMPLES).flatMap(([metier, slug]) => [
          { source: `/${metier}`, destination: `/nos-services/${slug}` },
          { source: `/${metier}/:ville`, destination: `/maine-et-loire/:ville/${slug}` },
        ]),
      ],
    }
  },
  // Pas de pastille « N » de Next.js en bas à gauche pendant le développement (npm run dev)
  devIndicators: false,
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
}

export default nextConfig
