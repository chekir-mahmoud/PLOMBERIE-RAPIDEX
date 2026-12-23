"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { BRAND_NAME, CONTACT_EMAIL, LOGO_HEIGHT, LOGO_WHITE_PATH, LOGO_WIDTH } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { FileText, Mail, Phone } from "lucide-react"

// Gabarit commun des pages légales (mentions, confidentialité, CGU, CGV, cookies)

// Mise en forme du contenu : une carte par section, titre numéroté à gauche et texte à droite
const contentClass = [
  "[counter-reset:section] space-y-4 md:space-y-5",
  "[&_section]:grid [&_section]:gap-3 [&_section]:rounded-2xl [&_section]:border [&_section]:border-gray-200 [&_section]:bg-white [&_section]:p-5 md:[&_section]:p-7 lg:[&_section]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:[&_section]:gap-x-12 lg:[&_section]:gap-y-0 [&_section]:[counter-increment:section]",
  "[&_section>*:not(h2)]:lg:col-start-2",
  "[&_h2]:flex [&_h2]:items-center [&_h2]:gap-3 [&_h2]:text-lg md:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:leading-snug [&_h2]:text-(--brand-primary) lg:[&_h2]:row-span-[20] lg:[&_h2]:self-start",
  "[&_h2]:before:flex [&_h2]:before:h-9 [&_h2]:before:w-9 [&_h2]:before:flex-shrink-0 [&_h2]:before:items-center [&_h2]:before:justify-center [&_h2]:before:rounded-lg [&_h2]:before:bg-(--brand-accent) [&_h2]:before:text-sm [&_h2]:before:font-bold [&_h2]:before:text-(--brand-on-accent) [&_h2]:before:content-[counter(section,decimal-leading-zero)]",
  "[&_p]:text-gray-700 [&_p]:leading-relaxed [&_p+p]:mt-3 [&_p+ul]:mt-3 [&_ul+p]:mt-3",
  "[&_ul]:list-none [&_ul]:space-y-2 [&_ul]:pl-0",
  "[&_li]:relative [&_li]:pl-5 [&_li]:text-gray-700 [&_li]:leading-relaxed [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.6em] [&_li]:before:h-2 [&_li]:before:w-2 [&_li]:before:rounded-full [&_li]:before:bg-(--brand-accent) [&_li]:before:content-['']",
  "[&_strong]:font-semibold [&_strong]:text-(--brand-primary)",
  "[&_a]:font-semibold [&_a]:text-(--brand-primary) [&_a]:underline [&_a]:decoration-(--brand-accent) [&_a]:decoration-2 [&_a]:underline-offset-4",
].join(" ")

export default function LegalPage({
  title,
  intro,
  current,
  children,
}: {
  title: string
  intro: string
  current: string
  children: React.ReactNode
}) {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  return (
    // theme-rose : même palette marine / blanc / bleu vif que le reste du site
    <div className="theme-rose min-h-screen bg-white">
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* HERO : même construction que la page contact (logo, titre centré, accroche, 2 boutons) */}
      <section aria-label={title} className="relative isolate overflow-hidden bg-(--brand-primary) text-white" id="hero">
        <Image
          src="/images/plomberie/plombier-tuyauterie-cuivre.webp"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand-primary)_85%,transparent)_0%,color-mix(in_srgb,var(--brand-primary)_60%,transparent)_50%,color-mix(in_srgb,var(--brand-primary)_90%,transparent)_100%)]" />

        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-8 pb-10 text-center md:px-8 md:pt-10 md:pb-14">
          <Link href="/" className="mb-4 inline-flex">
            <Image
              src={LOGO_WHITE_PATH}
              alt={BRAND_NAME}
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              priority
              sizes="(min-width: 768px) 305px, 230px"
              className="h-[60px] w-auto md:h-20"
              style={{ width: "auto" }}
            />
          </Link>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent) md:text-sm">Informations légales</p>
          <h1 className="max-w-4xl text-3xl font-bold leading-tight text-balance text-white md:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-balance text-slate-200 md:text-lg">{intro}</p>

          <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <Button
              size="lg"
              className="h-12 w-full justify-center rounded-full border-2 border-(--brand-accent) bg-(--brand-accent) px-6 text-base font-bold text-(--brand-on-accent) transition-colors duration-300 hover:border-white hover:bg-white hover:text-(--brand-primary) sm:w-64"
              onClick={() => setIsQuoteFormOpen(true)}
            >
              <FileText className="size-5" aria-hidden="true" />
              Demander un devis
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 w-full justify-center rounded-full border-2 border-white/40 bg-transparent px-6 text-base font-bold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-(--brand-primary) sm:w-64"
            >
              <a href={`tel:${phoneConfig.tel}`}>
                <Phone className="size-5" aria-hidden="true" />
                {phoneConfig.display}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* CONTENU */}
      <section className="bg-gray-50 py-8 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className={contentClass} lang="fr">
            {children}
          </div>
          <p className="mt-6 text-center text-sm text-gray-500">Dernière mise à jour : {new Date().getFullYear()}</p>
        </div>
      </section>

      {/* BANDEAU CONTACT */}
      <section className="bg-white py-10 md:py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-2xl bg-(--brand-primary) px-6 py-7 text-white sm:px-10 md:flex-row">
            <div className="min-w-0 flex-1 text-center md:text-left">
              <span className="mb-2 inline-block rounded-full bg-(--brand-accent) px-3 py-1 text-xs font-bold uppercase tracking-widest text-(--brand-on-accent)">
                Une question ?
              </span>
              <h2 className="mb-1 text-lg font-bold md:text-xl">Nous vous répondons</h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Pour toute question sur ces informations ou sur vos données, contactez-nous.
              </p>
            </div>
            <div className="flex w-full flex-shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex h-12 w-full flex-shrink-0 items-center justify-center rounded-full border-2 border-white/40 px-5 font-bold whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-(--brand-primary) sm:w-60"
              >
                <Mail className="mr-2 h-5 w-5" aria-hidden="true" /> Nous écrire
              </a>
              <a
                href={`tel:${phoneConfig.tel}`}
                className="inline-flex h-12 w-full flex-shrink-0 items-center justify-center rounded-full border-2 border-(--brand-accent) whitespace-nowrap bg-(--brand-accent) px-5 font-bold text-(--brand-on-accent) transition-colors hover:border-white hover:bg-white hover:text-(--brand-primary) sm:w-60"
              >
                <Phone className="mr-2 h-5 w-5" aria-hidden="true" /> {phoneConfig.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}
