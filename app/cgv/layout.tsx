import type React from "react"
import { pageMetadata } from "@/lib/seo"
import BreadcrumbSchema from "@/components/breadcrumb-schema"

export const metadata = pageMetadata({
  title: "Conditions générales de vente | Plomberie Rapidex",
  description: "Conditions générales de vente de Plomberie Rapidex : devis, commande, paiement, droit de rétractation, garanties et réclamations.",
  path: "/cgv",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "CGV", path: "/cgv" }]} />
      {children}
    </>
  )
}
