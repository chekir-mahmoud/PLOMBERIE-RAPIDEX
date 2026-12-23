// Section « Pourquoi nous choisir ? » (6 engagements), partagée.
// variant "home" : 3 cartes côte à côte (photo, vague, engagements « activés »), accueil uniquement
import Image from "next/image"
import { BadgeCheck, CheckCircle2, Clock, FileText, ShieldCheck, Users, Zap, type LucideIcon } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

const ENGAGEMENTS = [
  {
    Icon: FileText,
    title: "Devis gratuit et sans engagement",
    text: "Diagnostic clair et devis détaillé : vous connaissez le prix avant toute intervention.",
  },
  {
    Icon: Clock,
    title: "Dépannage d'urgence 24h/24 et 7j/7",
    text: "Fuite d'eau, WC bouché ou chaudière en panne : intervention rapide, y compris le week-end.",
  },
  {
    Icon: CheckCircle2,
    title: "Toutes marques",
    text: "Saunier Duval, Frisquet, De Dietrich, Atlantic, Grohe… chaudières, chauffe-eau, pompes à chaleur et sanitaires.",
  },
  {
    Icon: BadgeCheck,
    title: "Pièces de qualité",
    text: "Robinetterie, raccords et pièces de chaudière de marque, adaptés à votre installation.",
  },
  {
    Icon: Users,
    title: "Plombiers qualifiés",
    text: "Des plombiers et chauffagistes expérimentés, assurés et formés aux dernières technologies.",
  },
  {
    Icon: ShieldCheck,
    title: "Pièces et main-d'œuvre garanties",
    text: "Intervention assurée et garantie, avec un suivi personnalisé après réparation.",
  },
]

// Accueil : les 6 engagements répartis dans 3 cartes (index dans ENGAGEMENTS).
type Carte = {
  titre: string
  sousTitre: string
  image: string
  Badge: LucideIcon
  engagements: number[]
}

const CARTES: Carte[] = [
  {
    titre: "Rapides",
    sousTitre: "…même le week-end",
    image: "/images/plomberie/urgence-plomberie.webp",
    Badge: Zap,
    engagements: [1, 4],
  },
  {
    titre: "Zéro surprise",
    sousTitre: "…sur le prix comme sur le résultat",
    image: "/images/plomberie/chauffagiste-intervention-chauffage.webp",
    Badge: ShieldCheck,
    engagements: [0, 5],
  },
  {
    titre: "Toutes marques",
    sousTitre: "…et des pièces de qualité",
    image: "/images/plomberie/robinetterie-mitigeur.webp",
    Badge: BadgeCheck,
    engagements: [2, 3],
  },
]

export default function WhyChooseUsSection({
  className = "bg-white",
  padding = "py-10 md:py-14",
  variant = "default",
}: {
  className?: string
  padding?: string
  variant?: "default" | "home"
}) {
  if (variant === "home") {
    return (
      <section className={`overflow-hidden bg-white ${padding}`} id="why-choose-us">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-12 max-w-6xl text-center">
            <SectionEyebrow>Nos engagements</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Pourquoi nous choisir ?</h2>
            <p className="text-lg text-balance text-gray-600 lg:whitespace-nowrap">
              Un service professionnel et transparent, du diagnostic à la remise en service de votre installation.
            </p>
          </div>

          {/* 3 cartes côte à côte, même taille */}
          <div className="apparition mx-auto grid max-w-6xl items-stretch gap-6 md:grid-cols-3">
            {CARTES.map((carte) => (
              <CarteEngagement key={carte.titre} carte={carte} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={`${className} ${padding}`} id="why-choose-us">
      <div
        className="container mx-auto px-4 md:px-8"
      >
        <div className="max-w-7xl mx-auto mb-12">
          <SectionEyebrow>Nos engagements</SectionEyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-(--brand-primary) mb-3">
            Pourquoi nous choisir ?
          </h2>
          <p className="text-gray-600 text-lg lg:whitespace-nowrap">
            Un service professionnel et transparent, du diagnostic à la remise en service de votre installation.
          </p>
        </div>

        <ul className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {ENGAGEMENTS.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg">
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary)">
                <Icon className="h-6 w-6 text-(--brand-accent)" aria-hidden="true" />
              </span>
              <div>
                <h3 className="mb-1 text-lg font-bold text-(--brand-primary)">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Carte d'engagements (accueil) : photo + vague, titre, 2 engagements « activés »
function CarteEngagement({ carte }: { carte: Carte }) {
  const { Badge } = carte

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-black/5 transition-transform duration-500 hover:-translate-y-1">
      {/* Photo, vague blanche et pastille d'icône posée sur la vague */}
      <div className="relative h-44">
        <Image src={carte.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
        <svg className="absolute -bottom-px left-0 h-12 w-full text-white" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 48 L0 34 Q 120 2 230 20 T 400 10 L400 48 Z" fill="currentColor" />
        </svg>
        <span
          className="absolute right-5 -bottom-5 flex h-16 w-16 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent) ring-4 ring-white"
          aria-hidden="true"
        >
          <Badge className="h-7 w-7" />
        </span>
      </div>

      <div className="px-6 pt-2 pb-5">
        <h3 className="pr-16 text-2xl font-bold text-(--brand-primary)">{carte.titre}</h3>
        <p className="text-gray-500">{carte.sousTitre}</p>
      </div>

      {/* Engagements « activés » : interrupteurs décoratifs, toujours allumés */}
      <ul className="mx-4 mt-auto mb-4 divide-y divide-gray-100 rounded-2xl bg-white shadow-md ring-1 ring-black/5">
        {carte.engagements.map((index) => {
          const { Icon, title, text } = ENGAGEMENTS[index]
          return (
            <li key={title} className="flex items-center gap-3 p-3">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-accent)/20 text-(--brand-primary)">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-(--brand-primary)">{title}</p>
                <p className="text-xs leading-snug text-gray-500">{text}</p>
              </div>
              <span className="relative h-6 w-11 flex-shrink-0 rounded-full bg-(--brand-accent)" aria-hidden="true">
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-white shadow" />
              </span>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
