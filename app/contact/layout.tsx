import type React from "react"
import { pageMetadata } from "@/lib/seo"
import BreadcrumbSchema from "@/components/breadcrumb-schema"

export const metadata = pageMetadata({
  title: "Contact et devis gratuit | Plomberie Rapidex",
  description: "Contactez Plomberie Rapidex par téléphone, WhatsApp ou formulaire : plombier et chauffagiste à Angers, 24h/24 et 7j/7. Devis gratuit et rappel rapide.",
  path: "/contact",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", path: "/contact" }]} />
      {children}
    </>
  )
}
