"use client"
import { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronRight, Phone, X } from "lucide-react"
import { BRAND_NAME, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, LOGO_HEIGHT, LOGO_PATH, LOGO_WIDTH, servicePath } from "@/lib/site"
import Link from "next/link"


// Onglets du menu (gauche et droite du logo sur ordinateur, liste complète sur mobile)
const NAV_LEFT = [
  { href: "/", label: "Accueil" },
  { href: "/nos-services", label: "Nos prestations" },
  { href: "/tarifs", label: "Grille tarifaire" },
  { href: "/zone-intervention", label: "Zones d'intervention" },
]
const NAV_RIGHT = [
  { href: "/temoignages", label: "Avis clients" },
  { href: "/a-propos", label: "Qui sommes-nous ?" },
  { href: "/blog", label: "Conseils pratiques" },
  { href: "/contact", label: "Contact" },
]
// Panneau de menu : tous les onglets, plus la FAQ (absente de la barre des grands écrans)
const NAV_MOBILE = [...NAV_LEFT, ...NAV_RIGHT, { href: "/foire-aux-questions", label: "FAQ" }]

// Les 4 métiers, en cartes photo en tête du panneau de menu
const MENU_SERVICES = [
  { slug: "depannage-plomberie", label: "Plombier", image: "/images/plomberie/urgence-plomberie.webp" },
  { slug: "depannage-chauffage", label: "Chauffagiste", image: "/images/plomberie/depannage-chaudiere-en-panne.webp" },
  { slug: "recherche-fuite-eau", label: "Recherche de fuite", image: "/images/plomberie/fuite-eau-canalisation.webp" },
  { slug: "debouchage-canalisation", label: "Débouchage de canalisation", image: "/images/plomberie/debouchage-canalisation.webp" },
]

interface HeaderProps {
  phoneConfig: { tel: string; display: string }
  onContactClick?: () => void
  forceShowHeader?: boolean
  // "home" : une seule bande sombre, menu clair centré, sans logo (il est dans le hero)
  variant?: "default" | "home"
}

