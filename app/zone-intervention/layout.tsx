import type React from "react"
import { pageMetadata } from "@/lib/seo"
import BreadcrumbSchema from "@/components/breadcrumb-schema"

export const metadata = pageMetadata({
  title: "Zone d'intervention : Angers et Maine-et-Loire | Plomberie Rapidex",
  description: "Plombier et chauffagiste à Angers et dans tout le Maine-et-Loire, 24h/24 et 7j/7 : découvrez les communes desservies, de Cholet à Saumur.",
  path: "/zone-intervention",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Zone d'intervention", path: "/zone-intervention" }]} />
      {children}
    </>
  )
}
