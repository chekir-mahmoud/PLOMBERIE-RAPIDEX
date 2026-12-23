import type React from "react"
import { pageMetadata } from "@/lib/seo"
import BreadcrumbSchema from "@/components/breadcrumb-schema"

export const metadata = pageMetadata({
  title: "FAQ plomberie et chauffage : prix, urgence, chaudière | Plomberie Rapidex",
  description: "Toutes les réponses sur nos interventions de plomberie et de chauffage à Angers : devis, tarifs, délais, urgences, chaudière, chauffe-eau, paiement et garanties.",
  path: "/foire-aux-questions",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Questions fréquentes", path: "/foire-aux-questions" }]} />
      {children}
    </>
  )
}
