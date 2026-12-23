// Hero de l'accueil, partagé avec les pages ville : logo, titre centré, accroche, 2 boutons et les 4 métiers en cartes.
// Seuls le titre, la photo de fond et les liens des cartes changent d'une page à l'autre.
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, FileText, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HOME_CATEGORIES, type HomeCategory } from "@/lib/home-categories"
import { BRAND_NAME, LOGO_HEIGHT, LOGO_WHITE_PATH, LOGO_WIDTH } from "@/lib/site"

export default function HomeHero({
  title,
  ariaLabel,
  image = "/images/plomberie/plombier-tuyauterie-cuivre.webp",
  phoneConfig,
  onQuote,
  categoryHref = (c) => c.href,
  titleSize = "lg:text-6xl",
}: {
  title: ReactNode
  // Taille du titre sur ordinateur (les pages ville, aux titres plus longs, l'affichent un peu plus petit)
  titleSize?: string
  ariaLabel: string
  image?: string
  phoneConfig: { tel: string; display: string }
  onQuote: () => void
  // Lien de chaque carte (les pages ville pointent vers leurs propres pages prestation)
  categoryHref?: (c: HomeCategory) => string
}) {
  return (
    <section aria-label={ariaLabel} className="relative isolate overflow-hidden bg-(--brand-primary) text-white" id="hero">
      <Image src={image} alt="" aria-hidden="true" fill priority sizes="100vw" className="-z-10 object-cover object-center opacity-50" />
      {/* Voile plus sombre en haut (menu, titre) et en bas (cartes), plus léger au milieu */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-primary)_95%,transparent)_0%,color-mix(in_srgb,var(--brand-primary)_78%,transparent)_50%,color-mix(in_srgb,var(--brand-primary)_95%,transparent)_100%)]" />

      {/* Logo aligné en haut avec le bouton menu (centré, le bouton est à droite : pas de chevauchement) */}
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-12 pb-14 text-center md:px-8 md:pt-10 md:pb-20">
        <Link href="/" className="mb-10 hidden md:inline-flex">
          {/* Version blanche du logo (marine passé en blanc) pour le fond sombre */}
          <Image
            src={LOGO_WHITE_PATH}
            alt={BRAND_NAME}
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            priority
            sizes="(min-width: 768px) 355px, 265px"
            className="h-[60px] w-auto md:h-20"
            style={{ width: "auto" }}
          />
        </Link>
        {/* Zone large : les titres des pages ville (« … à Angers et dans tout le Maine-et-Loire. ») tiennent sur 2 lignes sur ordinateur */}
        <h1 className={`max-w-6xl text-3xl font-bold leading-tight text-balance text-white md:text-5xl ${titleSize}`}>{title}</h1>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 md:text-sm">
          Intervention 24h/24 et 7j/7 · Devis gratuit · Travaux garantis
        </p>

        <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Button
            size="lg"
            className="h-12 w-full justify-center rounded-full border-2 border-(--brand-accent) bg-(--brand-accent) px-6 text-base font-bold sm:w-64 text-(--brand-on-accent) transition-colors duration-300 hover:border-white hover:bg-white hover:text-(--brand-primary)"
            onClick={onQuote}
          >
            <FileText className="size-5" aria-hidden="true" />
            Demander un devis
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 w-full justify-center rounded-full border-2 border-white/40 bg-transparent px-6 text-base font-bold sm:w-64 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-(--brand-primary)"
          >
            <a href={`tel:${phoneConfig.tel}`}>
              <Phone className="size-5" aria-hidden="true" />
              {phoneConfig.display}
            </a>
          </Button>
        </div>

        {/* Les 4 métiers en cartes */}
        <ul className="mt-10 grid w-full grid-cols-2 gap-3 text-left md:mt-14 lg:grid-cols-4 lg:gap-5">
          {HOME_CATEGORIES.map((c) => (
            <li key={c.label}>
              <Link
                href={categoryHref(c)}
                className="group grid h-full grid-rows-2 rounded-2xl bg-white/90 p-2 text-(--brand-primary) shadow-lg ring-1 ring-white/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white md:flex md:flex-col"
              >
                {/* Mobile : deux rangées égales, moitié image / moitié texte. Tablette et ordinateur : image au format fixe */}
                <div className="relative min-h-0 overflow-hidden rounded-xl md:aspect-[3/1] lg:aspect-[2/1]">
                  <Image
                    src={c.image}
                    alt={c.label}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2 pt-2 pb-1">
                  <p className="flex items-center justify-between gap-2 text-sm font-bold md:text-base">
                    {c.label}
                    <ChevronRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                  {/* Texte complet (coupé à 4 lignes seulement sur mobile, où les cartes sont étroites) */}
                  <p className="mt-1 line-clamp-4 text-xs leading-snug text-gray-700 md:line-clamp-none">{c.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
