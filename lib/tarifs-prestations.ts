// Tarifs de chaque prestation (pages générales et pages ville), affichés en 3 cartes comme sur l'accueil.
// La 1re grille est mise en avant (carte marine, au centre) ; « badge » est l'étiquette posée dessus.
// Prix indicatifs TTC : à garder identiques à ceux de components/sections/tarifs-section.tsx
// et aux schemaOffers de lib/sous-services/plomberie.ts.

export type Ligne = { label: string; sous?: string; prix: string }
// apartir : prix le plus bas de la grille, affiché en grand (« Sur devis » s'il n'y a pas de prix fixe)
export type Grille = { title: string; intro: string; apartir: string; rows: Ligne[]; note: string }

const l = (label: string, prix: string, sous?: string): Ligne => ({ label, prix, sous })
const SUR_DEVIS = "sur devis"

export const TARIFS_PRESTATIONS: Record<string, { badge: string; grilles: [Grille, Grille, Grille] }> = {
  "depannage-plomberie": {
    badge: "Urgence 24h/24",
    grilles: [
      {
        title: "Dépannage de plomberie",
        intro: "Pour une fuite, un bouchon ou une panne.",
        apartir: "69 €",
        rows: [l("Déplacement et diagnostic", "dès 69 €"), l("Mécanisme de chasse d'eau", "dès 79 €"), l("Débouchage WC ou évier", "dès 89 €"), l("Réparation de fuite d'eau", "dès 99 €")],
        note: "Prix selon la panne, les pièces et l'accès.",
      },
      {
        title: "Robinetterie et sanitaires",
        intro: "Pour remplacer un équipement.",
        apartir: "89 €",
        rows: [l("Robinet ou mitigeur", "dès 89 €", "pose"), l("Pose de WC", "dès 190 €"), l("Lavabo ou meuble vasque", "dès 190 €"), l("WC suspendu avec bâti", "dès 490 €")],
        note: "Prix de la pose, hors fourniture.",
      },
      {
        title: "Eau chaude et fuites cachées",
        intro: "Pour le ballon ou une fuite invisible.",
        apartir: "99 €",
        rows: [l("Dépannage de chauffe-eau", "dès 99 €"), l("Groupe de sécurité", "dès 119 €"), l("Recherche de fuite simple", "dès 149 €"), l("Chauffe-eau 200 L posé", "dès 890 €")],
        note: "Prix selon la capacité, le matériel et l'accès.",
      },
    ],
  },
  "depannage-chauffage": {
    badge: "Intervention 7j/7",
    grilles: [
      {
        title: "Dépannage de chauffage",
        intro: "Pour remettre votre chauffage en marche.",
        apartir: "79 €",
        rows: [l("Purge et mise en pression", "dès 79 €"), l("Déplacement et diagnostic", "dès 89 €"), l("Dépannage de chaudière", "dès 99 €"), l("Dépannage de pompe à chaleur", "dès 119 €")],
        note: "Prix hors pièces, selon la marque et le modèle.",
      },
      {
        title: "Entretien annuel",
        intro: "Pour éviter les pannes et consommer moins.",
        apartir: "119 €",
        rows: [l("Chaudière gaz", "dès 119 €"), l("Contrat d'entretien", "dès 129 €/an"), l("Pompe à chaleur", "dès 149 €"), l("Chaudière fioul", "dès 169 €")],
        note: "Prix selon l'énergie et l'appareil.",
      },
      {
        title: "Radiateurs et circuit",
        intro: "Pour retrouver une chaleur homogène.",
        apartir: "290 €",
        rows: [l("Remplacement de circulateur", "dès 290 €"), l("Remplacement de radiateur", "dès 290 €"), l("Désembouage du circuit", "dès 490 €"), l("Nouvelle installation", SUR_DEVIS)],
        note: "Prix selon le matériel et le nombre de radiateurs.",
      },
    ],
  },
  "recherche-fuite-eau": {
    badge: "Rapport inclus",
    grilles: [
      {
        title: "Recherche de fuite",
        intro: "Pour localiser la fuite avec précision.",
        apartir: "149 €",
        rows: [l("Recherche de fuite simple", "dès 149 €"), l("Inspection caméra", "dès 190 €"), l("Recherche non destructive", "dès 290 €"), l("Rapport pour l'assurance", "inclus")],
        note: "Prix selon la méthode de détection et l'accès.",
      },
      {
        title: "Réparation de la fuite",
        intro: "Pour réparer une fois la fuite trouvée.",
        apartir: "79 €",
        rows: [l("Mécanisme de chasse d'eau", "dès 79 €"), l("Robinet ou mitigeur", "dès 89 €", "pose"), l("Réparation de fuite d'eau", "dès 99 €"), l("Groupe de sécurité", "dès 119 €")],
        note: "Prix selon les pièces et l'accès.",
      },
      {
        title: "Cas particuliers",
        intro: "Pour les installations plus complexes.",
        apartir: "Sur devis",
        rows: [l("Plancher chauffant", SUR_DEVIS), l("Copropriété", SUR_DEVIS), l("Locaux professionnels", SUR_DEVIS), l("Devis", "gratuit")],
        note: "Prix selon la surface et la configuration.",
      },
    ],
  },
  "debouchage-canalisation": {
    badge: "Urgence 24h/24",
    grilles: [
      {
        title: "Débouchage courant",
        intro: "Pour un appareil bouché dans le logement.",
        apartir: "89 €",
        rows: [l("WC", "dès 89 €"), l("Évier ou lavabo", "dès 89 €"), l("Douche ou baignoire", "dès 89 €"), l("Sanibroyeur", "dès 129 €")],
        note: "Prix selon l'importance du bouchon.",
      },
      {
        title: "Bouchon important",
        intro: "Pour une canalisation bouchée en profondeur.",
        apartir: "149 €",
        rows: [l("Furet électrique", "dès 149 €"), l("Hydrocurage haute pression", "dès 190 €"), l("Colonne d'immeuble", SUR_DEVIS), l("Regard extérieur", SUR_DEVIS)],
        note: "Prix selon la longueur et l'accès.",
      },
      {
        title: "Contrôle et réparation",
        intro: "Pour les bouchons qui reviennent.",
        apartir: "190 €",
        rows: [l("Inspection caméra", "dès 190 €"), l("Hydrocurage d'entretien", "dès 190 €"), l("Réparation de canalisation", SUR_DEVIS), l("Devis", "gratuit")],
        note: "Prix selon l'état de la canalisation.",
      },
    ],
  },
  "depannage-urgence": {
    badge: "Urgence 24h/24",
    grilles: [
      {
        title: "Urgence plomberie",
        intro: "Pour une fuite ou un débordement.",
        apartir: "69 €",
        rows: [l("Déplacement et diagnostic", "dès 69 €"), l("Débouchage WC ou évier", "dès 89 €"), l("Réparation de fuite d'eau", "dès 99 €"), l("Groupe de sécurité", "dès 119 €")],
        note: "Prix selon l'heure, la panne et les pièces.",
      },
      {
        title: "Urgence chauffage",
        intro: "Pour une chaudière arrêtée.",
        apartir: "79 €",
        rows: [l("Purge et mise en pression", "dès 79 €"), l("Déplacement et diagnostic", "dès 89 €"), l("Dépannage de chaudière", "dès 99 €"), l("Dépannage de pompe à chaleur", "dès 119 €")],
        note: "Prix hors pièces, selon l'heure et la marque.",
      },
      {
        title: "Urgence eau chaude",
        intro: "Pour un ballon en panne ou qui fuit.",
        apartir: "99 €",
        rows: [l("Dépannage de chauffe-eau", "dès 99 €"), l("Résistance et thermostat", "dès 169 €"), l("Chauffe-eau 200 L posé", "dès 890 €"), l("Autre capacité", SUR_DEVIS)],
        note: "Prix selon l'heure, la capacité et l'accès.",
      },
    ],
  },
  "chauffe-eau": {
    badge: "Toutes marques",
    grilles: [
      {
        title: "Dépannage de chauffe-eau",
        intro: "Pour retrouver de l'eau chaude.",
        apartir: "99 €",
        rows: [l("Diagnostic et dépannage", "dès 99 €"), l("Groupe de sécurité", "dès 119 €"), l("Détartrage", "dès 149 €"), l("Résistance et thermostat", "dès 169 €")],
        note: "Prix selon la panne et les pièces.",
      },
      {
        title: "Chauffe-eau électrique",
        intro: "Pour remplacer un ballon percé ou ancien.",
        apartir: "890 €",
        rows: [l("Ballon 200 L posé", "dès 890 €"), l("Autre capacité", SUR_DEVIS), l("Évacuation de l'ancien", "incluse"), l("Devis", "gratuit")],
        note: "Prix selon la capacité et l'emplacement.",
      },
      {
        title: "Chauffe-eau thermodynamique",
        intro: "Pour consommer moins d'électricité.",
        apartir: "Sur devis",
        rows: [l("Fourniture et pose", SUR_DEVIS), l("Conseil sur le modèle", "gratuit"), l("Évacuation de l'ancien", "incluse"), l("Devis", "gratuit")],
        note: "Prix selon le modèle et la configuration.",
      },
    ],
  },
  "installation-sanitaire": {
    badge: "Hors fourniture",
    grilles: [
      {
        title: "Pose de sanitaires",
        intro: "Pour installer ou remplacer un équipement.",
        apartir: "89 €",
        rows: [l("Robinetterie", "dès 89 €"), l("Pose de WC", "dès 190 €"), l("Lavabo ou meuble vasque", "dès 190 €"), l("WC suspendu avec bâti", "dès 490 €")],
        note: "Prix de main-d'œuvre, selon l'installation existante.",
      },
      {
        title: "Réparation de sanitaires",
        intro: "Pour réparer plutôt que remplacer.",
        apartir: "69 €",
        rows: [l("Déplacement et diagnostic", "dès 69 €"), l("Mécanisme de chasse d'eau", "dès 79 €"), l("Débouchage WC ou évier", "dès 89 €"), l("Réparation de fuite d'eau", "dès 99 €")],
        note: "Prix selon la panne et les pièces.",
      },
      {
        title: "Salle de bain",
        intro: "Pour rénover ou adapter la pièce.",
        apartir: "Sur devis",
        rows: [l("Baignoire remplacée par une douche", SUR_DEVIS), l("Douche à l'italienne", SUR_DEVIS), l("Rénovation complète", SUR_DEVIS), l("Devis", "gratuit")],
        note: "Prix selon la surface et les équipements.",
      },
    ],
  },
  "entretien-chaudiere": {
    badge: "Attestation incluse",
    grilles: [
      {
        title: "Entretien de chaudière",
        intro: "Pour votre visite annuelle obligatoire.",
        apartir: "119 €",
        rows: [l("Chaudière gaz", "dès 119 €"), l("Contrat d'entretien", "dès 129 €/an"), l("Chaudière fioul", "dès 169 €"), l("Attestation d'entretien", "incluse")],
        note: "Prix selon l'énergie et l'appareil.",
      },
      {
        title: "Circuit et pompe à chaleur",
        intro: "Pour un chauffage efficace et homogène.",
        apartir: "79 €",
        rows: [l("Purge et mise en pression", "dès 79 €"), l("Entretien pompe à chaleur", "dès 149 €"), l("Remplacement de circulateur", "dès 290 €"), l("Désembouage du circuit", "dès 490 €")],
        note: "Prix selon l'installation.",
      },
      {
        title: "Dépannage",
        intro: "Pour une panne entre deux entretiens.",
        apartir: "89 €",
        rows: [l("Déplacement et diagnostic", "dès 89 €"), l("Dépannage de chaudière", "dès 99 €"), l("Dépannage de pompe à chaleur", "dès 119 €"), l("Remplacement de radiateur", "dès 290 €")],
        note: "Prix hors pièces, selon la marque et le modèle.",
      },
    ],
  },
  "pompe-a-chaleur": {
    badge: "Étude gratuite",
    grilles: [
      {
        title: "Installation",
        intro: "Pour remplacer votre ancien chauffage.",
        apartir: "Sur devis",
        rows: [l("Étude de faisabilité", "gratuite"), l("PAC air/eau installée", SUR_DEVIS), l("PAC air/air", SUR_DEVIS, "réversible"), l("Ballon thermodynamique", SUR_DEVIS)],
        note: "Prix selon le logement et les émetteurs.",
      },
      {
        title: "Entretien et circuit",
        intro: "Pour garder un bon rendement.",
        apartir: "79 €",
        rows: [l("Purge et mise en pression", "dès 79 €"), l("Entretien de pompe à chaleur", "dès 149 €"), l("Désembouage du circuit", "dès 490 €"), l("Devis", "gratuit")],
        note: "Prix selon l'installation.",
      },
      {
        title: "Dépannage",
        intro: "Pour une panne ou une perte de chaleur.",
        apartir: "89 €",
        rows: [l("Déplacement et diagnostic", "dès 89 €"), l("Dépannage de pompe à chaleur", "dès 119 €"), l("Remplacement de circulateur", "dès 290 €"), l("Remplacement de radiateur", "dès 290 €")],
        note: "Prix hors pièces, selon la marque et le modèle.",
      },
    ],
  },
}
