"use client"

import type React from "react"
import { articles } from "@/app/blog/data"
import ArticleCard from "@/app/blog/article-card"
import Image from "next/image"
import { notFound, useParams } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import SectionEyebrow from "@/components/section-eyebrow"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { Children, isValidElement, useState, useEffect } from "react"
import { FileText, Clock, Calendar, Share2, ChevronRight, ChevronDown, Check, Link2, ListOrdered, Phone } from "lucide-react"
import Link from "next/link"
import FloatingButtons from "@/components/FloatingButtons"

// Identifiant d'ancre stable (sans accents ni ponctuation), partagé par le sommaire et les titres H2
const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")

const textOf = (children: React.ReactNode) =>
  Children.toArray(children)
    .map((child) => (typeof child === "string" || typeof child === "number" ? String(child) : ""))
    .join("")

// Encart d'appel en fin d'article, selon la catégorie (plomberie par défaut)
const CTA_PLOMBERIE = {
  titre: "Une fuite, un bouchon ou une panne de plomberie ?",
  texte: "Plombier disponible 24h/24 et 7j/7, devis gratuit avant intervention, réparations garanties, à Angers et dans tout le Maine-et-Loire.",
}
const CTA_CHAUFFAGE = {
  titre: "Une chaudière ou un chauffage en panne ?",
  texte: "Chauffagiste disponible 7j/7, toutes marques, devis gratuit avant intervention, à Angers et dans tout le Maine-et-Loire.",
}
const CTA_PAR_CATEGORIE: Record<string, typeof CTA_PLOMBERIE> = {
  Chauffage: CTA_CHAUFFAGE,
  "Chauffe-eau": {
    titre: "Plus d'eau chaude ?",
    texte: "Réparation ou remplacement de chauffe-eau, devis gratuit avant intervention, à Angers et dans tout le Maine-et-Loire.",
  },
}