export default function Header({ phoneConfig, onContactClick, forceShowHeader, variant = "default" }: HeaderProps) {
  const isHome = variant === "home"
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showWhiteBand, setShowWhiteBand] = useState(true)

  // Force show the full header when the quote form is open
  useEffect(() => {
    if (forceShowHeader) {
      setShowWhiteBand(true)
    }
  }, [forceShowHeader])
  const [lastScrollY, setLastScrollY] = useState(0)
  const pathname = usePathname()
  // Onglet actif : page exacte, ou sous-page (ex. un article de /blog)
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`))
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // ── Menu ouvert : page figée (sans position fixed, qui la ramenait en haut) et fermeture par Échap ──
  useEffect(() => {
    if (!isMobileMenuOpen) return
    document.documentElement.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileMenuOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleScroll = () => {
      // If forceShowHeader is true, always keep the header visible
      if (forceShowHeader) {
        setShowWhiteBand(true)
        return
      }

      const currentScrollY = window.scrollY
      // Menu complet (masqué au défilement) à partir de 1536 px ; en dessous, bouton MENU toujours visible
      const isDesktop = window.innerWidth >= 1536

      if (!isDesktop) {
        setShowWhiteBand(true)
        return
      }

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }

      scrollTimeoutRef.current = setTimeout(() => {
        const scrollDifference = Math.abs(currentScrollY - lastScrollY)

        if (scrollDifference < 30) return

        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setShowWhiteBand(false)
        } else if (currentScrollY < lastScrollY - 80) {
          setShowWhiteBand(true)
        } else if (currentScrollY < 50) {
          setShowWhiteBand(true)
        }

        setLastScrollY(currentScrollY)
      }, 50)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [lastScrollY, forceShowHeader])

  // Note Google (bande du haut)
  const googleRating = (
    <div className="flex items-center gap-3 relative z-10">
      <div className="w-9 h-9 flex-shrink-0 bg-white rounded-full flex items-center justify-center p-1.5 shadow-md">
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      </div>
      <div className="flex items-center gap-2.5">
        {GOOGLE_RATING && <span className="text-xl font-bold">{GOOGLE_RATING}</span>}
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 fill-amber-300 drop-shadow-sm" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          ))}
        </div>
        {GOOGLE_RATING && GOOGLE_REVIEW_COUNT ? (
          <span className="text-sm font-medium opacity-95">
            Basé sur <span className="font-bold">{GOOGLE_REVIEW_COUNT} avis</span>
          </span>
        ) : (
          <Link href="/temoignages" className="text-sm font-medium opacity-95 hover:underline">
            <span className="font-bold">Avis vérifiés</span> sur Google
          </Link>
        )}
      </div>
    </div>
  )

  // Bouton menu des écrans mobiles et tablettes (bande blanche)
  const menuButton = (
    <Button
      size="sm"
      className="flex flex-col items-center justify-center bg-gradient-to-r from-(--brand-primary) to-(--brand-primary) text-white hover:opacity-90 p-2 w-10 h-10 rounded-md gap-[3px] flex-shrink-0"
      aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
      aria-expanded={isMobileMenuOpen}
      onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
    >
      <div className="w-5 h-[2px] bg-white" />
      <span className="text-[7px] font-bold leading-none tracking-tight">MENU</span>
      <div className="w-5 h-[2px] bg-white" />
    </Button>
  )

  return (
    <>
      {/* Espace réservé sous le menu fixe : hauteur constante.
          S'il rétrécissait quand la bande blanche se masque, le contenu remonterait,
          le navigateur corrigerait le défilement et le menu se réafficherait en boucle (clignotement). */}
      {/* Accueil : pas d'espace réservé, l'en-tête transparent est posé sur le hero */}
      {!isHome && <div className="h-[65px] md:h-[136px] 2xl:h-[141px]" />}

      <header
        className={`${isHome ? "relative bg-white md:absolute md:bg-transparent" : "fixed bg-white"} top-0 left-0 right-0 z-[9999] font-['Inter',_'Segoe_UI',_system-ui,_sans-serif]`}
      >

        {isHome ? (
        /* ── ACCUEIL : pas d'onglets, un seul bouton en haut à droite qui ouvre le menu ── */
        <>
        {/* ── MOBILE : bande blanche, petit logo en haut à gauche, bouton menu en haut à droite ── */}
        <div className="md:hidden flex items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-3 shadow-sm">
          <Link href="/" className="flex flex-shrink-0 items-center">
            <Image
              src={LOGO_PATH}
              alt={BRAND_NAME}
              width={170}
              height={38}
              priority
              className="h-[34px] w-auto"
              style={{ width: "auto" }}
            />
          </Link>
          {menuButton}
        </div>
        <div className="hidden md:block text-white">
          {/* pointer-events-none : la bande transparente ne bloque pas les clics sur le logo du hero en dessous */}
          <div className="pointer-events-none container mx-auto flex justify-end px-4 pt-4 md:px-6">
            {/* Trois fins traits blancs, sans fond ; ils se croisent en ✕ quand le menu est ouvert */}
            <button
              type="button"
              className="pointer-events-auto flex h-12 w-12 flex-col items-center justify-center gap-[5px] opacity-90 transition-opacity hover:opacity-100"
              aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className={`block h-[1.5px] w-[22px] rounded-full bg-white transition-transform duration-300 ${isMobileMenuOpen ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`block h-[1.5px] w-[22px] rounded-full bg-white transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-[1.5px] w-[22px] rounded-full bg-white transition-transform duration-300 ${isMobileMenuOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
        </>
        ) : (
        <>
        {/* ── BANDE BLEUE — Desktop uniquement ── */}
        <div className="hidden md:block bg-gradient-to-r from-(--brand-primary) to-(--brand-primary) text-white shadow-sm">
          <div className="container mx-auto px-6 py-2">
            <div className="flex items-center justify-between gap-6">
              {googleRating}

              <a
                href={`tel:${phoneConfig.tel}`}
                className="text-sm font-semibold hover:text-white/90 transition-all whitespace-nowrap relative z-10 flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-sm"
              >
                <Phone className="w-4 h-4" />
                Appelez-nous : {phoneConfig.display}
              </a>
            </div>
          </div>
        </div>

        {/* ── BANDE BLANCHE — Navigation ── */}
        <div
          className={`bg-white shadow-md overflow-hidden transition-all duration-300 ease-in-out ${showWhiteBand
              ? "max-h-[500px] opacity-100 border-b border-gray-200"
              : "max-h-0 opacity-0 border-b-0"
            }`}
        >
          <div className="container mx-auto px-4 py-3 md:px-6 md:py-4">

            {/* Mobile et tablette / petit écran (bouton MENU) */}
            <div className="2xl:hidden flex items-center justify-between w-full gap-2">
              <a href="/" className="flex items-center flex-shrink-0">
                <Image
                  src={LOGO_PATH}
                  alt={BRAND_NAME}
                  width={230}
                  height={52}
                  className="h-[34px] w-auto md:h-[52px]"
                  style={{ width: "auto" }}
                />
              </a>

              <div className="md:hidden">{menuButton}</div>
              <Button
                size="sm"
                className="hidden md:flex flex-col items-center justify-center bg-gradient-to-r from-(--brand-primary) to-(--brand-primary) text-white hover:opacity-90 p-2 w-12 h-12 rounded-md gap-[3px] flex-shrink-0"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <div className="w-6 h-[2px] bg-white" />
                <span className="text-[8px] font-bold leading-none tracking-tight">MENU</span>
                <div className="w-6 h-[2px] bg-white" />
              </Button>
            </div>

            {/* Grand écran (1536 px et plus) : 5 onglets de chaque côté du logo.
                Grille à 3 colonnes (gauche et droite de même largeur) : le logo reste au centre exact */}
            <div className="hidden 2xl:grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-6">
              <nav className="flex items-center justify-end gap-4 text-[14px] font-semibold whitespace-nowrap">
                {NAV_LEFT.map((item) => <NavLink key={item.href} {...item} active={isActive(item.href)} />)}
              </nav>

              <Link href="/" className="flex items-center">
                <Image
                  src={LOGO_PATH}
                  alt={BRAND_NAME}
                  width={256}
                  height={58}
                  className="h-[58px] w-auto transition-transform duration-300 hover:scale-105"
                  style={{ width: "auto" }}
                />
              </Link>

              <nav className="flex items-center justify-start gap-4 text-[14px] font-semibold whitespace-nowrap">
                {NAV_RIGHT.map((item) => <NavLink key={item.href} {...item} active={isActive(item.href)} />)}
              </nav>
            </div>
          </div>
        </div>
        </>
        )}

        {/* ── PANNEAU DE MENU : tiroir qui glisse depuis la droite (plein écran sur mobile), sur un voile sombre ── */}
        <div className={isHome ? "" : "2xl:hidden"}>
          {/* Voile : un clic à côté du panneau ferme le menu */}
          <div
            className={`fixed inset-0 z-[10000] bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className={`fixed inset-y-0 right-0 z-[10001] flex w-full flex-col bg-white text-(--brand-primary) shadow-2xl transition-transform duration-300 ease-out sm:w-[420px] ${isMobileMenuOpen ? "translate-x-0" : "pointer-events-none translate-x-full"}`}
            inert={!isMobileMenuOpen}
          >
            {/* En-tête du panneau : logo et fermeture */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                {/* Logo du site, version couleur pour le fond blanc */}
                <Image src={LOGO_PATH} alt={BRAND_NAME} width={LOGO_WIDTH} height={LOGO_HEIGHT} sizes="200px" className="h-11 w-auto" style={{ width: "auto" }} />
              </Link>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-(--brand-primary) transition-colors hover:bg-(--brand-accent) hover:text-(--brand-on-accent)"
                aria-label="Fermer le menu"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Pas de défilement : les liens se partagent la hauteur restante, tout tient à l'écran */}
            <nav className="flex min-h-0 flex-1 flex-col overflow-hidden px-5 pt-4 pb-3">
              {/* Nos services : 4 cartes photo, comme les cartes de prestation du site */}
              <p className="mb-3 text-xs font-bold tracking-[0.16em] text-gray-400 uppercase">Nos services</p>
              <div className="grid grid-cols-2 gap-2.5">
                {MENU_SERVICES.map((s) => {
                  const active = isActive(servicePath(s.slug))
                  return (
                    <Link
                      key={s.slug}
                      href={servicePath(s.slug)}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`group relative flex h-[clamp(64px,11dvh,96px)] items-end overflow-hidden rounded-2xl p-3 ${active ? "ring-3 ring-(--brand-accent)" : ""}`}
                    >
                      <Image src={s.image} alt="" fill sizes="190px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                      {/* Voile noir sur toute la photo (comme les photos du site), renforcé en bas sous le nom */}
                      <span className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-black/30" aria-hidden="true" />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" aria-hidden="true" />
                      <span className="relative text-sm font-bold leading-tight text-white">{s.label}</span>
                    </Link>
                  )
                })}
              </div>

              {/* Pages du site : liste simple, onglet actif marqué en bleu vif */}
              <p className="mt-4 mb-1 text-xs font-bold tracking-[0.16em] text-gray-400 uppercase">Menu</p>
              <ul className="flex min-h-0 flex-1 flex-col divide-y divide-gray-100">
                {NAV_MOBILE.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <li key={item.href} className="flex max-h-14 min-h-0 flex-1">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`group flex w-full items-center gap-3 font-semibold transition-colors ${active ? "text-(--brand-primary)" : "text-gray-700 hover:text-(--brand-primary)"}`}
                      >
                        <span className={`h-5 w-1 flex-shrink-0 rounded-full transition-colors ${active ? "bg-(--brand-accent)" : "bg-transparent group-hover:bg-(--brand-accent)"}`} aria-hidden="true" />
                        <span className="flex-1">{item.label}</span>
                        <ChevronRight className="h-4 w-4 text-gray-300 transition-transform group-hover:translate-x-0.5 group-hover:text-(--brand-primary)" aria-hidden="true" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

          </div>
        </div>

      </header>
    </>
  )
}

// Lien du menu ordinateur : onglet actif en bleu marine, souligné en bleu vif ; survol identique
function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative group transition-colors duration-200 ${active ? "text-(--brand-primary)" : "text-gray-700 hover:text-(--brand-primary)"}`}
    >
      {label}
      <span
        className={`absolute bottom-[-6px] left-0 h-[3px] rounded-full bg-(--brand-accent) transition-all duration-200 ${active ? "w-full" : "w-0 group-hover:w-full"}`}
        aria-hidden="true"
      />
    </Link>
  )
}
