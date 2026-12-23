import { ACTIVE_DEPARTMENTS, type DepartmentServiceConfig } from "./departments"
import { VALID_CITIES as MAINE_ET_LOIRE_CITIES } from "./city-config"


// Type pour les données de ville
export type CityData = { name: string; postalCode: string; population?: string }

// Villes du Maine-et-Loire (seul département du site)
function getRawCitiesByDepartment(departmentSlug: string): Record<string, any> {
  return departmentSlug.toLowerCase() === "maine-et-loire" ? MAINE_ET_LOIRE_CITIES : {}
}

// Villes du département, avec un code postal toujours renseigné
// (à défaut, le numéro du département : "49")
const normalizedCitiesCache = new Map<string, Record<string, CityData>>()

export function getCitiesByDepartment(departmentSlug: string): Record<string, CityData> {
  const key = departmentSlug.toLowerCase()
  const cached = normalizedCitiesCache.get(key)
  if (cached) return cached
  const raw = getRawCitiesByDepartment(key) ?? {}
  const deptCode = ACTIVE_DEPARTMENTS[key]?.postalCode ?? ""
  const cities: Record<string, CityData> = {}
  for (const [slug, city] of Object.entries(raw)) {
    cities[slug] = { ...city, postalCode: String(city?.postalCode ?? city?.postal ?? deptCode) }
  }
  normalizedCitiesCache.set(key, cities)
  return cities
}

export function getCityDataByDepartment(departmentSlug: string, citySlug: string): CityData | null {
  const cities = getCitiesByDepartment(departmentSlug)
  return cities[citySlug.toLowerCase()] || null
}

// Villes affichées dans le bloc « villes desservies » (48 max, noms seulement) :
// évite d'envoyer au navigateur la liste complète du département sur chaque page ville
export function getDisplayedDepartmentCities(departmentSlug: string): Record<string, { name: string }> {
  return Object.fromEntries(
    Object.entries(getCitiesByDepartment(departmentSlug)).slice(0, 48).map(([slug, city]) => [slug, { name: city.name }]),
  )
}

export { ACTIVE_DEPARTMENTS, type DepartmentServiceConfig } from "./departments"

// Fonction pour obtenir la config d'un département
export function getDepartmentConfig(departmentSlug: string): DepartmentServiceConfig | null {
  return ACTIVE_DEPARTMENTS[departmentSlug.toLowerCase()] || null
}

