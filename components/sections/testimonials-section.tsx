"use client"

import { useEffect, useState } from "react"
import type React from "react"
import { BadgeCheck, MapPin, Quote, Star } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

type Review = { name: string; location: string; rating: number; text: string; date: string; service?: string; google?: boolean; aRemplacer?: boolean }

// Section « Avis de nos clients », partagée par les pages ville, prestation et département
// Le logo Google n'est affiché que sur les avis réellement issus de Google (google: true).
// Les entrées aRemplacer ne sont pas de vrais clients : elles s'affichent comme « Exemple d'intervention »
// (sans nom, étoiles ni date) et la section prend le titre « Exemples d'interventions ».
// Aucun avis à afficher : la section n'apparaît pas.
// variant "home" : mur d'avis sur 2 rangées qui défilent en sens inverse (accueil uniquement)
export default function TestimonialsSection({
  testimonials,
  className = "bg-white",
  padding = "py-14 md:py-20",
  examples: _examples = false,
  variant = "default",
}: {
  testimonials: Review[]
  className?: string
  padding?: string
  examples?: boolean
  variant?: "default" | "home"
}) {
  const allTestimonials = testimonials
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  // Largeur d'écran lue après le chargement (le serveur affiche la version ordinateur) :
  // évite que le HTML du serveur et celui du navigateur diffèrent
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])
  const step = isMobile ? 1 : 3
  const stepSize = () => step
  const nextTestimonials = () => {
    const step = stepSize()
    setCurrentTestimonialIndex((prev) => (prev + step >= allTestimonials.length ? 0 : prev + step))
  }
  const prevTestimonials = () => {
    const step = stepSize()
    setCurrentTestimonialIndex((prev) => (prev - step < 0 ? Math.max(0, allTestimonials.length - step) : prev - step))
  }
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }
  const handleTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX)
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    if (distance > 50) nextTestimonials()
    if (distance < -50) prevTestimonials()
  }

  if (allTestimonials.length === 0) return null

  // Tant qu'il n'y a aucun vrai avis, la section présente des exemples d'interventions
  const exemplesSeuls = allTestimonials.every((r) => r.aRemplacer)
  const eyebrow = exemplesSeuls ? "Nos interventions" : "Avis de nos clients"
  const titre = exemplesSeuls ? "Exemples d'interventions" : "Ce que disent nos clients"

  if (variant === "home") {
    // Deux rangées avec tous les avis (la 2e dans l'ordre inverse). Chaque rangée est répétée jusqu'à
    // 6 cartes au moins (≈ 2 400 px) : sinon la boucle laisse un vide sur les grands écrans.
    const remplir = (liste: Review[]) => {
      let r = [...liste]
      while (r.length < 6) r = [...r, ...liste]
      return r
    }
    const rangees = [remplir(allTestimonials), remplir([...allTestimonials].reverse())]

    return (
      <section className={`overflow-hidden ${className} ${padding}`} id="testimonials">
        <div className="container mx-auto px-4 md:px-8">
          <div className="apparition mx-auto mb-12 max-w-6xl text-center">
            <SectionEyebrow>{eyebrow}</SectionEyebrow>
            <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">{titre}</h2>
            <p className="text-lg text-balance text-gray-600 lg:text-base lg:whitespace-nowrap xl:text-lg">
              {exemplesSeuls
                ? "Fuites, débouchages, chauffe-eau et chaudières : quelques cas que nos plombiers traitent couramment en Maine-et-Loire."
                : "Plomberie, chauffage et dépannages : ils nous ont fait confiance."}
            </p>
          </div>
        </div>

        {/* Mur d'avis : chaque rangée est doublée pour un défilement continu, en pause au survol */}
        <div className="apparition space-y-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          {rangees.map((avis, r) => (
            <div key={r} className="group/rangee overflow-hidden motion-reduce:overflow-x-auto">
              <ul
                className={`flex w-max animate-[defilement-marques_60s_linear_infinite] group-hover/rangee:[animation-play-state:paused] motion-reduce:animate-none ${
                  r === 1 ? "[animation-direction:reverse]" : ""
                }`}
              >
                {[...avis, ...avis].map((review, i) => (
                  <li
                    key={`${review.name}-${i}`}
                    aria-hidden={r === 1 || i >= allTestimonials.length}
                    className="mr-5 w-[320px] flex-shrink-0 md:w-[380px]"
                  >
                    <CarteAvis review={review} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section
      className={`${className} ${padding}`}
      id="testimonials"
    >
      <div
        className="container mx-auto px-4 md:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div>
              <SectionEyebrow>{eyebrow}</SectionEyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-(--brand-primary)">
                {titre}
              </h2>
            </div>

          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {(() => {
              return allTestimonials
                .slice(currentTestimonialIndex, currentTestimonialIndex + step)
                .map((review, index) => review.aRemplacer ? (
                  <CarteExemple key={currentTestimonialIndex + index} review={review} />
                ) : (
                  <article
                    key={currentTestimonialIndex + index}
                    className="flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex gap-0.5" aria-label={`${review.rating} étoiles sur 5`}>
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-(--brand-accent) text-(--brand-accent)" aria-hidden="true" />
                        ))}
                      </span>
                      <Quote className="h-7 w-7 text-(--brand-accent)" aria-hidden="true" />
                    </div>

                    <p className="flex-1 text-sm leading-relaxed text-gray-700 text-justify hyphens-auto" lang="fr">
                      {review.text}
                    </p>

                    <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-lg font-bold text-(--brand-accent)">
                        {review.name.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-(--brand-primary)">{review.name}</p>
                        <p className="text-xs text-gray-500">{review.location}</p>
                      </div>
                      {review.service && review.date && <span className="flex-shrink-0 text-xs text-gray-400">{review.date}</span>}
                      {review.google && <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 24 24" aria-label="Avis Google">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>}
                    </div>
                  </article>
                ))
            })()}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {(() => {
              const totalDots = Math.ceil(allTestimonials.length / step)
              return Array.from({ length: totalDots }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentTestimonialIndex(i * step)}
                  className={`h-2 rounded-full transition-all duration-300 ${Math.floor(currentTestimonialIndex / step) === i
                    ? "bg-(--brand-primary) w-8"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  aria-label={`Aller au groupe d'avis ${i + 1}`}
                />
              ))
            })()}
          </div>
        </div>
      </div>
    </section>
  )
}

// Carte d'un exemple d'intervention : même mise en page que la carte d'avis (pastille du service en haut,
// texte, pastille ronde + titre + ville en bas), mais sans nom, étoiles, date ni logo Google :
// ce n'est pas un avis client.
function CarteExemple({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 transition-colors duration-300 hover:border-(--brand-primary)">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span className="flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold uppercase tracking-[0.14em] text-(--brand-accent)">
          <BadgeCheck className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          Intervention réalisée
        </span>
        {review.service && (
          <span className="max-w-full truncate whitespace-nowrap rounded-full bg-(--brand-primary)/5 px-3 py-1 text-xs font-semibold text-(--brand-primary)">{review.service}</span>
        )}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-700">« {review.text} »</p>
      <div className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-4">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) font-bold text-(--brand-accent)">
          {review.name.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-(--brand-primary)">{review.name}</p>
          <p className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
            {review.location}
          </p>
        </div>
      </div>
    </article>
  )
}

// Carte d'avis du mur (accueil)
function CarteAvis({ review }: { review: Review }) {
  if (review.aRemplacer) return <CarteExemple review={review} />
  return (
    <article className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 transition-colors duration-300 hover:border-(--brand-primary)">
      <div className="flex items-center justify-between">
        <span className="flex gap-0.5" aria-label={`${review.rating} étoiles sur 5`}>
          {[...Array(review.rating)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-(--brand-accent) text-(--brand-accent)" aria-hidden="true" />
          ))}
        </span>
        {review.service && (
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">{review.service}</span>
        )}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-700">« {review.text} »</p>
      <div className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) font-bold text-(--brand-accent)">
          {review.name.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-(--brand-primary)">{review.name}</p>
          <p className="text-xs text-gray-500">
            {review.location}
            {review.date && ` · ${review.date}`}
          </p>
        </div>
      </div>
    </article>
  )
}
