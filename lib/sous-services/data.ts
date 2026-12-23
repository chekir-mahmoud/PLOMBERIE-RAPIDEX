// ─── SVG paths communs ────────────────────────────────────────────────────────

const homePath = ["M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"]
const shieldPath = ["M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"]
const checkPath = ["M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"]
const boltPath = ["M13 10V3L4 14h7v7l9-11h-7z"]
const clockPath = ["M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"]
const cogPath = ["M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z", "M15 12a3 3 0 11-6 0 3 3 0 016 0z"]
const sunPath = ["M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"]
const dropPath = ["M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"]
const flamePath = ["M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7c1.907 1.477 2.5 3.5 2.5 5.5a8 8 0 01-2.499 6.157z", "M9.879 16.121A3 3 0 1012.015 11c.34.57.554 1.22.554 1.879a3 3 0 01-.69 1.9"]
const searchPath = ["M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"]

export const SVG = { homePath, shieldPath, checkPath, boltPath, clockPath, cogPath, sunPath, dropPath, flamePath, searchPath }

// ─── Photos ───────────────────────────────────────────────────────────────────

export const IMG = {
  plombier: "/images/plomberie/plombier-intervention.webp",
  tuyauterie: "/images/plomberie/plombier-reparation-tuyauterie.webp",
  tuyauterieVannes: "/images/plomberie/tuyauterie-cuivre-vannes.webp",
  tuyauterieCuivre: "/images/plomberie/plombier-tuyauterie-cuivre.webp",
  urgencePlomberie: "/images/plomberie/urgence-plomberie.webp",
  fuite: "/images/plomberie/fuite-eau-canalisation.webp",
  fuiteReparation: "/images/plomberie/reparation-fuite-eau.webp",
  rechercheFuite: "/images/plomberie/reparation-fuite-eau.webp",
  debouchage: "/images/plomberie/debouchage-canalisation.webp",
  siphonLavabo: "/images/plomberie/reparation-siphon-lavabo.webp",
  evacuationEvier: "/images/plomberie/reparation-evacuation-evier.webp",
  debManuel: "/images/plomberie/debouchage-manuel-wc.webp",
  debFuretManuel: "/images/plomberie/debouchage-furet-manuel.webp",
  debFuretElec: "/images/plomberie/debouchage-furet-electrique.webp",
  debHautePression: "/images/plomberie/debouchage-haute-pression.webp",
  debCurage: "/images/plomberie/curage-canalisation-regard.webp",
  debCamera: "/images/plomberie/inspection-camera-canalisation.webp",
  rfThermique: "/images/plomberie/fuite-camera-thermique.webp",
  rfGaz: "/images/plomberie/fuite-gaz-traceur.webp",
  rfPression: "/images/plomberie/fuite-test-de-pression.webp",
  rfCamera: "/images/plomberie/fuite-inspection-camera.webp",
  rfHumidimetre: "/images/plomberie/fuite-humidimetre.webp",
  rfColorant: "/images/plomberie/fuite-colorant-traceur.webp",
  robinetterie: "/images/plomberie/robinetterie-mitigeur.webp",
  collecteur: "/images/plomberie/collecteur-plomberie-multicouche.webp",
  salleDeBain: "/images/plomberie/renovation-salle-de-bain.webp",
  cuisineSalleDeBain: "/images/plomberie/renovation-cuisine-salle-de-bain.webp",
  chauffeEau: "/images/plomberie/chauffe-eau-ballon-eau-chaude.webp",
  chauffeEauDepannage: "/images/plomberie/depannage-chauffe-eau.webp",
  chauffeEauPanne: "/images/plomberie/chauffe-eau-panne.webp",
  chauffeEauFuite: "/images/plomberie/chauffe-eau-fuite.webp",
  chauffeEauInstallation: "/images/plomberie/chauffe-eau-installation.webp",
  chauffeEauRemplacement: "/images/plomberie/chauffe-eau-remplacement.webp",
  chauffeEauDetartrage: "/images/plomberie/chauffe-eau-detartrage.webp",
  chaudiere: "/images/plomberie/chaudiere-gaz-murale.webp",
  chaudierePanne: "/images/plomberie/depannage-chaudiere-en-panne.webp",
  chauffagiste: "/images/plomberie/chauffagiste-intervention-chauffage.webp",
  entretienChaudiere: "/images/plomberie/entretien-chaudiere.webp",
  remplacementChaudiere: "/images/plomberie/remplacement-chaudiere.webp",
  radiateur: "/images/plomberie/radiateur-chauffage-central.webp",
  purgeRadiateur: "/images/plomberie/purge-radiateur.webp",
  pac: "/images/plomberie/pompe-a-chaleur.webp",
  saWc: "/images/plomberie/sanitaire-wc-chasse-eau.webp",
  saBaignoire: "/images/plomberie/sanitaire-baignoire.webp",
  saLavabo: "/images/plomberie/sanitaire-lavabo-vasque.webp",
  saEvier: "/images/plomberie/sanitaire-evier-cuisine.webp",
  saPmr: "/images/plomberie/sanitaire-salle-de-bain-pmr.webp",
  saReseaux: "/images/plomberie/sanitaire-arrivees-evacuations.webp",
  chChaudiere: "/images/plomberie/chauffage-chaudiere-murale.webp",
  chChauffeEau: "/images/plomberie/chauffage-chauffe-eau-electrique.webp",
  chPlancher: "/images/plomberie/chauffage-plancher-chauffant.webp",
}
