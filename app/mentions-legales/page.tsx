"use client"

import Link from "next/link"
import LegalPage from "@/components/legal-page"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import { BRAND_NAME_UPPER, CONTACT_EMAIL, LEGAL, LEGAL_ADDRESS, SITE_URL } from "@/lib/site"

export default function MentionsLegales() {
  const phoneConfig = DEFAULT_PHONE

  return (
    <LegalPage
      title="Mentions légales"
      intro="Informations sur l'éditeur, l'hébergeur et les conditions d'utilisation du site Plomberie Rapidex."
      current="/mentions-legales"
    >
        <section>
          <h2>Informations légales</h2>
          <p>
            <strong>Nom commercial :</strong> {BRAND_NAME_UPPER}<br />
            <strong>Raison sociale :</strong> {LEGAL.owner} ({LEGAL.status})<br />
            <strong>Numéro SIREN :</strong> {LEGAL.siren}<br />
            <strong>Numéro SIRET :</strong> {LEGAL.siret} (siège social)<br />
            <strong>Adresse :</strong> {LEGAL_ADDRESS} ({LEGAL.region}), France<br />
            <strong>Date de création :</strong> {LEGAL.creationDate}<br />
            <strong>Téléphone :</strong> {phoneConfig.display}<br />
            <strong>Email :</strong> {CONTACT_EMAIL}
          </p>
        </section>

        <section>
          <h2>Directeur de la publication</h2>
          <p>
            Le directeur de la publication du site {SITE_URL.replace("https://", "")} est {LEGAL.owner}, {LEGAL.status.toLowerCase()} exerçant sous le nom commercial {BRAND_NAME_UPPER}.
          </p>
        </section>

        <section>
          <h2>Hébergeur du site</h2>
          <p>
            <strong>Hébergeur :</strong> Vercel Inc.<br />
            <strong>Adresse :</strong> 340 S Lemon Ave, Walnut, CA 91789, USA<br />
            <strong>Site :</strong> www.vercel.com
          </p>
        </section>

        <section>
          <h2>Propriété intellectuelle</h2>
          <p>
            L'ensemble des éléments présents sur le site www.plomberie-rapidex.fr, notamment les textes, images, graphismes, logos et leurs mises en forme constituent des œuvres de l'esprit protégées par les dispositions du code français de la propriété intellectuelle et du code de la propriété industrielle.
          </p>
          <p>
            Toute reproduction, modification ou exploitation totale ou partielle des contenus et des marques sans l'accord préalable et écrit de PLOMBERIE RAPIDEX est strictement interdite.
          </p>
        </section>

        <section>
          <h2>Responsabilité</h2>
          <p>
            PLOMBERIE RAPIDEX s'efforce d'assurer l'exactitude et la mise à jour des informations publiées sur ce site. Néanmoins, PLOMBERIE RAPIDEX ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition sur ce site.
          </p>
          <p>
            En conséquence, PLOMBERIE RAPIDEX décline toute responsabilité pour tout dommage ou préjudice de quelque nature que ce soit, direct ou indirect, susceptible de résulter de l'accès ou de l'utilisation du site.
          </p>
        </section>

        <section>
          <h2>Liens externes</h2>
          <p>
            Le site www.plomberie-rapidex.fr peut contenir des liens vers d'autres sites Internet. PLOMBERIE RAPIDEX n'est pas responsable du contenu de ces sites externes. L'accès à ces sites externes se fait sous la responsabilité exclusive de l'utilisateur.
          </p>
        </section>

        <section>
          <h2>Données personnelles</h2>
          <p>
            Pour plus d'informations sur le traitement de vos données personnelles, veuillez consulter notre <Link href="/politique-confidentialite">politique de confidentialité</Link>.
          </p>
        </section>

        <section>
          <h2>Droit applicable</h2>
          <p>
            Le site www.plomberie-rapidex.fr et son contenu sont soumis aux lois françaises. Tout litige relatif à ce site est soumis à la compétence exclusive des tribunaux français.
          </p>
        </section>
    </LegalPage>
  )
}
