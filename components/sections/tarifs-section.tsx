// Section « Combien coûte l'intervention d'un plombier ? » (tarifs généraux), partagée par l'accueil et les pages générales.
// variant "home" : tableau de prix en 3 colonnes, dépannage mis en avant au centre (accueil uniquement)
// TarifsPrestation : même design que l'accueil, avec les tarifs propres à une prestation (pages prestation et ville)
// variant "categories" : 4 cartes, une par métier, avec le détail des prix (page Tarifs)
import { Check, Droplets, Flame, Search, Wrench, type LucideIcon } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"
import { TARIFS_PRESTATIONS, type Grille, type Ligne } from "@/lib/tarifs-prestations"

// apartir : prix le plus bas de la grille, affiché en grand sur l'accueil
const GRILLES: Grille[] = [
  {
    title: "Dépannage de plomberie",
    intro: "Pour une fuite, un bouchon ou une panne.",
    apartir: "69 €",
    rows: [
      { label: "Déplacement et diagnostic", prix: "dès 69 €" },
      { label: "Réparation de fuite d'eau", prix: "dès 99 €" },
      { label: "Débouchage WC, évier, douche", prix: "dès 89 €" },
      { label: "Robinet ou mitigeur", sous: "pose", prix: "dès 89 €" },
      { label: "Mécanisme de chasse d'eau", prix: "dès 79 €" },
    ],
    note: "Prix selon la panne, les pièces et l'accès.",
  },
  {
    title: "Chauffage et chaudière",
    intro: "Pour remettre en route ou entretenir votre chauffage.",
    apartir: "79 €",
    rows: [
      { label: "Dépannage de chaudière", sous: "hors pièces", prix: "dès 99 €" },
      { label: "Entretien chaudière gaz", prix: "dès 119 €" },
      { label: "Entretien chaudière fioul", prix: "dès 169 €" },
      { label: "Purge et mise en pression", prix: "dès 79 €" },
      { label: "Désembouage du circuit", prix: "dès 490 €" },
    ],
    note: "Prix selon la marque, le modèle et les pièces.",
  },
  {
    title: "Eau chaude, fuites et installations",
    intro: "Pour équiper ou rénover votre logement.",
    apartir: "99 €",
    rows: [
      { label: "Dépannage de chauffe-eau", prix: "dès 99 €" },
      { label: "Chauffe-eau 200 L posé", prix: "dès 890 €" },
      { label: "Recherche de fuite non destructive", prix: "dès 290 €" },
      { label: "Pose de WC", sous: "hors fourniture", prix: "dès 190 €" },
      { label: "Pompe à chaleur", prix: "sur devis" },
    ],
    note: "Prix selon la capacité, le matériel et la pose.",
  },
]

// Tarifs détaillés par métier (page Tarifs) : une carte et une icône par métier
const CATEGORIES: { title: string; Icon: LucideIcon; apartir: string; rows: Ligne[]; note: string }[] = [
  {
    title: "Plomberie",
    Icon: Wrench,
    apartir: "69 €",
    rows: [
      { label: "Déplacement et diagnostic", prix: "dès 69 €" },
      { label: "Mécanisme de chasse d'eau", prix: "dès 79 €" },
      { label: "Robinet ou mitigeur", prix: "dès 89 €" },
      { label: "Réparation de fuite d'eau", prix: "dès 99 €" },
      { label: "Groupe de sécurité", prix: "dès 119 €" },
      { label: "Chauffe-eau 200 L posé", prix: "dès 890 €" },
    ],
    note: "Prix selon la panne, les pièces et l'accès.",
  },
  {
    title: "Chauffage",
    Icon: Flame,
    apartir: "79 €",
    rows: [
      { label: "Purge et mise en pression", prix: "dès 79 €" },
      { label: "Dépannage de chaudière", prix: "dès 99 €" },
      { label: "Entretien chaudière gaz", prix: "dès 119 €" },
      { label: "Entretien pompe à chaleur", prix: "dès 149 €" },
      { label: "Remplacement de circulateur", prix: "dès 290 €" },
      { label: "Désembouage du circuit", prix: "dès 490 €" },
    ],
    note: "Prix hors pièces, selon la marque et le modèle.",
  },
  {
    title: "Recherche de fuite",
    Icon: Search,
    apartir: "149 €",
    rows: [
      { label: "Recherche de fuite simple", prix: "dès 149 €" },
      { label: "Inspection caméra", prix: "dès 190 €" },
      { label: "Recherche non destructive", prix: "dès 290 €" },
      { label: "Fuite sur plancher chauffant", prix: "sur devis" },
      { label: "Rapport pour l'assurance", prix: "inclus" },
    ],
    note: "Prix selon la méthode de détection et l'accès.",
  },
  {
    title: "Débouchage",
    Icon: Droplets,
    apartir: "89 €",
    rows: [
      { label: "WC, évier, lavabo ou douche", prix: "dès 89 €" },
      { label: "Sanibroyeur", prix: "dès 129 €" },
      { label: "Furet électrique", prix: "dès 149 €" },
      { label: "Hydrocurage haute pression", prix: "dès 190 €" },
      { label: "Colonne ou regard extérieur", prix: "sur devis" },
    ],
    note: "Prix selon l'emplacement et l'importance du bouchon.",
  },
]

