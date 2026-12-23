// Section « Prestations sur mesure : Une solution pour chaque situation ! » (accueil et pages ville) :
// plomberie ou chauffage : dépanner, réparer, installer.
// Textes pensés pour le référencement local : lieu, équipements et pannes recherchés.
import Image from "next/image"
import { CheckCircle2, Droplets, Flame, Phone, Wrench } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

// lieu : « à Angers » ou « à Angers et dans tout le Maine-et-Loire » ; zone : complément pour les pages ville
function prestationsSurMesure(lieu: string, zone = "") {
  return [
    {
      nom: "Dépanner",
      Icon: Droplets,
      titre: "Dépannage d'urgence 24h/24",
      textes: [
        `Fuite d'eau qui inonde la cuisine, WC bouché, plus d'eau chaude ou chaudière en panne en plein hiver : nos plombiers interviennent 24h/24 et 7j/7 ${lieu}${zone}, y compris le week-end et les jours fériés.`,
        "Particuliers, copropriétés ou professionnels : nous coupons l'eau, stoppons la fuite, mettons votre logement en sécurité et réparons la panne, le plus souvent dès le premier passage.",
      ],
      points: ["Urgence 7j/7 et 24h/24", "Particuliers et professionnels", "Mise en sécurité", "Devis avant intervention"],
      image: "/images/plomberie/urgence-plomberie.webp",
      imageAlt: `Plombier en intervention d'urgence ${lieu}`,
    },
    {
      nom: "Réparer",
      Icon: Wrench,
      titre: "Réparation toutes marques",
      textes: [
        `Le plombier recherche l'origine de la panne avant de toucher à quoi que ce soit : raccord, joint, cartouche de mitigeur, groupe de sécurité, circulateur, vanne gaz, carte de chaudière… Nous réparons votre installation ${lieu} en changeant uniquement les pièces usées.`,
        "Pièces toutes marques (Saunier Duval, Frisquet, Atlantic, Grohe…) adaptées à votre installation : une réparation durable, moins coûteuse qu'un remplacement complet, garantie pièces et main-d'œuvre.",
      ],
      points: ["Recherche de la panne", "Pièces toutes marques", "Remplacement ciblé", "Réparation garantie"],
      image: "/images/plomberie/depannage-chaudiere-en-panne.webp",
      imageAlt: `Réparation d'une chaudière gaz ${lieu}`,
    },
    {
      nom: "Installer",
      Icon: Flame,
      titre: "Installation sur mesure",
      textes: [
        `Quand la réparation ne vaut plus la peine, ou pour un nouveau projet, nous installons ${lieu} un équipement neuf : chauffe-eau, chaudière, pompe à chaleur, WC, douche ou salle de bain complète.`,
        "Nous vous conseillons sur le modèle, la puissance et les aides disponibles, étudions votre logement sur place, puis réalisons l'installation proprement, en rénovation comme en construction neuve.",
      ],
      points: ["Équipements sur mesure", "Rénovation et neuf", "Conseils sur les aides", "Étude sur place"],
      image: "/images/plomberie/renovation-salle-de-bain.webp",
      imageAlt: `Salle de bain rénovée ${lieu}`,
    },
  ]
}

export default function SituationsSection({
  lieu,
  zone,
  phone,
}: {
  lieu: string
  zone?: string
  phone: { tel: string; display: string }
}) {
  const prestations = prestationsSurMesure(lieu, zone)
  return (
    <section aria-labelledby="prestations-heading" className="relative overflow-hidden bg-gray-50 py-12 md:py-20" id="eco-responsible">
      <div className="container relative mx-auto px-4 md:px-8">
        {/* Zone plus large : le titre tient sur une ligne sur ordinateur */}
        <div className="apparition mx-auto mb-10 max-w-6xl text-center md:mb-14">
          <SectionEyebrow>Prestations sur mesure</SectionEyebrow>
          <h2 id="prestations-heading" className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">
            Une solution pour chaque situation !
          </h2>
          <p className="text-lg text-balance text-gray-600">
            Plomberie, chauffage, chauffe-eau ou salle de bain : quel que soit le problème, nous dépannons, réparons ou installons du neuf.
          </p>
        </div>

        {/* 3 cartes blanches façon fenêtre d'application : barre à 3 points, photo arrondie, contenu, liste de points */}
        <div className="apparition mx-auto grid max-w-7xl gap-8 lg:grid-cols-3 lg:gap-6">
          {prestations.map((p) => (
            <article
              key={p.nom}
              className="group flex flex-col rounded-3xl bg-white p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Barre de fenêtre */}
              <div className="flex items-center gap-1.5 px-2 pt-1 pb-3" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-(--brand-primary)" />
                <span className="h-2.5 w-2.5 rounded-full bg-(--brand-accent)" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                <span className="ml-3 h-5 flex-1 rounded-full bg-gray-100" />
              </div>

              <div className="relative">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Voile noir, comme les photos « À propos » et « Notre engagement » */}
                  <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
                </div>
                {/* Icône posée à cheval sur le bas de la photo, avec un bord blanc */}
                <span className="absolute -bottom-9 left-1/2 flex h-[4.5rem] w-[4.5rem] -translate-x-1/2 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent) ring-[6px] ring-white">
                  <p.Icon className="icone-vivante h-8 w-8" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col px-3 pt-14 pb-3">
                {/* Titre sur une seule ligne (plus petit sur mobile pour tenir) */}
                <h3 className="whitespace-nowrap text-center text-lg font-bold leading-snug text-(--brand-primary) sm:text-xl lg:text-lg xl:text-[1.4rem]">{p.titre}</h3>
                {p.textes.map((t) => (
                  <p key={t.slice(0, 24)} lang="fr" className="mt-3 text-justify text-sm leading-relaxed text-gray-600 hyphens-auto">{t}</p>
                ))}

                {/* Points clés en lignes séparées, calés en bas (même niveau dans les 3 cartes) */}
                <ul className="mt-auto divide-y divide-gray-100 pt-5">
                  {p.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 py-2.5 text-sm font-semibold text-gray-700">
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-(--brand-primary)" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Bande pleine largeur, minimaliste : un seul numéro pour toutes les situations */}
        <div className="apparition mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-5 rounded-2xl border border-gray-200 bg-white px-6 py-5 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="flex -space-x-2" aria-hidden="true">
              {prestations.map((p) => (
                <span key={p.nom} className="flex h-10 w-10 items-center justify-center rounded-full bg-(--brand-primary) text-(--brand-accent) ring-2 ring-white">
                  <p.Icon className="h-5 w-5" />
                </span>
              ))}
            </div>
            <p className="text-lg text-(--brand-primary)">
              <span className="font-bold">Un seul numéro pour tous vos besoins :</span> <span className="text-gray-600">Dépannage, réparation ou installation.</span>
            </p>
          </div>
          <a
            href={`tel:${phone.tel}`}
            className="inline-flex h-12 flex-shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-(--brand-accent) px-7 font-bold text-(--brand-on-accent) transition-colors duration-300 hover:bg-(--brand-primary) hover:text-white"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {phone.display}
          </a>
        </div>
      </div>
    </section>
  )
}
