import type { Metadata } from "next"
import CopierClient from "./client"

// Page ouverte depuis le bouton « Copier la demande » de l'email de devis (jamais indexée)
export const metadata: Metadata = {
  title: "Copier la demande",
  robots: { index: false, follow: false },
}

export default function CopierPage() {
  return <CopierClient />
}
