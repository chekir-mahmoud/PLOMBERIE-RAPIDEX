import Image from "next/image"
import Link from "next/link"
import { Calendar, ChevronRight, Clock } from "lucide-react"
import type { articles } from "./data"

// Carte article au style du site : coins très arrondis, bordure grise, catégorie en pastille bleu vif, flèche dans une pastille
export default function ArticleCard({ article }: { article: (typeof articles)[number] }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-gray-200 bg-white transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={article.image || "/placeholder.svg"}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
        <span className="absolute top-4 left-4 rounded-full bg-(--brand-accent) px-3 py-1 text-xs font-bold uppercase tracking-widest text-(--brand-on-accent)">
          {article.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-(--brand-primary)" aria-hidden="true" />
            {new Date(article.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-(--brand-primary)" aria-hidden="true" />
            {article.readTime} de lecture
          </span>
        </div>

        <h3 className="mb-3 text-lg font-bold leading-snug text-(--brand-primary)">{article.title}</h3>
        <p className="mb-6 line-clamp-3 leading-relaxed text-gray-600">{article.excerpt}</p>

        <span className="mt-auto flex items-center justify-between gap-4 border-t border-gray-100 pt-4">
          <span className="font-bold text-(--brand-primary)">Lire l&apos;article</span>
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-accent) text-(--brand-on-accent) transition-transform duration-300 group-hover:translate-x-1">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </span>
      </div>
    </Link>
  )
}
