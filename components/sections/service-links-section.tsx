// « Nos autres prestations », en bas de chaque page prestation (générale ou ville) :
// les 6 services principaux (les mêmes que dans le pied de page), sauf celui de la page affichée.
// Les liens restent à la même échelle (page générale ou ville) grâce à hrefFor.
import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

const PRESTATIONS: { slug: string; label: string; desc: string; image: string }[] = [
  {
    slug: "depannage-plomberie",
    label: "Plomberie",
    desc: "Fuite d'eau, robinetterie, chasse d'eau, tuyauterie : intervention 24h/24 et 7j/7.",
    image: "/images/plomberie/urgence-plomberie.webp",
  },
  {
    slug: "depannage-chauffage",
    label: "Chauffage",
    desc: "Chaudière en panne, radiateurs froids, perte de pression : toutes marques.",
    image: "/images/plomberie/depannage-chaudiere-en-panne.webp",
  },
  {
    slug: "recherche-fuite-eau",
    label: "Recherche de fuite",
    desc: "Détection non destructive et rapport pour l'assurance en cas de dégât des eaux.",
    image: "/images/plomberie/fuite-eau-canalisation.webp",
  },
  {
    slug: "debouchage-canalisation",
    label: "Débouchage de canalisation",
    desc: "WC, évier, douche, colonne : furet, hydrocurage et inspection caméra.",
    image: "/images/plomberie/debouchage-canalisation.webp",
  },
  {
    slug: "installation-sanitaire",
    label: "Installation sanitaire",
    desc: "WC, douche, baignoire, lavabo et rénovation de salle de bain.",
    image: "/images/plomberie/renovation-salle-de-bain.webp",
  },
  {
    slug: "depannage-urgence",
    label: "Dépannage d'urgence",
    desc: "Fuite, dégât des eaux, WC bouché, plus de chauffage : 24h/24 et 7j/7.",
    image: "/images/plomberie/plombier-intervention.webp",
  },
]

export default function ServiceLinksSection({
  currentSlug,
  hrefFor,
  zone,
}: {
  currentSlug: string
  hrefFor: (slug: string) => string
  // « à Angers », « en Maine-et-Loire »… (vide sur la page générale)
  zone?: string
}) {
  const shown = PRESTATIONS.filter((s) => s.slug !== currentSlug)
  return (
    <section className="bg-white py-12 md:py-16" id="autres-prestations">
      <div className="container mx-auto px-4 md:px-8">
        <div className="apparition mx-auto mb-10 max-w-3xl text-center">
          <SectionEyebrow>Nos métiers</SectionEyebrow>
          <h2 className="text-3xl font-bold text-(--brand-primary) md:text-4xl">
            Nos autres prestations{zone ? ` ${zone}` : ""}
          </h2>
        </div>
        <ul className={`mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 md:gap-5 ${shown.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-3"}`}>
          {shown.map((s) => (
            <li key={s.slug} className="apparition">
              <Link
                href={hrefFor(s.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-(--brand-primary) text-white transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image src={s.image} alt={s.label} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold leading-snug text-white">{s.label}</h3>
                  <p className="mt-2 mb-4 text-sm leading-relaxed text-slate-300">{s.desc}</p>
                  <span className="mt-auto flex items-center justify-between gap-4 border-t border-white/15 pt-4">
                    <span className="font-bold text-white">Découvrir</span>
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-accent) text-(--brand-on-accent) transition-transform duration-300 group-hover:translate-x-1">
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