const MENTION_PRIX =
  "Prix indicatifs TTC. Le tarif définitif dépend de la panne, des pièces et de l'accès. Devis gratuit et sans engagement avant toute intervention."

export default function TarifsSection({
  place,
  className = "bg-white",
  padding = "py-14 md:py-20",
  variant = "default",
}: {
  place: string
  className?: string
  padding?: string
  variant?: "default" | "home" | "categories"
}) {
  if (variant === "categories") {
    return (
      <section className={`${className} ${padding}`} id="pricing-tarifs">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-12 max-w-3xl text-center">
            <SectionEyebrow>Nos tarifs</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Nos prix par métier {place}</h2>
            <p className="text-lg text-balance text-gray-600">
              Plomberie, chauffage, recherche de fuite et débouchage : des tarifs clairs, annoncés avant toute intervention.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            {CATEGORIES.map(({ title, Icon, apartir, rows, note }) => (
              <article key={title} className="apparition flex flex-col rounded-3xl border-2 border-gray-200 bg-white p-7 transition-shadow duration-300 hover:shadow-xl md:p-8">
                {/* En-tête : icône animée dans un cercle marine, titre et prix « à partir de » */}
                <div className="flex items-center gap-4">
                  <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent)">
                    <Icon className="icone-vivante h-8 w-8" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold text-(--brand-primary)">{title}</h3>
                    <p className="mt-0.5 flex items-baseline gap-2">
                      <span className="text-sm text-gray-500">à partir de</span>
                      <span className="text-3xl font-bold tracking-tight text-(--brand-primary)">{apartir}</span>
                    </p>
                  </div>
                </div>

                <span className="mt-5 block h-1 w-14 rounded-full bg-(--brand-accent)" aria-hidden="true" />

                <dl className="mt-4 flex-1 divide-y divide-gray-100">
                  {rows.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="flex items-baseline gap-2 text-sm text-gray-700 md:text-base">
                        <Check className="relative top-0.5 h-4 w-4 flex-shrink-0 text-(--brand-primary)" strokeWidth={3} aria-hidden="true" />
                        {row.label}
                      </dt>
                      <dd className="whitespace-nowrap text-right font-bold text-(--brand-primary)">{row.prix}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 rounded-2xl bg-gray-50 p-4 text-center text-xs leading-relaxed text-gray-500">{note}</p>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-4xl text-center text-xs text-gray-500">{MENTION_PRIX}</p>
        </div>
      </section>
    )
  }

  if (variant === "home") {
    return (
      <section className={`${className} ${padding}`} id="pricing-tarifs">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-12 max-w-6xl text-center">
            <SectionEyebrow>Nos tarifs</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl lg:whitespace-nowrap">
              Combien coûte un plombier {place} ?
            </h2>
            <p className="text-lg text-balance text-gray-600 lg:whitespace-nowrap">
              Des tarifs clairs et sans surprise, selon la panne, les pièces à remplacer ou votre projet.
            </p>
          </div>

          <CartesTarifs grilles={GRILLES} badge="Urgence 24h/24" />

          <p className="mx-auto mt-10 max-w-4xl text-center text-xs text-gray-500">{MENTION_PRIX}</p>
        </div>
      </section>
    )
  }

  return (
    <section className={`${className} ${padding}`} id="pricing-tarifs">
      <div
        className="container mx-auto px-4 md:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <SectionEyebrow>Nos tarifs</SectionEyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-(--brand-primary) mb-3">
              Combien coûte un plombier {place} ?
            </h2>
            <p className="text-gray-600 text-lg lg:whitespace-nowrap">
              Des tarifs clairs et sans surprise, selon la panne, les pièces à remplacer ou votre projet.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 md:gap-6">
            {GRILLES.map((grille) => (
              <article key={grille.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 md:p-7 transition-shadow duration-300 hover:shadow-xl">
                <h3 className="text-xl font-bold text-(--brand-primary)">{grille.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{grille.intro}</p>
                <div className="my-5 h-1 w-10 rounded-full bg-(--brand-accent)" aria-hidden="true" />
                <dl className="flex-1 divide-y divide-gray-100">
                  {grille.rows.map((row) => (
                    <div key={`${row.label}-${row.sous ?? ""}`} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-sm font-medium text-gray-700">
                        {row.label}
                        {row.sous && <span className="ml-1.5 text-xs font-normal text-gray-500">({row.sous})</span>}
                      </dt>
                      <dd className="text-right font-bold text-(--brand-primary) whitespace-nowrap">{row.prix}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 rounded-xl bg-gray-50 p-4 text-center text-xs leading-relaxed text-gray-500">{grille.note}</p>
              </article>
            ))}
          </div>

          <p className="mt-8 mx-auto max-w-4xl text-center text-xs text-gray-500">{MENTION_PRIX}</p>
        </div>
      </div>
    </section>
  )
}

// 3 cartes de prix : la 1re grille est mise en avant (marine, au centre), avec son étiquette
function CartesTarifs({ grilles, badge }: { grilles: Grille[]; badge: string }) {
  return (
    <div className="apparition mx-auto grid max-w-7xl items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
      {grilles.map((grille, i) => {
        // La 1re grille est mise en avant, au centre sur ordinateur comme sur mobile
        const vedette = i === 0
        const surDevis = grille.apartir === "Sur devis"
        return (
          <article
            key={grille.title}
            className={`relative flex flex-col rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 md:p-8 ${
              vedette
                ? "order-2 bg-(--brand-primary) text-white shadow-2xl lg:-my-4 lg:py-12"
                : `border border-gray-200 bg-white ${i === 1 ? "order-1" : "order-3"}`
            }`}
          >
            {vedette && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-(--brand-accent) px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-(--brand-on-accent)">
                {badge}
              </span>
            )}
            {/* En-tête de carte centré : titre, intro, prix « à partir de » */}
            <h3 className={`text-center text-xl font-bold ${vedette ? "text-white" : "text-(--brand-primary)"}`}>{grille.title}</h3>
            <p className={`mt-1 text-center text-sm ${vedette ? "text-slate-300" : "text-gray-500"}`}>{grille.intro}</p>

            <p className="mt-6 flex items-baseline justify-center gap-2">
              {surDevis ? null : <span className={`text-sm ${vedette ? "text-slate-300" : "text-gray-500"}`}>à partir de</span>}
              <span className={`${surDevis ? "text-4xl leading-12" : "text-5xl"} font-bold tracking-tight ${vedette ? "text-(--brand-accent)" : "text-(--brand-primary)"}`}>{grille.apartir}</span>
            </p>

            <dl className={`mt-6 flex-1 divide-y border-t ${vedette ? "divide-white/10 border-white/10" : "divide-gray-100 border-gray-100"}`}>
              {grille.rows.map((row) => (
                <div key={`${row.label}-${row.sous ?? ""}`} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className={`flex items-baseline gap-2 text-sm ${vedette ? "text-slate-200" : "text-gray-700"}`}>
                    <Check className="relative top-0.5 h-4 w-4 flex-shrink-0 text-(--brand-accent)" strokeWidth={3} aria-hidden="true" />
                    <span>
                      {row.label}
                      {row.sous && <span className={`ml-1.5 text-xs ${vedette ? "text-slate-400" : "text-gray-500"}`}>({row.sous})</span>}
                    </span>
                  </dt>
                  <dd className={`whitespace-nowrap text-right text-sm font-bold ${vedette ? "text-white" : "text-(--brand-primary)"}`}>{row.prix}</dd>
                </div>
              ))}
            </dl>

            <p className={`mt-5 text-center text-xs ${vedette ? "text-slate-400" : "text-gray-500"}`}>{grille.note}</p>
          </article>
        )
      })}
    </div>
  )
}

// Tarifs d'une prestation (pages générales et pages ville) : même design que l'accueil
export function TarifsPrestation({ slug, title, subtitle }: { slug: string; title: string; subtitle: string }) {
  const tarifs = TARIFS_PRESTATIONS[slug]
  if (!tarifs) return null
  return (
    <section className="bg-white py-12 md:py-16" id="pricing-tarifs">
      <div className="container mx-auto px-4 md:px-8">
        <div className="apparition mx-auto mb-12 max-w-6xl text-center">
          <SectionEyebrow>Nos tarifs</SectionEyebrow>
          <h2 className="mb-3 text-3xl font-bold text-balance text-(--brand-primary) xl:text-4xl">{title}</h2>
          <p className="text-lg text-balance text-gray-600">{subtitle}</p>
        </div>
        <CartesTarifs grilles={tarifs.grilles} badge={tarifs.badge} />
        <p className="mx-auto mt-10 max-w-4xl text-center text-xs text-gray-500">{MENTION_PRIX}</p>
      </div>
    </section>
  )
}
