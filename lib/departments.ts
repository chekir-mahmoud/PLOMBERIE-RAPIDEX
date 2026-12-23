// Département du site (sans les villes) : utilisable côté client
export interface DepartmentServiceConfig {
  slug: string
  name: string
  displayName: string // "en Maine-et-Loire"
  postalCode: string
}

// Site consacré au Maine-et-Loire uniquement (Angers et son département)
export const ACTIVE_DEPARTMENTS: Record<string, DepartmentServiceConfig> = {
  "maine-et-loire": {
    slug: "maine-et-loire",
    name: "Maine-et-Loire",
    displayName: "en Maine-et-Loire",
    postalCode: "49",
  },
}
