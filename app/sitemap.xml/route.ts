import { NextResponse } from "next/server"

// Fichier statique, généré au build
export const dynamic = "force-static"
import { SITE_URL, HOME_DEPARTMENT } from "@/lib/site"

export async function GET() {
  // Index XML : pages statiques + le sitemap du Maine-et-Loire (seul département du site)
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap/static.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap/${HOME_DEPARTMENT}.xml</loc>
  </sitemap>
</sitemapindex>`

  return new NextResponse(sitemapIndex, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  })
}
