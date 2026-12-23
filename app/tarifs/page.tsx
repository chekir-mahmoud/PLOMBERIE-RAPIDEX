import { pageMetadata } from "@/lib/seo"
import BreadcrumbSchema from "@/components/breadcrumb-schema"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import TarifsClient from "./client"

export const metadata = pageMetadata({
  title: "Tarifs plombier et chauffagiste à Angers | Plomberie Rapidex",
  description: "Prix de nos dépannages de plomberie et de chauffage à Angers et en Maine-et-Loire : fuite, débouchage, chauffe-eau, chaudière. Devis gratuit avant travaux.",
  path: "/tarifs",
})

export default function TarifsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Tarifs", path: "/tarifs" }]} />
      <TarifsClient phoneConfig={DEFAULT_PHONE} />
    </>
  )
}
