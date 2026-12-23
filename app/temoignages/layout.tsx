import type React from "react"
import { pageMetadata } from "@/lib/seo"
import BreadcrumbSchema from "@/components/breadcrumb-schema"

export const metadata = pageMetadata({
  title: "Avis clients : plombier à Angers | Plomberie Rapidex",
  description: "Les avis de nos clients et exemples d'interventions de plomberie et de chauffage à Angers et dans tout le Maine-et-Loire.",
  path: "/temoignages",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Avis clients", path: "/temoignages" }]} />
      {children}
    </>
  )
}
