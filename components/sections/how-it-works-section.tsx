// Section « Comment ça marche ? » (4 étapes), partagée par toutes les pages.
// variant "home" : frise en 3 étapes (contact, devis, intervention)
// etapes : textes propres à une prestation (« Votre chauffage dépanné… »), sinon textes génériques
import Link from "next/link"
import { FileText, Phone, Wrench } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

const STEPS = [
  {
    number: "1",
    title: "Vous nous contactez",
    desc: "Par téléphone, formulaire ou WhatsApp, décrivez la panne (fuite, canalisation bouchée, chaudière, chauffe-eau) ou votre projet. Une photo nous aide à préparer l'intervention.",
  },
  {
    number: "2",
    title: "Diagnostic et devis",
    desc: "Un plombier établit le diagnostic, identifie les pièces à remplacer et vous remet un devis clair. Vous connaissez le prix avant toute réparation.",
  },
  {
    number: "3",
    title: "Réparation ou installation",
    desc: "Réparation de fuite, débouchage, remplacement de pièce, entretien ou pose : l'intervention est réalisée le plus souvent en une seule visite.",
  },
  {
    number: "4",
    title: "Tests et garantie",
    desc: "Nous testons l'installation, vérifions l'étanchéité et vous expliquons l'entretien. Les pièces et la main-d'œuvre sont garanties.",
  },
]

// Accueil : 3 étapes, du premier contact à l'intervention
const ETAPES_ACCUEIL = [
  {
    Icon: Phone,
    title: "Vous nous contactez",
    desc: "Par téléphone, WhatsApp ou formulaire, décrivez votre panne en quelques mots. Une photo nous aide à préparer l'intervention.",
  },
  {
    Icon: FileText,
    title: "Devis gratuit, prix annoncé",
    desc: "Vous recevez un devis gratuit et sans engagement. Le prix est annoncé avant toute intervention : aucune surprise sur la facture.",
  },
  {
    Icon: Wrench,
    title: "Intervention et garantie",
    desc: "Un plombier intervient 24h/24 et 7j/7, le plus souvent en une seule visite. Pièces et main-d'œuvre garanties.",
  },
]

export default function HowItWorksSection({
  className = "bg-gray-50",
  padding = "py-10 md:py-14",
  variant = "default",
  phone,
  etapes,
}: {
  className?: string
  padding?: string
  variant?: "default" | "home"
  phone?: { tel: string; display: string }
  etapes?: { titre: string; contact: string; intervention: string }
}) {
  if (variant === "home") {
    const items = etapes
      ? [
          { ...ETAPES_ACCUEIL[0], desc: etapes.contact },
          ETAPES_ACCUEIL[1],
          { ...ETAPES_ACCUEIL[2], desc: etapes.intervention },
        ]
      : ETAPES_ACCUEIL
    return (
      <section className={`${className} ${padding}`} id="how-it-works">
        <div className="container mx-auto px-4 md:px-8">
          {/* Titre sur une seule ligne sur ordinateur (lg), même pour les titres longs de prestation */}
          <div className="apparition mx-auto mb-12 max-w-5xl text-center md:mb-16">
            <SectionEyebrow>COMMENT ÇA MARCHE ?</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl lg:whitespace-nowrap">{etapes?.titre ?? "Votre panne réglée en 3 étapes"}</h2>
            <p className="mx-auto max-w-3xl text-lg text-balance text-gray-600">Pas de démarches compliquées : vous nous contactez, nous nous occupons du reste.</p>
          </div>

          {/* Frise : ligne bleu vif pleine qui relie les icônes */}
          <div className="apparition relative mx-auto max-w-6xl">
            <div className="absolute top-10 right-[16.66%] left-[16.66%] hidden h-1 rounded-full bg-(--brand-accent) md:block" aria-hidden="true" />

            <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              {items.map(({ Icon, title, desc }, i) => (
                <li key={title} className="group relative flex gap-5 md:flex-col md:items-center md:text-center">
                  {/* Mobile : trait vertical d'un cercle au suivant (rien après le dernier cercle) */}
                  {i < items.length - 1 && (
                    <span className="absolute top-10 -bottom-20 left-10 w-1 -translate-x-1/2 rounded-full bg-(--brand-accent) md:hidden" aria-hidden="true" />
                  )}
                  <span className="relative flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent) ring-8 ring-white transition-all duration-300 group-hover:scale-105 group-hover:bg-(--brand-accent) group-hover:text-(--brand-on-accent)">
                    <Icon className="h-8 w-8" aria-hidden="true" />
                    <span className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-(--brand-accent) text-sm font-bold text-(--brand-on-accent) ring-4 ring-white">
                      {i + 1}
                    </span>
                  </span>
                  <div className="pt-2 md:pt-6">
                    <h3 className="text-xl font-bold text-(--brand-primary)">{title}</h3>
                    {/* Texte justifié sur mobile (centré sur les écrans plus larges, sous chaque icône) */}
                    <p lang="fr" className="mt-2 text-justify leading-relaxed text-gray-600 hyphens-auto md:mx-auto md:max-w-xs md:text-center">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Appel à l'action unique, centré sous la frise */}
          <div className="apparition mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:mt-16">
            {phone && (
              <a
                href={`tel:${phone.tel}`}
                className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-(--brand-primary) bg-(--brand-primary) px-6 font-bold text-white transition-colors duration-300 hover:border-(--brand-accent) hover:bg-(--brand-accent) hover:text-(--brand-on-accent) sm:w-80"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {phone.display}
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-(--brand-primary) px-6 font-bold text-(--brand-primary) transition-colors duration-300 hover:bg-(--brand-primary) hover:text-white sm:w-80"
            >
              <FileText className="h-5 w-5" aria-hidden="true" />
              Devis gratuit
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={`${className} ${padding} overflow-x-hidden`} id="how-it-works">
      <div
        className="container mx-auto px-4 md:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-stretch">

            {/* Left: Timeline Content */}
            <div>
              <SectionEyebrow>COMMENT ÇA MARCHE ?</SectionEyebrow>

              <h2 className="font-bold text-(--brand-primary) mb-10 md:mb-12 leading-tight text-2xl md:text-3xl">
                Un dépannage simple en 4 étapes
              </h2>

              <div className="space-y-8 relative">

                {/* Ligne verticale */}
                <div className="absolute left-4 md:left-6 top-6 bottom-6 w-0.5 bg-gray-300"></div>

                {STEPS.map((step, i) => (
                  <div key={i} className="relative pl-12 md:pl-16">

                    {/* Numéro */}
                    <div className="absolute left-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-(--brand-on-accent) font-bold text-lg md:text-xl shadow-lg z-10 bg-(--brand-accent)">
                      {step.number}
                    </div>

                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-blue-950 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative h-[300px] md:h-full">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-full">
                <img
                  src="/images/plomberie/plombier-intervention.webp"
                  alt="Plombier réparant une évacuation sous un évier"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-(--brand-primary)/60 via-(--brand-primary)/30 to-(--brand-primary)/15" aria-hidden="true" />
              </div>

              {/* Effets */}
              <div className="absolute -bottom-6 -right-6 w-32 md:w-48 h-32 md:h-48 bg-(--brand-accent) rounded-full blur-3xl opacity-20 -z-10"></div>
              <div className="absolute -top-6 -left-6 w-32 md:w-48 h-32 md:h-48 bg-blue-950 rounded-full blur-3xl opacity-20 -z-10"></div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
