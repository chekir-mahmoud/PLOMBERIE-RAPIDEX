"use client"

import { CONTACT_EMAIL } from "@/lib/site"
import Link from "next/link"
import LegalPage from "@/components/legal-page"
import { DEFAULT_PHONE } from "@/lib/phone-config"

export default function PolitiqueConfidentialite() {
  const phoneConfig = DEFAULT_PHONE

  return (
    <LegalPage
      title="Politique de confidentialité"
      intro="Comment nous collectons, utilisons et protégeons vos données personnelles, et comment exercer vos droits."
      current="/politique-confidentialite"
    >
        <section>
          <h2>Introduction</h2>
          <p>
            PLOMBERIE RAPIDEX s'engage à respecter votre vie privée et à protéger vos données personnelles. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations.
          </p>
        </section>

        <section>
          <h2>Responsable du traitement</h2>
          <p>
            Le responsable du traitement de vos données personnelles est PLOMBERIE RAPIDEX, joignable par email à {CONTACT_EMAIL} ou par téléphone au {phoneConfig.display}.
          </p>
        </section>

        <section>
          <h2>Données collectées</h2>
          <p>Nous collectons les données suivantes :</p>
          <ul>
            <li>Informations d'identification (nom, prénom, email, téléphone)</li>
            <li>Adresse et localisation</li>
            <li>Informations sur vos demandes de service</li>
            <li>Données de navigation et d'utilisation du site</li>
            <li>Données de paiement (traitées de manière sécurisée)</li>
          </ul>
        </section>

        <section>
          <h2>Utilisation des données</h2>
          <p>Vos données personnelles sont utilisées pour :</p>
          <ul>
            <li>Traiter et honorer vos demandes de service</li>
            <li>Vous envoyer des confirmations et des mises à jour</li>
            <li>Améliorer notre service et notre site web</li>
            <li>Vous contacter avec des offres pertinentes (avec votre consentement)</li>
            <li>Respecter nos obligations légales</li>
          </ul>
        </section>

        <section>
          <h2>Base légale du traitement</h2>
          <p>
            Le traitement de vos données personnelles repose sur : l'exécution d'un contrat, votre consentement, ou nos intérêts légitimes conformément au RGPD.
          </p>
        </section>

        <section>
          <h2>Partage des données</h2>
          <p>
            Vos données personnelles ne sont pas vendues à des tiers. Elles peuvent être partagées avec :
          </p>
          <ul>
            <li>Nos partenaires professionnels (prestataires de service)</li>
            <li>Les autorités compétentes si requis par la loi</li>
            <li>Notre hébergeur (Vercel) pour des raisons techniques</li>
          </ul>
        </section>

        <section>
          <h2>Sécurité des données</h2>
          <p>
            PLOMBERIE RAPIDEX met en place des mesures techniques et organisationnelles pour protéger vos données contre l'accès non autorisé, la modification ou la destruction. Nous utilisons le chiffrement SSL et d'autres technologies de sécurité.
          </p>
        </section>

        <section>
          <h2>Droits des utilisateurs</h2>
          <p>Vous avez le droit de :</p>
          <ul>
            <li>Accéder à vos données personnelles</li>
            <li>Corriger vos données inexactes</li>
            <li>Supprimer vos données</li>
            <li>Retirer votre consentement</li>
            <li>Obtenir une copie de vos données</li>
            <li>Vous opposer au traitement de vos données</li>
          </ul>
          <p>
            Pour exercer ces droits, contactez-nous à : {CONTACT_EMAIL}
          </p>
        </section>

        <section>
          <h2>Publicité (Google Ads)</h2>
          <p>
            Avec votre accord, nous utilisons Google Ads (édité par Google Ireland Limited) pour mesurer les demandes de devis, appels et contacts WhatsApp issus de nos annonces. Cet outil est chargé via Google Tag Manager et respecte le mode Consentement de Google (version 2) : tout est refusé par défaut et n'est activé que si vous acceptez. Nous n'utilisons aucun outil de mesure d'audience.
          </p>
          <p>
            <strong>Conversions améliorées :</strong> si vous acceptez les cookies publicitaires et indiquez votre e-mail dans un formulaire de devis envoyé avec succès, cette adresse est transmise à Google Ads sous forme hachée (SHA-256), uniquement pour mesurer l'efficacité de nos annonces. Base légale : votre consentement. Aucune donnée personnelle n'est transmise lors d'un clic sur un numéro de téléphone ou sur WhatsApp.
          </p>
          <p>
            Ces données peuvent être traitées par Google en dehors de l'Union européenne, dans le cadre des garanties prévues par le RGPD (Data Privacy Framework UE–États-Unis et clauses contractuelles types). Voir les{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">règles de confidentialité de Google</a> et la page{" "}
            <a href="https://business.safety.google/privacy/" target="_blank" rel="noopener noreferrer">Google Business Data Responsibility</a>.
          </p>
        </section>

        <section>
          <h2>Cookies</h2>
          <p>
            Votre choix concernant les cookies est conservé 6 mois. Vous pouvez le modifier ou retirer votre consentement à tout moment via le lien « Gérer les cookies » en bas de chaque page. Voir notre <Link href="/cookies">politique de cookies</Link> pour le détail des cookies utilisés.
          </p>
        </section>

        <section>
          <h2>Rétention des données</h2>
          <p>
            Vos données personnelles sont conservées aussi longtemps que nécessaire pour fournir nos services et respecter nos obligations légales. Généralement, nous conservons les données pendant 3 ans après la dernière interaction.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Pour toute question concernant cette politique, contactez-nous :<br />
            <strong>Email :</strong> {CONTACT_EMAIL}<br />
            <strong>Téléphone :</strong> {phoneConfig.display}
          </p>
        </section>
    </LegalPage>
  )
}
