import type React from "react"
import { pageMetadata } from "@/lib/seo"
import BreadcrumbSchema from "@/components/breadcrumb-schema"

export const metadata = pageMetadata({
  title: "À propos : plombier chauffagiste à Angers | Plomberie Rapidex",
  description: "Plomberie Rapidex, plombier chauffagiste à Angers et en Maine-et-Loire : notre équipe, nos engagements et notre façon de travailler. Devis gratuit.",
  path: "/a-propos",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "À propos", path: "/a-propos" }]} />
      {children}
    </>
  )
}
