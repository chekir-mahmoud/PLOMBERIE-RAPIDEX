// Section « Notre engagement : Réparer plutôt que remplacer ! » (accueil, pages ville, à propos, prestations) :
// titre centré, photo à gauche (même hauteur que la liste), les 3 engagements en liste numérotée à droite
import Image from "next/image"
import { Recycle, Search, ShieldCheck } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

// Photo : plombier intervenant sur le siphon d’un lavabo
const IMAGE = "/images/plomberie/plombier-siphon-chrome.webp"

const ENGAGEMENTS = [
  {
    Icon: Search,
    title: "Diagnostic avant tout remplacement",
    text: "Un joint, une cartouche, un raccord ou une pièce de chaudière suffisent souvent à remettre une installation en service. Nous remplaçons uniquement ce qui doit l'être : votre réparation vous coûte moins cher.",
  },
  {
    Icon: ShieldCheck,
    title: "Pièces de qualité et garanties",
    text: "Robinetterie, raccords, pièces de chaudière et de chauffe-eau de marques reconnues, adaptés à votre installation, pour une réparation durable. Pièces et main-d'œuvre sont garanties.",
  },
  {
    Icon: Recycle,
    title: "Recyclage des pièces usagées",
    text: "Les chauffe-eau, chaudières et pièces remplacés sont déposés dans les filières de recyclage adaptées, et nous vous conseillons pour économiser l'eau et l'énergie.",
  },
]

const TITRE = "Réparer plutôt que remplacer !"
const INTRO = "Un diagnostic précis permet de prolonger la vie de vos équipements et de limiter les déchets."

export default function EngagementSection({ imageAlt, image = IMAGE }: { imageAlt: string; image?: string }) {
  return (
    <section className="bg-white py-12 md:py-16" id="rse-policy">
      <div className="container mx-auto px-4 md:px-8">
        <div className="apparition mx-auto mb-12 max-w-3xl text-center">
          <SectionEyebrow>Notre engagement</SectionEyebrow>
          <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">{TITRE}</h2>
          <p className="text-lg text-balance text-gray-600">{INTRO}</p>
        </div>

        {/* items-stretch : la photo prend toute la hauteur de la liste à droite */}
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="apparition">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl">
              <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[85%_50%]" />
              {/* Voile noir, plus léger que celui de « À propos de nous » */}
              <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
            </div>
          </div>

          <ol className="apparition divide-y divide-gray-200 border-y border-gray-200">
            {ENGAGEMENTS.map(({ Icon, title, text }, i) => (
              <li key={title} className="group grid grid-cols-[auto_1fr] gap-5 py-8 md:gap-8 md:py-10">
                <span
                  className="text-5xl font-black leading-none text-gray-200 transition-colors duration-300 group-hover:text-(--brand-accent) md:text-6xl"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent)">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-bold leading-snug text-(--brand-primary)">{title}</h3>
                  </div>
                  <p className="leading-relaxed text-gray-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
