// Section « Nos marques » (accueil) : bande de logos de marques qui défile vers la gauche (en pause au survol)
import Image from "next/image"
import { PackageCheck, Truck, Wrench } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

// Marques de chaudières, chauffe-eau, pompes à chaleur et sanitaires sur lesquelles nous intervenons.
// Les marques françaises les plus courantes d'abord, puis les grandes marques étrangères.
// Logos dans public/images/marques-plomberie (largeur et hauteur réelles du fichier)
const MARQUES = [
  { nom: "Saunier Duval", logo: "saunier-duval", w: 294, h: 160 },
  { nom: "Frisquet", logo: "frisquet", w: 640, h: 100 },
  { nom: "De Dietrich", logo: "de-dietrich", w: 640, h: 133 },
  { nom: "Atlantic", logo: "atlantic", w: 640, h: 148 },
  { nom: "ELM Leblanc", logo: "elm-leblanc", w: 640, h: 154 },
  { nom: "Chaffoteaux", logo: "chaffoteaux", w: 640, h: 119 },
  { nom: "Thermor", logo: "thermor", w: 603, h: 160 },
  { nom: "Jacob Delafon", logo: "jacob-delafon", w: 475, h: 160 },
  { nom: "Viessmann", logo: "viessmann", w: 640, h: 137 },
  { nom: "Vaillant", logo: "vaillant", w: 609, h: 160 },
  { nom: "Daikin", logo: "daikin", w: 640, h: 135 },
  { nom: "Grohe", logo: "grohe", w: 265, h: 160 },
  { nom: "Geberit", logo: "geberit", w: 640, h: 88 },
  { nom: "Hansgrohe", logo: "hansgrohe", w: 640, h: 98 },
]

// « Toutes marques, tous modèles » découpé en 3 engagements courts
const ENGAGEMENTS_PIECES = [
  { Icon: PackageCheck, title: "Toutes marques, tous modèles", desc: "Chaudière, chauffe-eau, robinetterie : toutes les marques." },
  { Icon: Truck, title: "Pièce commandée sous 24h", desc: "Si elle n'est pas en stock, nous la commandons." },
  { Icon: Wrench, title: "On revient finir le travail", desc: "Le plombier repasse pour terminer la réparation." },
]

export default function BrandsSection({ className = "bg-white", padding = "py-10 md:py-14" }: { className?: string; padding?: string }) {
  return (
    <section className={`${className} ${padding}`} id="marques" aria-labelledby="marques-titre">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* En-tête centré, comme « Nos prestations » */}
          <div className="mx-auto mb-10 max-w-6xl text-center">
            <SectionEyebrow>Nos marques</SectionEyebrow>
            <h2 id="marques-titre" className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Dépannage et entretien toutes marques</h2>
            <p className="text-lg text-balance text-gray-600 lg:whitespace-nowrap">
              Chaudières, chauffe-eau, pompes à chaleur et sanitaires : nous intervenons sur toutes les marques.
            </p>
          </div>

          {/* Bande de marques (la liste est doublée pour un défilement continu) */}
          <div className="group/bande relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className="flex w-max animate-[defilement-marques_40s_linear_infinite] group-hover/bande:[animation-play-state:paused] motion-reduce:animate-none">
              {[...MARQUES, ...MARQUES].map((m, i) => (
                <li
                  key={`${m.nom}-${i}`}
                  aria-hidden={i >= MARQUES.length}
                  className="mr-4 flex h-20 w-40 flex-shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 transition-colors duration-300 hover:border-(--brand-primary) md:mr-5 md:h-24 md:w-48 md:px-6"
                >
                  <Image
                    src={`/images/marques-plomberie/${m.logo}.webp`}
                    alt={i >= MARQUES.length ? "" : m.nom}
                    width={m.w}
                    height={m.h}
                    sizes="160px"
                    className="max-h-10 w-auto max-w-full object-contain md:max-h-12"
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Les 3 engagements pièces, côte à côte (même style d'icône que la frise « Comment ça marche ? ») */}
          <ul className="mx-auto mt-8 grid max-w-6xl divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {ENGAGEMENTS_PIECES.map(({ Icon, title, desc }) => (
              <li key={title} className="flex items-center gap-4 p-5 md:p-6">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent)">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-(--brand-primary)">{title}</p>
                  <p className="text-sm leading-snug text-gray-600">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
