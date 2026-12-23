"use client"

import { useState, Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import BreadcrumbSchema from "@/components/breadcrumb-schema"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import SectionEyebrow from "@/components/section-eyebrow"
import FaqSection from "@/components/sections/faq-section"
import { HOME_FAQ } from "@/app/home-client"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { SITE_URL } from "@/lib/site"
import { articles } from "./data"
import ArticleCard from "./article-card"

// Les articles sont définis dans ./data.ts

function BlogContent() {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  // Articles à la une, puis les autres du plus récent au plus ancien (sans doublon)
  const featuredArticles = articles.filter((article) => article.featured)
  const otherArticles = articles
    .filter((article) => !article.featured)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen overflow-x-hidden bg-white">
      <BreadcrumbSchema items={[{ name: "Blog", path: "/blog" }]} />
      {/* Données structurées du blog : liste des articles publiés */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": `${SITE_URL}/blog#blog`,
            name: "Conseils plomberie et chauffage",
            url: `${SITE_URL}/blog`,
            inLanguage: "fr-FR",
            publisher: { "@id": `${SITE_URL}/#organization` },
            blogPost: articles.map((a) => ({
              "@type": "BlogPosting",
              headline: a.title,
              url: `${SITE_URL}/blog/${a.slug}`,
              datePublished: a.date,
              image: `${SITE_URL}${a.image}`,
            })),
          }),
        }}
      />
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : le même que l'accueil, avec les 4 métiers en cartes */}
      <HomeHero
        ariaLabel="Blog et conseils de Plomberie Rapidex"
        title={<>Nos conseils <span className="text-(--brand-accent)">plomberie et chauffage</span></>}
        image="/images/plomberie/plombier-tuyauterie-cuivre.webp"
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* ARTICLES À LA UNE : grandes cartes photo, comme le bloc blog de l'accueil */}
      {featuredArticles.length > 0 && (
        <section className="bg-white py-12 md:py-16" id="featured">
          <div className="container mx-auto px-4 md:px-8">
            <div className="apparition mx-auto mb-10 max-w-3xl text-center md:mb-12">
              <SectionEyebrow>À la une</SectionEyebrow>
              <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Nos guides essentiels</h2>
              <p className="text-lg text-balance text-gray-600">
                Fuite d&apos;eau, prix d&apos;un plombier : l&apos;essentiel à savoir avant de faire appel à un professionnel.
              </p>
            </div>

            <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
              {featuredArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/blog/${article.slug}`}
                  className="apparition brand-dark group relative flex min-h-[420px] overflow-hidden rounded-3xl"
                >
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="relative mt-auto p-7 md:p-9">
                    <span className="rounded-full bg-(--brand-accent) px-3 py-1 text-xs font-bold uppercase tracking-widest text-(--brand-on-accent)">
                      {article.category}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold leading-tight text-white md:text-3xl">{article.title}</h3>
                    <p className="mt-3 line-clamp-2 text-slate-200">{article.excerpt}</p>
                    <p className="mt-4 flex items-center gap-4 text-sm text-slate-300">
                      <span>{new Date(article.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime} de lecture</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TOUS LES ARTICLES (hors articles à la une) */}
      {otherArticles.length > 0 && (
        <section className="bg-gray-50 py-12 md:py-16" id="articles">
          <div className="container mx-auto px-4 md:px-8">
            <div className="apparition mx-auto mb-10 max-w-3xl text-center md:mb-12">
              <SectionEyebrow>Tous nos articles</SectionEyebrow>
              <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Conseils et actualités</h2>
              <p className="text-lg text-balance text-gray-600">
                Fuites, bouchons, chaudière, chauffe-eau et entretien : nos plombiers et chauffagistes partagent leurs conseils.
              </p>
            </div>

            <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherArticles.map((article) => (
                <div key={article.id} className="apparition">
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mêmes questions que l'accueil (déjà transmises à Google par l'accueil) */}
      <FaqSection
        title="Vos questions sur nos interventions"
        items={HOME_FAQ}
        ctaTitle="Une fuite, une panne de chauffage ?"
        ctaText="Nos conseils ne suffisent pas ? Un technicien intervient 24h/24 et 7j/7 à Angers et dans tout le Maine-et-Loire, avec un devis gratuit avant toute intervention."
        phone={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}

export default function BlogPage() {
  return (
    <Suspense fallback={null}>
      <BlogContent />
    </Suspense>
  )
}
