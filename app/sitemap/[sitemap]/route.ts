import { NextResponse } from "next/server"
import { ACTIVE_DEPARTMENTS, getCitiesByDepartment } from "@/lib/service-config"
import { SOUS_SERVICES } from "@/lib/sous-services/plomberie"
import { articles } from "@/app/blog/data"
import { SITE_URL, servicePath, sousServicePath } from "@/lib/site"

const SOUS_SERVICE_SLUGS = SOUS_SERVICES.map((s) => s.slug)

type UrlEntry = { loc: string; priority: string; changefreq: string }

// Date de dernière modification du contenu, à changer seulement quand le contenu change vraiment.
// (Avec la date du jour, Google re-parcourt toutes les pages après chaque déploiement.)
const SITEMAP_LASTMOD = "2026-10-21"

function toXml(urls: UrlEntry[]): NextResponse {
  const today = SITEMAP_LASTMOD
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join("\n")}
</urlset>`

  return new NextResponse(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  })
}

// Sitemaps générés une seule fois au build (statique), au lieu d'une fonction à chaque requête
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return [{ sitemap: "static.xml" }, ...Object.keys(ACTIVE_DEPARTMENTS).map((slug) => ({ sitemap: `${slug}.xml` }))]
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ sitemap: string }> }
) {
  const { sitemap } = await params

  // ── Sitemap statique ────────────────────────────────────────────────────────
  if (sitemap === "static.xml") {
    const staticPages: [string, string, string][] = [
      ["/", "1.0", "daily"],
      ["/nos-services", "0.9", "weekly"],
      ["/tarifs", "0.8", "weekly"],
      ["/zone-intervention", "0.8", "weekly"],
      ["/a-propos", "0.6", "monthly"],
      ["/temoignages", "0.6", "weekly"],
      ["/foire-aux-questions", "0.6", "monthly"],
      ["/blog", "0.8", "daily"],
      ["/contact", "0.7", "monthly"],
      ["/mentions-legales", "0.3", "yearly"],
      ["/politique-confidentialite", "0.3", "yearly"],
      ["/cgv", "0.3", "yearly"],
      ["/cgu", "0.3", "yearly"],
      ["/cookies", "0.3", "yearly"],
    ]
    const urls: UrlEntry[] = [
      ...staticPages.map(([path, priority, changefreq]) => ({
        loc: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`,
        priority,
        changefreq,
      })),
      ...SOUS_SERVICES.map((ss) => ({
        loc: `${SITE_URL}${servicePath(ss.slug)}`,
        priority: "0.8",
        changefreq: "monthly",
      })),
      ...articles.map((article) => ({
        loc: `${SITE_URL}/blog/${article.slug}`,
        priority: "0.6",
        changefreq: "monthly",
      })),
    ]
    return toXml(urls)
  }

  // ── Sitemap par département ─────────────────────────────────────────────────
  const departmentSlug = sitemap.replace(".xml", "")
  if (!ACTIVE_DEPARTMENTS[departmentSlug]) {
    return new NextResponse("Not Found", { status: 404 })
  }

  // Pas de page département ni de page ville seule : seulement les prestations de chaque ville
  const urls: UrlEntry[] = Object.keys(getCitiesByDepartment(departmentSlug) ?? {}).flatMap((citySlug) =>
    SOUS_SERVICE_SLUGS.map((ssSlug) => ({
      loc: `${SITE_URL}${sousServicePath(departmentSlug, citySlug, ssSlug)}`,
      priority: "0.90",
      changefreq: "daily",
    })),
  )

  return toXml(urls)
}