export default function BlogPostPage() {
  const params = useParams()
  const slug = params.slug as string
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeHeading, setActiveHeading] = useState("")
  const [linkCopied, setLinkCopied] = useState(false)

  const article = articles.find((a) => a.slug === slug)

  // Articles similaires : même catégorie d'abord, puis les autres
  const relatedArticles = articles
    .filter((a) => a.slug !== slug)
    .sort((a, b) => Number(b.category === article?.category) - Number(a.category === article?.category))
    .slice(0, 3)

  // Barre de progression de lecture
  useEffect(() => {
    const handleScroll = () => {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(documentHeight > 0 ? (window.scrollY / documentHeight) * 100 : 0)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Titre en cours de lecture, surligné dans le sommaire
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHeading(entry.target.id)
        })
      },
      { rootMargin: "-20% 0px -70% 0px" },
    )
    document.querySelectorAll("article h2[id]").forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [slug])

  if (!article) {
    return notFound()
  }

  // Sommaire construit à partir des titres H2 du contenu
  const tableOfContents = (article.content.match(/^## .+$/gm) || []).map((h) => {
    const title = h.replace(/^## /, "")
    return { title, id: slugify(title) }
  })

  const formattedDate = new Date(article.date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  // Encart d'appel adapté au sujet de l'article
  const cta = CTA_PAR_CATEGORIE[article.category] ?? CTA_PLOMBERIE

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, text: article.excerpt, url: window.location.href })
      } catch {}
      return
    }
    try {
      await navigator.clipboard.writeText(window.location.href)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2000)
    } catch {}
  }

  const tocLinks = (
    <ol className="grid gap-x-8 gap-y-1 md:grid-cols-2">
      {tableOfContents.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={`block border-l-2 py-1.5 pl-3 text-sm leading-snug transition-colors ${
              activeHeading === item.id
                ? "border-(--brand-accent) font-semibold text-(--brand-primary)"
                : "border-gray-200 text-gray-600 hover:border-(--brand-primary) hover:text-(--brand-primary)"
            }`}
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen overflow-x-hidden bg-white">
      {/* Barre de progression de lecture */}
      <div className="fixed top-0 left-0 z-[150] h-1 w-full">
        <div className="h-full bg-(--brand-accent) transition-all duration-150" style={{ width: `${scrollProgress}%` }} />
      </div>

      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* HERO : le même que les autres pages (logo, titre centré, 2 boutons, les 4 métiers en cartes), photo de l'article en fond */}
      <HomeHero
        ariaLabel={article.title}
        title={article.title}
        image={article.image || undefined}
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
        titleSize="lg:text-[3.25rem]"
      />

      {/* CONTENU : sur la largeur de la page (comme les autres sections), infos de l'article puis sommaire */}
      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          {/* Fil d'Ariane, catégorie, date, durée de lecture et partage */}
          <div className="mb-8 flex flex-col gap-4 border-b border-gray-100 pb-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
              <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-(--brand-primary)">Accueil</Link>
                <ChevronRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <Link href="/blog" className="transition-colors hover:text-(--brand-primary)">Blog</Link>
              </nav>
              <span className="rounded-full bg-(--brand-accent) px-3 py-1 text-xs font-bold uppercase tracking-widest text-(--brand-on-accent)">{article.category}</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-(--brand-primary)" aria-hidden="true" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-(--brand-primary)" aria-hidden="true" />
                {article.readTime} de lecture
              </span>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-full border-2 border-gray-200 px-5 text-sm font-bold text-(--brand-primary) transition-colors hover:border-(--brand-primary) md:self-auto"
            >
              {linkCopied ? <Link2 className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
              {linkCopied ? "Lien copié" : "Partager l'article"}
            </button>
          </div>

          {/* Résumé de l'article */}
          <p lang="fr" className="mb-10 text-lg leading-relaxed text-gray-600 md:text-xl">{article.excerpt}</p>

          {tableOfContents.length > 0 && (
            <details open className="group mb-10 rounded-3xl border border-gray-200 bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 md:px-6">
                <span className="flex items-center gap-2 font-bold text-(--brand-primary)">
                  <ListOrdered className="h-5 w-5" aria-hidden="true" />
                  Sommaire
                </span>
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-accent) text-(--brand-on-accent) transition-transform duration-300 group-open:rotate-180">
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <div className="border-t border-gray-100 px-5 pt-4 pb-5 md:px-6">{tocLinks}</div>
            </details>
          )}

          <article lang="fr" className="text-gray-700">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ children }) => (
                  <h2 id={slugify(textOf(children))} className="mt-12 mb-5 scroll-mt-28 text-2xl font-bold leading-tight text-(--brand-primary) first:mt-0 md:text-3xl">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => <h3 className="mt-8 mb-3 text-xl font-bold text-(--brand-primary)">{children}</h3>,
                p: ({ children }) => <p className="mb-5 text-base leading-relaxed text-gray-600 md:text-lg md:leading-8">{children}</p>,
                // Nombre de points pair : 2 colonnes symétriques ; impair : une seule colonne
                ul: ({ children }) => {
                  const count = Children.toArray(children).filter(isValidElement).length
                  return <ul className={`my-6 grid gap-3 ${count % 2 === 0 ? "md:grid-cols-2" : ""}`}>{children}</ul>
                },
                ol: ({ children }) => <ol className="my-6 space-y-3">{children}</ol>,
                li: ({ children }) => (
                  <li className="flex items-start gap-3 text-base leading-7 text-gray-600 md:text-lg">
                    <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-accent)">
                      <Check className="h-3.5 w-3.5 text-(--brand-on-accent)" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">{children}</span>
                  </li>
                ),
                strong: ({ children }) => <strong className="font-bold text-(--brand-primary)">{children}</strong>,
                a: ({ children, href }) => (
                  <Link
                    href={href ?? "#"}
                    className="font-semibold break-words text-(--brand-primary) underline decoration-(--brand-accent) decoration-2 underline-offset-4 transition-colors hover:decoration-(--brand-primary)"
                  >
                    {children}
                  </Link>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="my-8 rounded-3xl border border-gray-200 bg-gray-50 p-5 text-gray-700 md:p-6">{children}</blockquote>
                ),
                table: ({ children }) => (
                  <div className="my-8 overflow-x-auto rounded-3xl border border-gray-200">
                    <table className="min-w-full text-left text-sm md:text-base">{children}</table>
                  </div>
                ),
                th: ({ children }) => <th className="bg-(--brand-primary) px-4 py-3 font-semibold text-white">{children}</th>,
                td: ({ children }) => <td className="border-t border-gray-100 px-4 py-3 text-gray-700">{children}</td>,
              }}
            >
              {article.content}
            </ReactMarkdown>
          </article>

          {/* Encart d'appel : bandeau jaune compact, le même que sous la FAQ de l'accueil (components/sections/faq-section.tsx) */}
          <div className="relative mt-12 flex flex-col items-center gap-6 overflow-hidden rounded-3xl bg-(--brand-accent) px-6 py-7 text-center text-(--brand-on-accent) md:px-10 lg:flex-row lg:justify-between lg:text-left">
            <Phone className="pointer-events-none absolute -bottom-6 left-1/2 h-36 w-36 rotate-12 text-white/[0.08]" aria-hidden="true" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-(--brand-primary) px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--brand-accent) opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-(--brand-accent)" />
                </span>
                Rappel sous 30 min
              </span>
              <h2 className="mt-3 text-xl font-bold leading-tight md:text-2xl">{cta.titre}</h2>
              <p className="mt-1 max-w-2xl text-sm text-white/85">{cta.texte}</p>
            </div>
            <div className="relative flex flex-shrink-0 flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsQuoteFormOpen(true)}
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-(--brand-primary) px-7 font-bold text-white transition-colors duration-300 hover:bg-white hover:text-(--brand-primary)"
              >
                <FileText className="h-5 w-5" aria-hidden="true" />
                Demander un devis
              </button>
              <a
                href={`tel:${phoneConfig.tel}`}
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/80 px-7 font-bold transition-colors duration-300 hover:bg-white hover:text-(--brand-primary)"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {phoneConfig.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* À LIRE AUSSI : en-tête centré et cartes, comme la page blog */}
      {relatedArticles.length > 0 && (
        <section className="bg-gray-50 py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-8">
            <div className="apparition mx-auto mb-10 max-w-3xl text-center md:mb-12">
              <SectionEyebrow>À lire aussi</SectionEyebrow>
              <h2 className="text-3xl font-bold text-(--brand-primary) md:text-4xl">Articles similaires</h2>
            </div>
            <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((relArticle) => (
                <ArticleCard key={relArticle.slug} article={relArticle} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}
