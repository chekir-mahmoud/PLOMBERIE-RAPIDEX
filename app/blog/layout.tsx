import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Blog : conseils plomberie et chauffage | Plomberie Rapidex",
  description: "Nos conseils de plombier et chauffagiste : fuite d'eau, WC bouché, chauffe-eau, entretien de chaudière, pompe à chaleur, économies d'eau et d'énergie.",
  path: "/blog",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
