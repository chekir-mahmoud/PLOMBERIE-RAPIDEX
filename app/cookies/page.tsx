"use client"

import { CONTACT_EMAIL } from "@/lib/site"
import LegalPage from "@/components/legal-page"
import CookieSettingsLink from "@/components/cookie-settings-link"
import { DEFAULT_PHONE } from "@/lib/phone-config"

export default function Cookies() {
  const phoneConfig = DEFAULT_PHONE

  return (
    <LegalPage
      title="Politique de cookies"
      intro="Les cookies utilisés sur notre site, leur utilité et la façon de gérer vos préférences."
      current="/cookies"
    >
        <section>
          <h2>Qu'est-ce qu'un cookie ?</h2>
          <p>
            Un cookie est un petit fichier texte déposé sur votre appareil (ordinateur, smartphone, tablette) lors de la consultation d'un site. Il permet de mémoriser certaines informations, comme vos préférences ou la façon dont vous êtes arrivé sur le site.
          </p>
        </section>

        <section>
          <h2>Le bandeau de consentement</h2>
          <p>
            Lors de votre première visite, un bandeau vous propose trois choix, présentés au même niveau : <strong>Tout accepter</strong>, <strong>Tout refuser</strong> ou <strong>Personnaliser</strong> (choix catégorie par catégorie).
          </p>
          <p>
            Tant que vous n'avez pas fait de choix, aucun cookie de mesure d'audience ou de publicité n'est déposé : tout est refusé par défaut. Refuser est aussi simple qu'accepter et n'empêche pas d'utiliser le site.
          </p>
        </section>

        <section>
          <h2>Catégories de cookies</h2>
          <ul>
            <li>
              <strong>Cookies essentiels (toujours actifs) :</strong> nécessaires au fonctionnement du site. Le cookie <em>adv_consent</em> mémorise votre choix concernant les cookies (durée : 6 mois). Il ne sert à aucun suivi.
            </li>
            <li>
              <strong>Publicité (soumis à consentement) :</strong> Google Ads, pour mesurer les demandes générées par nos annonces (envoi d'un formulaire de devis, clic sur un numéro de téléphone ou sur WhatsApp). Cookies concernés : <em>_gcl_au</em> et <em>_gcl_aw</em> (90 jours), ainsi que des cookies déposés par Google sur ses propres domaines.
            </li>
          </ul>
          <p>Nous n'utilisons aucun outil de mesure d'audience (statistiques de fréquentation).</p>
        </section>

        <section>
          <h2>Durée de conservation de votre choix</h2>
          <p>
            Votre choix (acceptation, refus ou personnalisation) est conservé pendant <strong>6 mois</strong>. Il est relu à chaque ouverture de page. À l'issue de ce délai, le bandeau vous est de nouveau proposé.
          </p>
        </section>

        <section>
          <h2>Google Consent Mode</h2>
          <p>
            Notre site utilise le mode Consentement de Google (version 2). Avant le chargement de tout outil Google, les autorisations suivantes sont réglées sur « refusé » : stockage publicitaire (<em>ad_storage</em>), envoi de données utilisateur à Google à des fins publicitaires (<em>ad_user_data</em>), personnalisation des annonces (<em>ad_personalization</em>) et mesure d'audience (<em>analytics_storage</em>, qui reste toujours refusée).
          </p>
          <p>
            Les autorisations publicitaires ne passent à « accordé » que si vous acceptez la catégorie Publicité. En cas de refus, Google Ads ne dépose ni ne lit de cookies ; ils peuvent seulement envoyer des signaux techniques sans cookie et sans identifiant, que Google utilise de façon agrégée.
          </p>
        </section>

        <section>
          <h2>Conversions améliorées Google Ads</h2>
          <p>
            Si vous avez accepté les cookies publicitaires et que vous renseignez votre adresse e-mail dans un formulaire de devis envoyé avec succès, cette adresse peut être transmise à Google Ads sous forme <strong>hachée</strong> (algorithme SHA-256, procédé à sens unique qui la rend illisible). Google l'utilise uniquement pour attribuer la demande à une annonce, sans la conserver en clair.
          </p>
          <p>
            Aucune donnée personnelle n'est transmise si vous refusez les cookies publicitaires, si l'envoi du formulaire échoue, ou lors d'un simple clic sur un numéro de téléphone ou sur WhatsApp.
          </p>
        </section>

        <section>
          <h2>Modifier ou retirer votre consentement</h2>
          <p>
            Vous pouvez modifier votre choix ou retirer votre consentement à tout moment, aussi simplement que vous l'avez donné, via le lien « Gérer les cookies » présent en bas de chaque page, ou directement ici :{" "}
            <CookieSettingsLink className="font-semibold text-[#001E56] underline decoration-[#0193F7] decoration-2 underline-offset-4" />.
          </p>
          <p>
            En cas de retrait, les cookies Google déposés par notre site sont supprimés. Vous pouvez aussi supprimer les cookies depuis les paramètres de votre navigateur (Chrome, Firefox, Safari, Edge : rubrique « Confidentialité »).
          </p>
        </section>

        <section>
          <h2>Politiques des services concernés</h2>
          <ul>
            <li>
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Règles de confidentialité de Google</a>
            </li>
            <li>
              <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Utilisation des cookies par Google pour la publicité</a>
            </li>
            <li>
              <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Mon centre publicitaire Google (préférences publicitaires)</a>
            </li>
          </ul>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Pour toute question concernant notre politique de cookies :<br />
            <strong>Email :</strong> {CONTACT_EMAIL}<br />
            <strong>Téléphone :</strong> {phoneConfig.display}
          </p>
        </section>
    </LegalPage>
  )
}
