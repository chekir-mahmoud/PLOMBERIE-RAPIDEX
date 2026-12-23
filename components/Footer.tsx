import React from "react"
import CurrentYear from "@/components/current-year"
import CookieSettingsLink from "@/components/cookie-settings-link"
import { BRAND_NAME, BRAND_NAME_UPPER, CONTACT_EMAIL, LOGO_HEIGHT, LOGO_WHITE_PATH, LOGO_WIDTH, servicePath } from "@/lib/site"
import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"

interface PhoneConfig {
  tel: string
  display: string
}

interface FooterProps {
  phoneConfig: PhoneConfig
}

// Les prestations (une page par métier ou prestation)
const SERVICES = [
  { slug: "depannage-plomberie", label: "Plomberie" },
  { slug: "depannage-chauffage", label: "Chauffage" },
  { slug: "recherche-fuite-eau", label: "Recherche de fuite" },
  { slug: "debouchage-canalisation", label: "Débouchage de canalisation" },
  { slug: "installation-sanitaire", label: "Installation sanitaire" },
  { slug: "depannage-urgence", label: "Dépannage d'urgence" },
]

const LIENS_UTILES = [
  { href: "/a-propos", label: "À propos" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/blog", label: "Blog" },
  { href: "/zone-intervention", label: "Zones d'intervention" },
  { href: "/foire-aux-questions", label: "FAQ" },
]

const LIENS_LEGAUX = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-confidentialite", label: "Politique de confidentialité" },
  { href: "/cgu", label: "CGU" },
  { href: "/cgv", label: "CGV" },
  { href: "/cookies", label: "Cookies" },
]

// Titre de colonne : petites capitales bleu vif, comme les sur-titres de section du site
function TitreColonne({ children }: { children: React.ReactNode }) {
  return <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-(--brand-accent)">{children}</h4>
}

// Lien de colonne : gris, devient blanc et glisse légèrement vers la droite au survol (aligné sur le titre au repos)
function LienColonne({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="inline-block text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-white">
        {children}
      </a>
    </li>
  )
}

const Footer: React.FC<FooterProps> = ({ phoneConfig }) => {
  return (
    <footer id="contact" className="bg-(--brand-primary) text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid gap-10 pt-14 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-12">
          {/* Marque */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Image
              src={LOGO_WHITE_PATH}
              alt={BRAND_NAME}
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              sizes="244px"
              className="mb-5 h-14 w-auto"
              style={{ width: "auto" }}
            />
            <p className="text-sm leading-relaxed text-slate-400">
              Plomberie Rapidex, votre plombier et chauffagiste à Angers et dans tout le Maine-et-Loire : plomberie, chauffage, recherche de fuite, débouchage de canalisation, installation sanitaire et dépannage d&apos;urgence. Un service rapide, soigné et garanti.
            </p>
          </div>

          {/* Services */}
          <div>
            <TitreColonne>Nos services</TitreColonne>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((ss) => (
                <LienColonne key={ss.label} href={servicePath(ss.slug)}>
                  {ss.label}
                </LienColonne>
              ))}
            </ul>
          </div>

          {/* Liens utiles */}
          <div>
            <TitreColonne>Liens utiles</TitreColonne>
            <ul className="space-y-3 text-sm">
              {LIENS_UTILES.map((l) => (
                <LienColonne key={l.href} href={l.href}>
                  {l.label}
                </LienColonne>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <TitreColonne>Contact</TitreColonne>
            <ul className="space-y-4 text-sm">
              {[
                { Icon: Phone, label: "Téléphone", valeur: phoneConfig.display, href: `tel:${phoneConfig.tel}` },
                { Icon: Mail, label: "E-mail", valeur: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
                { Icon: MapPin, label: "Service disponible", valeur: "Angers et tout le Maine-et-Loire" },
              ].map(({ Icon, label, valeur, href }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/15 text-(--brand-accent)">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">{label}</p>
                    {href ? (
                      <a href={href} className="font-semibold break-all text-white transition-colors hover:text-(--brand-accent)">
                        {valeur}
                      </a>
                    ) : (
                      <p className="font-semibold text-white">{valeur}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Barre du bas : droits et mentions légales */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-slate-400 md:flex-row">
          <p className="text-center md:text-left">
            © <CurrentYear /> {BRAND_NAME_UPPER}. Tous droits réservés. Plombier et chauffagiste à Angers et dans tout le Maine-et-Loire.
          </p>
          <nav aria-label="Informations légales" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {LIENS_LEGAUX.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-(--brand-accent)">
                {l.label}
              </a>
            ))}
            <CookieSettingsLink className="transition-colors hover:text-(--brand-accent)" />
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer
