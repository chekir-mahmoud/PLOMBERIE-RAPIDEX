// AVIS CLIENTS
// ⚠️ AVIS PROVISOIRES : les prénoms et les textes ci-dessous sont des exemples, à remplacer avant publication
// par de vrais avis clients (copiés depuis votre fiche Google).
// ⚠️ Les entrées marquées aRemplacer ne sont pas de vrais clients : elles s'affichent comme
// « Exemple d'intervention » (sans nom, sans étoiles, sans date). Remplacez-les par vos vrais
// avis (copiés depuis votre fiche Google) avec aRemplacer: false (et google: true pour le logo
// Google) : ils s'affichent alors comme des avis clients.

export interface AvisClient {
  name: string
  location: string
  rating: number
  text: string
  date: string
  service: string
  google?: boolean
  aRemplacer?: boolean
}


const TOUS_LES_AVIS: AvisClient[] = [
  {
    name: "Julien M.",
    location: "Angers (49)",
    rating: 5,
    text: "Fuite sous l'évier un dimanche soir, le plombier est arrivé rapidement et a tout réparé le soir même. Le prix était celui annoncé au téléphone. Je recommande !",
    date: "",
    service: "Fuite d'eau",
    aRemplacer: true,
  },
  {
    name: "Camille R.",
    location: "Angers (49)",
    rating: 5,
    text: "Chaudière en panne en plein mois de janvier. Intervention dans la matinée, panne trouvée tout de suite et chauffage relancé. Très professionnel, je recommande vivement.",
    date: "",
    service: "Dépannage chaudière",
    aRemplacer: true,
  },
  {
    name: "Nicolas B.",
    location: "Avrillé (49)",
    rating: 5,
    text: "WC bouchés, un vrai casse-tête… Le plombier a réglé le problème en un rien de temps et m'a donné de bons conseils pour que ça ne recommence pas. Merci !",
    date: "",
    service: "Débouchage WC",
    aRemplacer: true,
  },
  {
    name: "Élodie G.",
    location: "Trélazé (49)",
    rating: 5,
    text: "Plus d'eau chaude du jour au lendemain. Diagnostic clair, résistance changée et eau chaude retrouvée le soir même. Je recommande sans hésiter.",
    date: "",
    service: "Chauffe-eau",
    aRemplacer: true,
  },
  {
    name: "Thomas L.",
    location: "Les Ponts-de-Cé (49)",
    rating: 5,
    text: "Une tache au plafond qui grandissait : la fuite a été trouvée sans rien casser, et le rapport envoyé à mon assurance. Sérieux et efficace, je recommande.",
    date: "",
    service: "Recherche de fuite",
    aRemplacer: true,
  },
  {
    name: "Sandrine P.",
    location: "Saint-Barthélemy-d'Anjou (49)",
    rating: 5,
    text: "Entretien de ma chaudière fait avec soin, explications claires et attestation remise sur place. Ponctuel et très aimable. Je le referai appeler l'an prochain.",
    date: "",
    service: "Entretien chaudière",
    aRemplacer: true,
  },
  {
    name: "Antoine C.",
    location: "Cholet (49)",
    rating: 5,
    text: "Remplacement de la baignoire par une douche extra-plate pour ma mère. Travail propre, délais respectés et chantier laissé impeccable. Je recommande !",
    date: "",
    service: "Installation sanitaire",
    aRemplacer: true,
  },
  {
    name: "Marie-Laure D.",
    location: "Saumur (49)",
    rating: 5,
    text: "Radiateurs froids et bruyants depuis des semaines. Après le passage du chauffagiste, tout chauffe à nouveau et sans bruit. Merci pour la rapidité !",
    date: "",
    service: "Chauffage",
    aRemplacer: true,
  },
  {
    name: "Kévin H.",
    location: "Beaucouzé (49)",
    rating: 5,
    text: "Mon évier se vidait de plus en plus mal. Canalisation débouchée et nettoyée en une seule visite, prix raisonnable. Je recommande ce plombier.",
    date: "",
    service: "Débouchage canalisation",
    aRemplacer: true,
  },
  {
    name: "Isabelle F.",
    location: "Bouchemaine (49)",
    rating: 5,
    text: "Nous avons remplacé notre vieille chaudière fioul par une pompe à chaleur. Très bons conseils, installation soignée et suivi après la pose. Très satisfaits !",
    date: "",
    service: "Pompe à chaleur",
    aRemplacer: true,
  },
  {
    name: "Romain T.",
    location: "Écouflant (49)",
    rating: 5,
    text: "Ma chasse d'eau coulait sans arrêt. Mécanisme changé en moins d'une heure, plombier sympathique et efficace. Je recommande !",
    date: "",
    service: "Plomberie",
    aRemplacer: true,
  },
  {
    name: "Nathalie V.",
    location: "Segré-en-Anjou Bleu (49)",
    rating: 5,
    text: "Le groupe de sécurité de mon chauffe-eau fuyait en permanence. Remplacé rapidement, travail propre et prix correct. Je recommande Plomberie Rapidex.",
    date: "",
    service: "Chauffe-eau",
    aRemplacer: true,
  },
]


// Vrais avis et exemples d'interventions (affichés différemment, voir testimonials-section)
export const INTERVENTIONS: AvisClient[] = TOUS_LES_AVIS

// Avis affichés sur une page département : uniquement des villes de ce département.
//  - vrais avis : seulement ceux dont la ville est dans le département (« Avrillé (49) »),
//    leur lieu n'est jamais modifié ;
//  - exemples d'interventions (aRemplacer) : rattachés tour à tour aux villes du département.
export function avisPourDepartement(
  departmentCode: string,
  cities: { name: string }[],
): AvisClient[] {
  // Villes réparties sur toute la liste (évite de répéter la même ville)
  const provisoires = INTERVENTIONS.filter((a) => a.aRemplacer).length
  const stride = Math.max(1, Math.floor(cities.length / Math.max(provisoires, 1)))
  let i = 0
  return INTERVENTIONS.flatMap((avis) => {
    if (!avis.aRemplacer) return avis.location.endsWith(`(${departmentCode})`) ? [avis] : []
    const city = cities[(i++ * stride) % Math.max(cities.length, 1)]
    return city ? [{ ...avis, location: `${city.name} (${departmentCode})` }] : []
  })
}
