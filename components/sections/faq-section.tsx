// Section « Questions fréquentes » (accueil et pages ville) : questions en cartes sur 2 colonnes
// (« + » qui devient « × »), puis bandeau bleu vif d'appel à l'action
import { FileText, Phone, Plus } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

export type FaqItem = { question: string; answer: string }

export default function FaqSection({
  title,
  items,
  ctaTitle,
  ctaText,
  phone,
  onQuote,
  schema = false,
}: {
  title: string
  items: FaqItem[]
  ctaTitle: string
  ctaText: string
  phone: { tel: string; display: string }
  onQuote: () => void
  // true : la section transmet elle-même la FAQ à Google (les pages ville le font déjà en tête de page)
  schema?: boolean
}) {
  const faqs = items.map((faq, index) => ({ ...faq, index }))
  const moitie = Math.ceil(faqs.length / 2)

  return (
    <section className="bg-gray-50 py-12 md:py-16" id="faq">
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
            }),
          }}
        />
      )}
      <div className="container mx-auto px-4 md:px-8">
        {/* Zone large : le titre tient sur une ligne sur ordinateur */}
        <div className="apparition mx-auto mb-12 max-w-6xl text-center">
          <SectionEyebrow>Questions fréquentes</SectionEyebrow>
          <h2 className="text-3xl font-bold text-(--brand-primary) md:text-4xl">{title}</h2>
        </div>

        {/* Toute la largeur : 2 colonnes indépendantes sur ordinateur (1re moitié à gauche, 2de à droite),
            pour qu'ouvrir une question ne décale pas sa voisine. Une seule colonne sur mobile. */}
        <div className="apparition mx-auto grid max-w-7xl items-start gap-3 lg:grid-cols-2 lg:gap-5">
          {[faqs.slice(0, moitie), faqs.slice(moitie)].map((colonne, c) => (
            <div key={c} className="space-y-3">
              {colonne.map((faq) => (
                <details
                  key={faq.question}
                  className="faq-item group rounded-2xl border border-gray-200 bg-white transition-all duration-300 open:border-(--brand-primary) open:shadow-lg hover:border-gray-300"
                >
                  {/* Hauteur minimale de 2 lignes : les cartes des 2 colonnes restent alignées, question courte ou longue */}
                  <summary className="flex min-h-[5.5rem] w-full cursor-pointer list-none items-center gap-4 px-5 py-4 text-left md:gap-5 md:px-6 [&::-webkit-details-marker]:hidden">
                    <span className="hidden w-7 flex-shrink-0 text-sm font-bold text-gray-400 transition-colors group-open:text-(--brand-primary) sm:block">
                      {String(faq.index + 1).padStart(2, "0")}
                    </span>
                    {/* Espace insécable avant « ? » : le point d'interrogation ne passe jamais seul à la ligne */}
                    <span className="flex-1 font-bold text-(--brand-primary)">{faq.question.replace(/ ([?!:])/g, " $1")}</span>
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-white transition-all duration-300 group-open:rotate-45 group-open:bg-(--brand-accent) group-open:text-(--brand-on-accent)">
                      <Plus className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="px-5 pb-6 leading-relaxed text-gray-600 sm:pl-[4.25rem] md:pr-16">{faq.answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>

        {/* Bandeau bleu vif compact : texte à gauche, boutons à droite sur ordinateur ; centré et empilé sur mobile */}
        <div className="apparition relative mx-auto mt-12 flex max-w-7xl flex-col items-center gap-6 overflow-hidden rounded-3xl bg-(--brand-accent) px-6 py-7 text-center text-(--brand-on-accent) md:px-10 lg:flex-row lg:justify-between lg:text-left">
          <Phone className="pointer-events-none absolute -bottom-6 left-1/2 h-36 w-36 rotate-12 text-white/[0.08]" aria-hidden="true" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-(--brand-primary) px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--brand-accent) opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-(--brand-accent)" />
              </span>
              Rappel sous 30 min
            </span>
            <h3 className="mt-3 text-xl font-bold leading-tight md:text-2xl">{ctaTitle}</h3>
            <p className="mt-1 max-w-2xl text-sm text-white/85">{ctaText}</p>
          </div>
          <div className="relative flex-shrink-0">
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onQuote}
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-(--brand-primary) px-7 font-bold text-white transition-colors duration-300 hover:bg-white hover:text-(--brand-primary)"
              >
                <FileText className="h-5 w-5" aria-hidden="true" />
                Demander un devis
              </button>
              <a
                href={`tel:${phone.tel}`}
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/80 px-7 font-bold transition-colors duration-300 hover:bg-white hover:text-(--brand-primary)"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {phone.display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
