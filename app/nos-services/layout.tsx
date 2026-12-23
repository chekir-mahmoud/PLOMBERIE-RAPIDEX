import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Nos services de plomberie et de chauffage | Plomberie Rapidex",
  description: "Nos services de plomberie et de chauffage à Angers et en Maine-et-Loire : dépannage, recherche de fuite, débouchage, chauffe-eau, chaudière. Devis gratuit.",
  path: "/nos-services",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
