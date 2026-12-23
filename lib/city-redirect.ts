import { permanentRedirect } from "next/navigation"
import { sousServicePath } from "@/lib/site"
import { getCitiesByDepartment } from "@/lib/service-config"

// Récupère les anciennes URL de villes qui renvoyaient une 404 (ville renommée) :
// /plomberie/saint-barthelemy-d-anjou-49 -> /plomberie/saint-barthelemy-d-anjou
// La redirection n'a lieu que si une seule ville correspond, sinon la page reste en 404.

const slugify = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")

// Identifiants qu'on accepte pour une ville : sa clé, sa clé avec "-" au lieu de "_", et son nom
const aliasesOf = (key: string, name?: string) => {
  const set = new Set([key, key.replace(/_/g, "-")])
  if (name) set.add(slugify(name))
  return set
}

function findCity(departmentSlug: string, citySlug: string): string | null {
  const wanted = slugify(citySlug)
  const matches = Object.entries(getCitiesByDepartment(departmentSlug) ?? {}).filter(([key, data]) => aliasesOf(key, data?.name).has(wanted))
  return matches.length === 1 ? matches[0][0] : null
}

/** À appeler quand la ville est introuvable, juste avant notFound(). */
export function redirectToKnownCity(departmentSlug: string, citySlug: string, sousServiceSlug: string) {
  const ville = findCity(departmentSlug, citySlug)
  if (ville && ville !== citySlug) {
    permanentRedirect(sousServicePath(departmentSlug, ville, sousServiceSlug))
  }
}
