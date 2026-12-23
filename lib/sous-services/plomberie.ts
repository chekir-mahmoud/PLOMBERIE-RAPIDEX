// Prestations : contenu des pages générales (/plomberie, /chauffage…, servies par app/nos-services/[slug]) et des pages ville /[departement]/[ville]/…
import { IMG, SVG } from "./data"


// ─── Types ────────────────────────────────────────────────────────────────────

export interface ServiceCard {
  title: string
  desc: (city: string) => string
  image: string
  svgPaths: string[]
}

export interface SeoBlock {
  title: (city: string) => string
  text: (city: string) => string
  image: string
  imageAlt: (city: string) => string
}

export interface SchemaOffer {
  name: string
  desc: (city: string, url: string) => string
  price?: string
  unit?: string
}

export interface SousServiceConfig {
  slug: string
  label: string
  heroImage: string
  // Image de partage (Facebook, WhatsApp) si différente de la photo de fond du haut de page
  ogImage?: string
  aboutImage: string
  // Photo de « Notre engagement » si différente de celle commune à toutes les pages
  engagementImage?: string
  title: (city: string, cp: string) => string
  metaDescription: (city: string, deptName: string) => string
  h1: (city: string) => string
  heroCardBadge: string
  heroCardTitle: string
  heroCardSub: string
  heroUrgence: string
  heroIntro: (city: string) => string
  heroSpecialiste: (city: string) => string
  checkpoints: string[]
  messagePlaceholder: string
  aboutTitle: (city: string) => string
  aboutParagraph: (city: string) => string
  ctaTitle: (city: string) => string
  ctaText: (city: string) => string
  faqSectionTitle: string
  faqItems: { q: (city: string) => string; a: (city: string) => string }[]
  knowsAbout: string[]
  schemaName: (city: string) => string
  schemaDescription: (city: string, cp: string) => string
  schemaKeywords: (city: string, cp: string) => string
  schemaSlogan: string
  schemaOffers: SchemaOffer[]
  tarifTitle: (city: string) => string
  tarifSubtitle: string
  serviceCards: ServiceCard[]
  // Textes de l'ancienne section « En détail » (retirée des pages) : conservés ici, plus affichés
  seoBlocks: SeoBlock[]
  quoteFormTitle: string
  quoteFormSubtitle: string
  // Section « Comment ça marche ? » : titre, étape 1 (contact) et étape 3 (intervention) propres à la prestation
  etapes: { titre: string; contact: string; intervention: string }
}

const { homePath, shieldPath, checkPath, boltPath, clockPath, cogPath, sunPath, dropPath, flamePath, searchPath } = SVG

// ─── Prestations ──────────────────────────────────────────────────────────────
// Les textes sont écrits pour une ville (« à Angers ») : la version générale
// (/plomberie, /chauffage…) remplace automatiquement la mention de lieu.

export const SOUS_SERVICES: SousServiceConfig[] = [

  // ── 1. Plombier (dépannage plomberie) ──────────────────────────────────────
  {
    slug: "depannage-plomberie",
    label: "Plombier",
    heroImage: IMG.urgencePlomberie,
    aboutImage: IMG.plombier,
    title: (city, cp) => `Plombier à ${city} (${cp}) 24h/24 et 7j/7 | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Plombier à ${city} ${dept} 24h/24 et 7j/7 : fuite d'eau, WC bouché, chauffe-eau en panne, robinetterie. Intervention rapide, devis gratuit avant travaux.`,
    h1: (city) => `Plombier à ${city}`,
    heroCardBadge: "Devis gratuit avant intervention",
    heroCardTitle: "Plombier d'urgence",
    heroCardSub: "Fuite d'eau, canalisation bouchée, chauffe-eau, robinetterie",
    heroUrgence: "Fuite d'eau ? Intervention d'urgence 24h/24 et 7j/7, même le week-end",
    heroIntro: (city) => `Fuite sous l'évier, WC bouché, ballon d'eau chaude en panne ou robinet qui goutte à ${city} ? Nos plombiers interviennent en urgence 24h/24 et 7j/7 pour stopper la fuite, réparer la panne et remettre votre installation en service.`,
    heroSpecialiste: (city) => `Votre plombier de confiance à ${city}`,
    checkpoints: [
      "Intervention d'urgence 24h/24 et 7j/7",
      "Plombiers qualifiés et assurés",
      "Pièces courantes dans le véhicule",
      "Devis gratuit avant travaux",
    ],
    messagePlaceholder: "Décrivez le problème (fuite, WC ou évier bouché, chauffe-eau, robinet, pièce concernée, urgence...)",
    aboutTitle: (city) => `Votre plombier à ${city}`,
    aboutParagraph: (city) => `Nos plombiers interviennent à ${city} et ses environs pour tous les travaux et dépannages de plomberie : fuite d'eau sur canalisation, raccord ou flexible, robinet ou mitigeur qui goutte, chasse d'eau qui coule en continu, WC, évier, douche ou baignoire bouchés, chauffe-eau électrique ou thermodynamique en panne, groupe de sécurité qui fuit. Chaque intervention commence par un diagnostic précis : nous localisons l'origine du problème, coupons l'arrivée d'eau si nécessaire et vous remettons un devis clair avant toute réparation. Le véhicule d'intervention contient les pièces les plus courantes (joints, raccords, flexibles, mécanismes de chasse, cartouches de mitigeur, groupes de sécurité), ce qui permet de réparer le plus souvent en une seule visite. Particuliers, propriétaires bailleurs, syndics et professionnels : nous intervenons rapidement, proprement et avec des travaux garantis.`,
    ctaTitle: (city) => `Besoin d'un plombier à ${city} ? Appelez-nous`,
    ctaText: (city) => `Nos plombiers interviennent à ${city} 24h/24 et 7j/7 pour les fuites, les canalisations bouchées et toutes les pannes de plomberie. Diagnostic clair, devis gratuit avant intervention, travaux garantis.`,
    faqSectionTitle: "Tout savoir sur nos interventions de plomberie",
    faqItems: [
      { q: (c) => `Combien coûte l'intervention d'un plombier à ${c} ?`, a: () => `Le déplacement et le diagnostic sont proposés dès 69 €, une réparation de fuite simple dès 99 € et un débouchage de WC ou d'évier dès 89 €. Le prix dépend de la panne et des pièces à remplacer : il vous est toujours annoncé avant l'intervention.` },
      { q: (c) => `Intervenez-vous la nuit, le week-end et les jours fériés à ${c} ?`, a: () => `Oui, notre service de plomberie d'urgence fonctionne 24h/24 et 7j/7, y compris le week-end et les jours fériés, pour les fuites d'eau, les dégâts des eaux et les canalisations bouchées.` },
      { q: () => `J'ai une fuite d'eau : que faire en attendant le plombier ?`, a: () => `Fermez le robinet d'arrêt général (souvent près du compteur ou sous l'évier), coupez l'électricité si l'eau approche d'une prise ou d'un appareil, épongez et placez un récipient sous la fuite. Prenez quelques photos pour votre assurance, puis appelez-nous.` },
      { q: () => `Le plombier peut-il réparer en une seule visite ?`, a: () => `Dans la grande majorité des cas, oui. Nos véhicules transportent les pièces les plus courantes. Si une pièce spécifique doit être commandée, le plombier met l'installation en sécurité et revient pour la réparation définitive.` },
      { q: () => `Fournissez-vous une facture pour l'assurance ?`, a: () => `Oui. Vous recevez une facture détaillée et, en cas de dégât des eaux, un rapport d'intervention précisant l'origine de la fuite, utile pour votre déclaration à l'assurance.` },
      { q: () => `Les réparations sont-elles garanties ?`, a: () => `Oui, les pièces remplacées et la main-d'œuvre sont garanties. La durée de garantie figure sur le devis et sur la facture.` },
    ],
    knowsAbout: ["Plombier", "Dépannage plomberie", "Plombier urgence", "Réparation fuite d'eau", "Débouchage WC", "Remplacement chauffe-eau", "Robinetterie"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Plombier ${city}`,
    schemaDescription: (city, cp) => `Plombier à ${city} (${cp}) 24h/24 et 7j/7 : fuite d'eau, canalisation bouchée, chauffe-eau, robinetterie et sanitaires. Devis gratuit.`,
    schemaKeywords: (city, cp) => `plombier ${city}, plombier urgence ${city}, dépannage plomberie ${cp}, fuite d'eau ${city}, plombier pas cher ${city}`,
    schemaSlogan: "Votre plombier en urgence 24h/24 et 7j/7",
    schemaOffers: [
      { name: "Déplacement et diagnostic", desc: (city) => `Déplacement et diagnostic d'une panne de plomberie à ${city}.`, price: "69", unit: "intervention" },
      { name: "Réparation de fuite d'eau", desc: (city) => `Réparation d'une fuite sur canalisation, raccord, flexible ou joint à ${city}.`, price: "99", unit: "intervention" },
      { name: "Débouchage WC ou évier", desc: (city) => `Débouchage manuel ou mécanique d'un WC, évier, lavabo ou douche à ${city}.`, price: "89", unit: "intervention" },
      { name: "Remplacement de robinet ou mitigeur", desc: (city) => `Remplacement d'un robinet, mitigeur ou cartouche à ${city}.`, price: "89", unit: "intervention" },
      { name: "Réparation de chasse d'eau", desc: (city) => `Remplacement du mécanisme de chasse d'eau ou du robinet flotteur à ${city}.`, price: "79", unit: "intervention" },
      { name: "Plombier d'urgence 24h/24 et 7j/7", desc: (city) => `Intervention d'urgence 24h/24 et 7j/7 pour fuite d'eau ou dégât des eaux à ${city}.` },
    ],
    tarifTitle: (city) => `Nos tarifs de plombier à ${city}`,
    tarifSubtitle: "Tarifs indicatifs TTC : le prix exact vous est annoncé avant toute intervention",
    serviceCards: [
      { title: "Canalisations et tuyauterie", desc: (c) => `Tuyaux en cuivre, PER, multicouche ou plomb à ${c} : réparation de fuite, remplacement de canalisations, création d'arrivées d'eau, réducteur de pression.`, image: IMG.tuyauterieVannes, svgPaths: cogPath },
      { title: "Robinetterie", desc: () => `Robinets, mitigeurs, mitigeurs thermostatiques et robinets d'arrêt : remplacement de la cartouche ou des joints, ou pose d'une robinetterie neuve.`, image: IMG.robinetterie, svgPaths: homePath },
      { title: "WC et chasse d'eau", desc: () => `WC classiques, suspendus et sanibroyeurs : mécanisme de chasse, robinet flotteur, fuite au pied du WC, débouchage ou remplacement complet.`, image: IMG.debManuel, svgPaths: dropPath },
      { title: "Évier, lavabo, douche et baignoire", desc: () => `Pose et remplacement des équipements sanitaires, raccordements, bondes et joints d'étanchéité, meubles vasques compris.`, image: IMG.salleDeBain, svgPaths: shieldPath },
      { title: "Évacuations et siphons", desc: () => `Siphons, bondes, évacuations en PVC et colonnes d'eaux usées : débouchage, réparation de fuite et remplacement.`, image: IMG.siphonLavabo, svgPaths: cogPath },
      { title: "Chauffe-eau, chaudière et radiateurs", desc: () => `Chauffe-eau électriques et thermodynamiques, chaudières gaz et à condensation, radiateurs et ballons d'eau chaude : dépannage, entretien et remplacement.`, image: IMG.chauffeEau, svgPaths: boltPath },
    ],
    seoBlocks: [
      {
        title: (c) => `Fuite d'eau à ${c} : intervention rapide pour limiter les dégâts`,
        text: (c) => `Une fuite d'eau, même légère, peut abîmer rapidement un plancher, un plafond ou un mur et faire grimper votre facture. À ${c}, nos plombiers interviennent en urgence pour localiser la fuite, couper l'arrivée d'eau et réparer le raccord, le flexible, le joint ou la portion de canalisation en cause.\n\nEn cas de dégât des eaux, nous vous remettons un rapport d'intervention précisant l'origine de la fuite, utile pour votre déclaration à l'assurance et pour la remise en état.`,
        image: IMG.fuiteReparation,
        imageAlt: (c) => `Réparation d'une fuite d'eau sous un évier à ${c}`,
      },
      {
        title: () => `Canalisations, robinetterie et chauffe-eau : toutes les pannes du quotidien`,
        text: (c) => `WC bouché, évier qui se vide mal, robinet qui goutte, chasse d'eau qui coule en continu ou ballon d'eau chaude qui ne chauffe plus : ces pannes du quotidien demandent une intervention rapide et soignée.\n\nNos plombiers disposent des pièces les plus courantes dans leur véhicule (cartouches, mécanismes de chasse, joints, flexibles, groupes de sécurité) pour réparer le plus souvent en une seule visite à ${c}, avec un devis clair avant toute intervention.`,
        image: IMG.robinetterie,
        imageAlt: (c) => `Remplacement d'un mitigeur par un plombier à ${c}`,
      },
    ],
    quoteFormTitle: "Besoin d'un plombier : demandez votre intervention",
    quoteFormSubtitle: "Intervention d'urgence 24h/24 et 7j/7, devis gratuit avant travaux",
    etapes: {
      titre: "Votre panne de plomberie réglée en 3 étapes",
      contact: "Par téléphone, WhatsApp ou formulaire, décrivez votre problème de plomberie en quelques mots. Une photo nous aide à préparer l'intervention.",
      intervention: "Un plombier intervient 24h/24 et 7j/7 et répare le plus souvent dès le premier passage. Pièces et main-d'œuvre garanties.",
    },
  },

  // ── 2. Chauffagiste (dépannage chauffage) ──────────────────────────────────
  {
    slug: "depannage-chauffage",
    label: "Chauffagiste",
    heroImage: IMG.chauffagiste,
    aboutImage: IMG.chaudierePanne,
    engagementImage: IMG.radiateur,
    title: (city, cp) => `Chauffagiste à ${city} (${cp}) : dépannage chaudière 7j/7 | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Chauffagiste à ${city} ${dept} : dépannage de chaudière gaz, fioul ou électrique, radiateurs froids, fuite sur circuit de chauffage. Toutes marques, devis gratuit.`,
    h1: (city) => `Chauffagiste à ${city}`,
    heroCardBadge: "Devis gratuit avant intervention",
    heroCardTitle: "Dépannage chauffage rapide",
    heroCardSub: "Chaudière en panne, radiateurs froids, pression, fuite",
    heroUrgence: "Plus de chauffage ? Intervention rapide 7j/7, même le week-end",
    heroIntro: (city) => `Chaudière en panne, radiateurs qui restent froids, pression qui chute ou code erreur affiché à ${city} ? Nos chauffagistes interviennent rapidement pour diagnostiquer la panne et remettre votre chauffage en marche, sur toutes les marques de chaudières.`,
    heroSpecialiste: (city) => `Spécialiste du dépannage de chauffage à ${city}`,
    checkpoints: [
      "Dépannage rapide 7j/7",
      "Toutes marques de chaudières",
      "Gaz, fioul, électrique, PAC",
      "Pièces et main-d'œuvre garanties",
    ],
    messagePlaceholder: "Décrivez la panne (chaudière gaz ou fioul, marque, code erreur, radiateurs froids, pression, eau chaude...)",
    aboutTitle: (city) => `Chauffagiste à ${city}`,
    aboutParagraph: (city) => `Nos chauffagistes interviennent à ${city} et ses environs sur toutes les installations de chauffage : chaudières murales et au sol, gaz, fioul ou électriques, à condensation ou classiques, pompes à chaleur et planchers chauffants. Chaudière qui se met en sécurité, brûleur qui ne s'allume plus, pression trop basse, radiateurs tièdes ou bruyants, fuite sur le circuit ou eau chaude sanitaire intermittente : nous identifions la cause de la panne (allumage, vanne gaz, circulateur, vase d'expansion, carte électronique, sonde) et la réparons avec des pièces adaptées. Nous intervenons sur toutes les marques, Saunier Duval, Frisquet, De Dietrich, Viessmann, ELM Leblanc, Chaffoteaux, Vaillant ou Atlantic, et vous remettons un devis clair avant toute réparation.`,
    ctaTitle: (city) => `Plus de chauffage à ${city} ? Appelez-nous`,
    ctaText: (city) => `Nos chauffagistes interviennent à ${city} 7j/7 pour remettre votre chauffage en marche. Diagnostic clair, devis gratuit avant intervention, pièces et main-d'œuvre garanties.`,
    faqSectionTitle: "Tout savoir sur le dépannage de chauffage",
    faqItems: [
      { q: (c) => `Combien coûte un dépannage de chaudière à ${c} ?`, a: () => `Le déplacement et le diagnostic sont proposés dès 89 €, un dépannage de chaudière dès 99 € hors pièces. Le remplacement d'une pièce (circulateur, vase d'expansion, carte, sonde) est chiffré sur devis : le prix vous est annoncé avant l'intervention.` },
      { q: () => `Ma chaudière s'est mise en sécurité : que vérifier ?`, a: () => `Contrôlez la pression du circuit (entre 1 et 1,5 bar à froid), vérifiez que le gaz arrive bien et que le thermostat est correctement réglé, puis tentez un réarmement. Si la chaudière se remet en sécurité, n'insistez pas : un chauffagiste doit intervenir.` },
      { q: () => `Mes radiateurs restent froids en haut : que faire ?`, a: () => `Un radiateur froid en haut contient souvent de l'air : il faut le purger, puis remettre le circuit en pression. S'il reste froid en bas ou si plusieurs radiateurs chauffent mal, le circuit est probablement embouché : un désembouage est alors conseillé.` },
      { q: () => `Intervenez-vous sur toutes les marques de chaudières ?`, a: () => `Oui. Nous intervenons sur toutes les marques : Saunier Duval, Frisquet, De Dietrich, Viessmann, ELM Leblanc, Chaffoteaux, Vaillant, Atlantic, Chappée et la plupart des autres fabricants.` },
      { q: () => `Faut-il réparer ou remplacer une vieille chaudière ?`, a: () => `Au-delà de 15 ans, ou si les pannes se répètent, le remplacement par une chaudière à condensation ou une pompe à chaleur est souvent plus rentable. Nous vous conseillons honnêtement et vous informons sur les aides disponibles.` },
      { q: () => `Les réparations sont-elles garanties ?`, a: () => `Oui, les pièces remplacées et la main-d'œuvre sont garanties. La durée de garantie figure sur le devis et sur la facture.` },
    ],
    knowsAbout: ["Chauffagiste", "Dépannage chaudière", "Dépannage chauffage", "Réparation chaudière gaz", "Purge radiateur", "Désembouage chauffage", "Plancher chauffant"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Chauffagiste ${city}`,
    schemaDescription: (city, cp) => `Chauffagiste à ${city} (${cp}) : dépannage de chaudière gaz, fioul et électrique, radiateurs, plancher chauffant et pompe à chaleur. Toutes marques, devis gratuit.`,
    schemaKeywords: (city, cp) => `chauffagiste ${city}, dépannage chaudière ${city}, réparation chaudière ${cp}, chaudière en panne ${city}, dépannage chauffage ${city}`,
    schemaSlogan: "Votre chauffage remis en marche rapidement, 7j/7",
    schemaOffers: [
      { name: "Déplacement et diagnostic chauffage", desc: (city) => `Diagnostic complet d'une chaudière ou d'un circuit de chauffage en panne à ${city}.`, price: "89", unit: "intervention" },
      { name: "Dépannage de chaudière", desc: (city) => `Dépannage de chaudière gaz, fioul ou électrique, toutes marques, à ${city}.`, price: "99", unit: "intervention" },
      { name: "Purge et mise en pression", desc: (city) => `Purge des radiateurs et remise en pression du circuit de chauffage à ${city}.`, price: "79", unit: "intervention" },
      { name: "Remplacement de circulateur", desc: (city) => `Remplacement du circulateur de chaudière ou de chauffage central à ${city}.`, price: "290", unit: "intervention" },
      { name: "Désembouage du circuit", desc: (city) => `Désembouage complet d'un circuit de chauffage central à ${city}.`, price: "490", unit: "intervention" },
      { name: "Dépannage chauffage 7j/7", desc: (city) => `Intervention rapide 7j/7 pour panne de chauffage à ${city}.` },
    ],
    tarifTitle: (city) => `Nos tarifs de dépannage de chauffage à ${city}`,
    tarifSubtitle: "Tarifs indicatifs TTC hors pièces : le prix exact vous est annoncé avant toute intervention",
    serviceCards: [
      { title: "Chaudière", desc: (c) => `Chaudières gaz, fioul et à condensation à ${c} : dépannage, entretien annuel et remplacement, toutes marques.`, image: IMG.chChaudiere, svgPaths: flamePath },
      { title: "Pompe à chaleur", desc: () => `Pompes à chaleur air/eau et air/air : installation, entretien et dépannage (code erreur, givrage, chauffe insuffisante).`, image: IMG.pac, svgPaths: sunPath },
      { title: "Chauffe-eau électrique", desc: () => `Plus d'eau chaude, fuite ou disjoncteur qui saute : réparation (résistance, thermostat, groupe de sécurité) ou remplacement du chauffe-eau.`, image: IMG.chChauffeEau, svgPaths: boltPath },
      { title: "Ballon d'eau chaude", desc: () => `Ballon thermodynamique, ballon raccordé à la chaudière ou ballon solaire : installation, détartrage, entretien et dépannage.`, image: IMG.chauffeEau, svgPaths: dropPath },
      { title: "Radiateurs", desc: () => `Radiateurs à eau chaude : purge, équilibrage, désembouage, remplacement des robinets thermostatiques, pose ou remplacement de radiateurs.`, image: IMG.radiateur, svgPaths: homePath },
      { title: "Plancher chauffant", desc: () => `Plancher chauffant hydraulique : recherche de fuite, désembouage, équilibrage du collecteur et réglage de la régulation.`, image: IMG.chPlancher, svgPaths: cogPath },
    ],
    seoBlocks: [
      {
        title: (c) => `Chaudière en panne à ${c} : diagnostic et réparation toutes marques`,
        text: (c) => `Une chaudière qui se met en sécurité, un brûleur qui ne s'allume plus ou un code erreur qui s'affiche : nos chauffagistes recherchent l'origine de la panne (allumage, vanne gaz, circulateur, vase d'expansion, carte électronique, sonde) avant de remplacer quoi que ce soit.\n\nÀ ${c}, nous intervenons rapidement sur les chaudières gaz, fioul et électriques de toutes marques, pour que vous retrouviez chauffage et eau chaude le plus vite possible.`,
        image: IMG.chaudierePanne,
        imageAlt: (c) => `Dépannage d'une chaudière gaz en panne à ${c}`,
      },
      {
        title: () => `Radiateurs, pression et circuit de chauffage : un confort retrouvé`,
        text: (c) => `Radiateurs tièdes, bruits de circulation, pression qui chute : le circuit de chauffage contient de l'air, des boues ou présente une fuite. Purge, remise en pression, équilibrage ou désembouage redonnent un chauffage homogène et réduisent votre consommation.\n\nNous contrôlons aussi le vase d'expansion, la soupape de sécurité et les robinets thermostatiques, pour un circuit fiable tout l'hiver à ${c}.`,
        image: IMG.purgeRadiateur,
        imageAlt: (c) => `Purge d'un radiateur de chauffage central à ${c}`,
      },
    ],
    quoteFormTitle: "Panne de chauffage : demandez votre dépannage",
    quoteFormSubtitle: "Intervention rapide 7j/7 sur toutes les marques de chaudières",
    etapes: {
      titre: "Votre chauffage dépanné en 3 étapes",
      contact: "Par téléphone, WhatsApp ou formulaire, indiquez la marque de votre chaudière et le code erreur éventuel. Une photo de la plaque signalétique nous aide.",
      intervention: "Un chauffagiste remet votre chauffage en marche, le plus souvent en une seule visite. Pièces et main-d'œuvre garanties.",
    },
  },

  // ── 3. Recherche de fuite d'eau ────────────────────────────────────────────
  {
    slug: "recherche-fuite-eau",
    label: "Recherche de fuite d'eau",
    heroImage: IMG.fuite,
    aboutImage: IMG.rechercheFuite,
    title: (city, cp) => `Recherche de fuite d'eau à ${city} (${cp}) | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Recherche de fuite d'eau à ${city} ${dept} : détection non destructive (caméra thermique, gaz traceur, test de pression), réparation et rapport pour l'assurance.`,
    h1: (city) => `Recherche de fuite d'eau à ${city}`,
    heroCardBadge: "Rapport pour l'assurance",
    heroCardTitle: "Détection de fuite non destructive",
    heroCardSub: "Caméra thermique, gaz traceur, test de pression",
    heroUrgence: "Dégât des eaux ? Intervention rapide et rapport pour votre assurance",
    heroIntro: (city) => `Facture d'eau anormale, tache d'humidité au plafond, compteur qui tourne robinets fermés ou dégât des eaux à ${city} ? Nos techniciens localisent la fuite sans casse inutile grâce à des appareils de détection, puis la réparent.`,
    heroSpecialiste: (city) => `Spécialiste de la recherche de fuite à ${city}`,
    checkpoints: [
      "Détection sans casse inutile",
      "Caméra thermique et gaz traceur",
      "Rapport pour l'assurance",
      "Réparation de la fuite",
    ],
    messagePlaceholder: "Décrivez la situation (tache d'humidité, facture d'eau élevée, compteur qui tourne, dégât des eaux, étage...)",
    aboutTitle: (city) => `Recherche de fuite d'eau à ${city}`,
    aboutParagraph: (city) => `Nos techniciens interviennent à ${city} et ses environs pour localiser les fuites d'eau cachées : canalisations encastrées ou enterrées, plancher chauffant, réseau d'eau chaude, évacuations, joints de douche ou de baignoire, toiture-terrasse. Grâce à des méthodes non destructives (caméra thermique, gaz traceur, test de mise en pression, humidimètre, inspection par caméra des évacuations), nous trouvons l'origine de la fuite en limitant au strict minimum les ouvertures dans vos murs et vos sols. Vous recevez un rapport de recherche de fuite détaillé, avec photos, que vous pouvez transmettre à votre assurance dans le cadre de la convention IRSI. Nous réparons ensuite la fuite et vous conseillons pour la remise en état.`,
    ctaTitle: (city) => `Une fuite d'eau introuvable à ${city} ?`,
    ctaText: (city) => `Nos techniciens localisent la fuite à ${city} sans casse inutile et vous remettent un rapport pour votre assurance. Devis gratuit avant intervention.`,
    faqSectionTitle: "Tout savoir sur la recherche de fuite",
    faqItems: [
      { q: (c) => `Combien coûte une recherche de fuite à ${c} ?`, a: () => `Une recherche de fuite simple (fuite visible ou facilement accessible) est proposée dès 149 €. Une recherche non destructive avec caméra thermique, gaz traceur ou test de pression démarre à 290 €. Le prix vous est annoncé avant l'intervention.` },
      { q: () => `L'assurance prend-elle en charge la recherche de fuite ?`, a: () => `Dans le cadre d'un dégât des eaux, la plupart des contrats habitation prennent en charge la recherche de fuite. Nous vous remettons un rapport détaillé à transmettre à votre assureur.` },
      { q: () => `Comment savoir si j'ai une fuite d'eau cachée ?`, a: () => `Fermez tous les robinets et relevez le compteur d'eau, puis contrôlez-le une à deux heures plus tard sans consommer d'eau. S'il a tourné, il y a une fuite. Une facture anormalement élevée ou une tache d'humidité sont aussi des signes d'alerte.` },
      { q: () => `Faut-il casser les murs pour trouver une fuite ?`, a: () => `Non, dans la plupart des cas. Les méthodes non destructives permettent de localiser la fuite à quelques centimètres près, ce qui limite l'ouverture au strict nécessaire pour la réparation.` },
      { q: () => `Recherchez-vous les fuites sur plancher chauffant ?`, a: () => `Oui. La caméra thermique et le test de pression permettent de localiser précisément une fuite sur un plancher chauffant hydraulique avant réparation.` },
      { q: () => `Réparez-vous la fuite après l'avoir trouvée ?`, a: () => `Oui. Une fois la fuite localisée, nous vous proposons la réparation immédiate lorsque c'est possible, ou un devis détaillé pour les travaux plus importants.` },
    ],
    knowsAbout: ["Recherche de fuite", "Détection de fuite d'eau", "Recherche de fuite non destructive", "Caméra thermique", "Gaz traceur", "Dégât des eaux", "Fuite plancher chauffant"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Recherche de fuite ${city}`,
    schemaDescription: (city, cp) => `Recherche de fuite d'eau à ${city} (${cp}) : détection non destructive par caméra thermique, gaz traceur et test de pression, réparation et rapport pour l'assurance.`,
    schemaKeywords: (city, cp) => `recherche de fuite ${city}, détection fuite d'eau ${city}, fuite d'eau ${cp}, recherche de fuite non destructive ${city}`,
    schemaSlogan: "La fuite trouvée, sans casse inutile",
    schemaOffers: [
      { name: "Recherche de fuite simple", desc: (city) => `Recherche d'une fuite d'eau visible ou accessible à ${city}.`, price: "149", unit: "intervention" },
      { name: "Recherche de fuite non destructive", desc: (city) => `Détection par caméra thermique, gaz traceur ou test de pression à ${city}.`, price: "290", unit: "intervention" },
      { name: "Inspection caméra des canalisations", desc: (city) => `Inspection vidéo des évacuations et canalisations à ${city}.`, price: "190", unit: "intervention" },
      { name: "Réparation de fuite", desc: (city) => `Réparation de la fuite localisée à ${city}.`, price: "99", unit: "intervention" },
      { name: "Rapport pour l'assurance", desc: (city) => `Rapport de recherche de fuite détaillé avec photos à ${city}.` },
    ],
    tarifTitle: (city) => `Nos tarifs de recherche de fuite à ${city}`,
    tarifSubtitle: "Tarifs indicatifs TTC : le prix exact vous est annoncé avant toute intervention",
    serviceCards: [
      { title: "Caméra thermique", desc: () => `Elle visualise les écarts de température à travers murs et sols pour repérer une fuite sur un réseau d'eau chaude ou un plancher chauffant, sans rien ouvrir.`, image: IMG.rfThermique, svgPaths: searchPath },
      { title: "Gaz traceur", desc: () => `Un gaz inoffensif est injecté dans la canalisation vidée : il s'échappe par la fuite, où un détecteur le repère, même sous une dalle ou enterrée.`, image: IMG.rfGaz, svgPaths: searchPath },
      { title: "Test de pression", desc: () => `Le réseau est isolé et mis sous pression : une baisse confirme la fuite et permet d'identifier le circuit concerné (eau froide, eau chaude, chauffage).`, image: IMG.rfPression, svgPaths: checkPath },
      { title: "Inspection caméra", desc: () => `Une caméra introduite dans les évacuations montre fissures, raccords déboîtés ou racines, à l'origine des fuites d'eaux usées.`, image: IMG.rfCamera, svgPaths: searchPath },
      { title: "Humidimètre", desc: () => `Il mesure le taux d'humidité dans les murs, plafonds et sols pour cartographier la zone touchée et remonter jusqu'à l'origine de l'infiltration.`, image: IMG.rfHumidimetre, svgPaths: dropPath },
      { title: "Colorant traceur", desc: () => `Un colorant non toxique versé dans une douche, une baignoire ou une évacuation révèle par où l'eau s'infiltre et confirme la fuite.`, image: IMG.rfColorant, svgPaths: shieldPath },
    ],
    seoBlocks: [
      {
        title: (c) => `Recherche de fuite non destructive à ${c}`,
        text: (c) => `Une fuite cachée dans un mur, sous une dalle ou dans un plancher chauffant peut couler pendant des semaines avant d'être visible. À ${c}, nos techniciens utilisent la caméra thermique, le gaz traceur, le test de pression et l'humidimètre pour localiser la fuite avec précision.\n\nCette approche limite les ouvertures au strict nécessaire : moins de travaux, moins de remise en état, et une réparation plus rapide.`,
        image: IMG.rechercheFuite,
        imageAlt: (c) => `Matériel de recherche de fuite non destructive à ${c}`,
      },
      {
        title: () => `Dégât des eaux : un rapport complet pour votre assurance`,
        text: (c) => `En cas de dégât des eaux, l'assurance demande d'identifier l'origine de la fuite. Nous vous remettons un rapport détaillé, avec photos et localisation, à transmettre à votre assureur ou à votre syndic.\n\nNous intervenons chez les particuliers, en copropriété et pour les professionnels à ${c}, y compris lorsque la fuite provient d'un logement voisin.`,
        image: IMG.fuite,
        imageAlt: (c) => `Fuite d'eau sur une canalisation à ${c}`,
      },
    ],
    quoteFormTitle: "Recherche de fuite : votre devis gratuit",
    quoteFormSubtitle: "Détection non destructive et rapport pour l'assurance",
    etapes: {
      titre: "Votre fuite localisée en 3 étapes",
      contact: "Par téléphone, WhatsApp ou formulaire, décrivez ce que vous constatez (tache, compteur qui tourne, facture élevée). Des photos nous aident à préparer l'intervention.",
      intervention: "Un technicien localise la fuite sans casse inutile, vous remet un rapport pour l'assurance et vous propose la réparation.",
    },
  },

  // ── 4. Débouchage de canalisation ──────────────────────────────────────────
  {
    slug: "debouchage-canalisation",
    label: "Débouchage de canalisation",
    heroImage: IMG.debouchage,
    aboutImage: IMG.urgencePlomberie,
    title: (city, cp) => `Débouchage canalisation et WC à ${city} (${cp}) 24h/24 | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Débouchage de WC, évier, douche et canalisation à ${city} ${dept} 24h/24 et 7j/7 : furet, pompe, hydrocurage haute pression et inspection caméra. Devis gratuit.`,
    h1: (city) => `Débouchage de canalisation à ${city}`,
    heroCardBadge: "Devis gratuit avant intervention",
    heroCardTitle: "Débouchage rapide",
    heroCardSub: "WC, évier, douche, colonne, regard",
    heroUrgence: "WC bouché ? Intervention d'urgence 24h/24 et 7j/7",
    heroIntro: (city) => `WC bouché, évier qui ne se vide plus, douche qui stagne ou odeurs de canalisation à ${city} ? Nos plombiers débouchent vos canalisations rapidement, au furet, à la pompe ou par hydrocurage haute pression.`,
    heroSpecialiste: (city) => `Spécialiste du débouchage à ${city}`,
    checkpoints: [
      "Intervention d'urgence 24h/24 et 7j/7",
      "Furet, pompe et hydrocurage",
      "Inspection caméra si besoin",
      "Sans produits agressifs",
    ],
    messagePlaceholder: "Décrivez le problème (WC, évier, douche, baignoire, regard extérieur, depuis quand, odeurs...)",
    aboutTitle: (city) => `Débouchage de canalisations à ${city}`,
    aboutParagraph: (city) => `Nos plombiers interviennent à ${city} et ses environs pour déboucher toutes les canalisations : WC, sanibroyeur, évier, lavabo, douche, baignoire, colonnes d'immeuble, regards et canalisations extérieures. Selon l'importance du bouchon, nous utilisons la pompe manuelle, le furet électrique ou l'hydrocurage haute pression, qui nettoie l'intérieur des tuyaux en profondeur et élimine graisses, calcaire et dépôts. En cas de bouchons à répétition, une inspection par caméra permet de repérer une contre-pente, un tuyau écrasé, un raccord déboîté ou des racines. Nous laissons les lieux propres après l'intervention et vous donnons des conseils pour éviter que le problème ne revienne.`,
    ctaTitle: (city) => `Une canalisation bouchée à ${city} ?`,
    ctaText: (city) => `Nos plombiers débouchent vos WC et canalisations à ${city} 24h/24 et 7j/7. Intervention rapide, devis gratuit, travail propre.`,
    faqSectionTitle: "Tout savoir sur le débouchage",
    faqItems: [
      { q: (c) => `Combien coûte un débouchage à ${c} ?`, a: () => `Un débouchage de WC, d'évier ou de douche est proposé dès 89 €, un débouchage au furet électrique dès 149 € et un hydrocurage haute pression dès 190 €. Le prix vous est annoncé avant l'intervention.` },
      { q: () => `Puis-je utiliser un produit déboucheur ?`, a: () => `Les produits chimiques sont à éviter : ils abîment les canalisations et sont dangereux à manipuler. Essayez plutôt une ventouse ou de l'eau très chaude avec du bicarbonate. Si le bouchon persiste, faites appel à un plombier.` },
      { q: () => `Qu'est-ce que l'hydrocurage ?`, a: () => `C'est un nettoyage des canalisations à l'eau sous haute pression. Il élimine les bouchons, mais aussi les graisses, le calcaire et les dépôts accumulés sur les parois, ce qui évite les récidives.` },
      { q: () => `Mes canalisations se bouchent souvent : pourquoi ?`, a: () => `Les bouchons à répétition signalent souvent un défaut sur la canalisation : contre-pente, tuyau écrasé, raccord déboîté ou racines. Une inspection par caméra permet d'en identifier la cause.` },
      { q: () => `Intervenez-vous pour les copropriétés ?`, a: () => `Oui. Nous intervenons sur les colonnes d'évacuation, les regards et les canalisations communes des copropriétés, à la demande des syndics ou des conseils syndicaux.` },
      { q: () => `Débouchez-vous les sanibroyeurs ?`, a: () => `Oui. Nous débouchons, détartrons et réparons les sanibroyeurs, et les remplaçons si nécessaire.` },
    ],
    knowsAbout: ["Débouchage canalisation", "Débouchage WC", "Débouchage évier", "Hydrocurage", "Inspection caméra canalisation", "Débouchage sanibroyeur"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Débouchage ${city}`,
    schemaDescription: (city, cp) => `Débouchage de WC, évier, douche et canalisation à ${city} (${cp}) 24h/24 et 7j/7 : furet, hydrocurage et inspection caméra. Devis gratuit.`,
    schemaKeywords: (city, cp) => `débouchage ${city}, débouchage WC ${city}, débouchage canalisation ${cp}, hydrocurage ${city}`,
    schemaSlogan: "Vos canalisations débouchées 24h/24 et 7j/7",
    schemaOffers: [
      { name: "Débouchage WC, évier ou douche", desc: (city) => `Débouchage manuel d'un WC, évier, lavabo ou douche à ${city}.`, price: "89", unit: "intervention" },
      { name: "Débouchage au furet électrique", desc: (city) => `Débouchage mécanique d'une canalisation au furet électrique à ${city}.`, price: "149", unit: "intervention" },
      { name: "Hydrocurage haute pression", desc: (city) => `Hydrocurage des canalisations à ${city}.`, price: "190", unit: "intervention" },
      { name: "Inspection caméra", desc: (city) => `Inspection vidéo des canalisations à ${city}.`, price: "190", unit: "intervention" },
      { name: "Débouchage d'urgence 24h/24 et 7j/7", desc: (city) => `Débouchage d'urgence à ${city}.` },
    ],
    tarifTitle: (city) => `Nos tarifs de débouchage à ${city}`,
    tarifSubtitle: "Tarifs indicatifs TTC : le prix exact vous est annoncé avant toute intervention",
    serviceCards: [
      { title: "Débouchage manuel", desc: (c) => `Pour un bouchon proche de l'appareil à ${c} : pompe à déboucher, ventouse ou démontage et nettoyage du siphon, sans produit chimique.`, image: IMG.debManuel, svgPaths: dropPath },
      { title: "Débouchage au furet manuel", desc: () => `Le furet, une tige flexible introduite dans l'évacuation, atteint et détruit les bouchons de cheveux, papier ou savon dans les WC, éviers et douches.`, image: IMG.debFuretManuel, svgPaths: cogPath },
      { title: "Débouchage au furet électrique", desc: () => `Pour un bouchon tenace ou éloigné : le furet motorisé, muni de têtes adaptées, perce et broie les obstructions sur plusieurs mètres de canalisation.`, image: IMG.debFuretElec, svgPaths: boltPath },
      { title: "Débouchage haute pression", desc: () => `Un jet d'eau sous haute pression envoyé dans la canalisation casse le bouchon et le chasse vers l'égout, sans abîmer les tuyaux.`, image: IMG.debHautePression, svgPaths: dropPath },
      { title: "Curage et hydrocurage", desc: () => `Nettoyage complet de l'intérieur des canalisations, colonnes et regards : graisses, calcaire et dépôts sont éliminés pour éviter que le bouchon ne revienne.`, image: IMG.debCurage, svgPaths: shieldPath },
      { title: "Inspection caméra", desc: () => `Une caméra introduite dans la canalisation localise la cause des bouchons à répétition : contre-pente, tuyau écrasé, raccord déboîté ou racines.`, image: IMG.debCamera, svgPaths: searchPath },
    ],
    seoBlocks: [
      {
        title: (c) => `WC, évier ou douche bouchés à ${c} : la bonne méthode pour chaque bouchon`,
        text: (c) => `Un bouchon proche de l'appareil se traite le plus souvent à la pompe ou au furet manuel. Lorsqu'il est plus loin dans la canalisation, ou s'il s'agit d'un dépôt de graisse ou de calcaire, le furet électrique ou l'hydrocurage haute pression sont plus efficaces.\n\nÀ ${c}, nos plombiers choisissent la méthode adaptée, sans produit chimique agressif, pour déboucher durablement sans abîmer vos canalisations.`,
        image: IMG.debouchage,
        imageAlt: (c) => `Débouchage d'une canalisation extérieure à ${c}`,
      },
      {
        title: () => `Bouchons à répétition : l'inspection par caméra`,
        text: (c) => `Si vos canalisations se bouchent régulièrement, la cause est souvent structurelle : contre-pente, tuyau écrasé, raccord déboîté ou intrusion de racines. Une caméra introduite dans la canalisation permet de visualiser le problème et de le localiser précisément.\n\nNous vous proposons ensuite la solution la plus adaptée à ${c} : hydrocurage, remplacement d'une portion de canalisation ou reprise de pente.`,
        image: IMG.tuyauterie,
        imageAlt: (c) => `Intervention sur une évacuation par un plombier à ${c}`,
      },
    ],
    quoteFormTitle: "Canalisation bouchée : demandez votre intervention",
    quoteFormSubtitle: "Débouchage d'urgence 24h/24 et 7j/7",
    etapes: {
      titre: "Votre canalisation débouchée en 3 étapes",
      contact: "Par téléphone, WhatsApp ou formulaire, indiquez l'appareil bouché (WC, évier, douche) et depuis quand. Une photo nous aide à préparer l'intervention.",
      intervention: "Un plombier débouche votre canalisation 24h/24 et 7j/7, avec la méthode adaptée, et laisse les lieux propres.",
    },
  },

  // ── 5. Chauffe-eau ─────────────────────────────────────────────────────────
  {
    slug: "chauffe-eau",
    label: "Dépannage et remplacement de chauffe-eau",
    heroImage: IMG.chauffeEau,
    aboutImage: IMG.chauffeEauDepannage,
    title: (city, cp) => `Chauffe-eau à ${city} (${cp}) : dépannage et remplacement | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Dépannage et remplacement de chauffe-eau à ${city} ${dept} : ballon électrique, thermodynamique ou gaz, plus d'eau chaude, fuite, groupe de sécurité. Devis gratuit.`,
    h1: (city) => `Dépannage et installation de chauffe-eau à ${city}`,
    heroCardBadge: "Devis gratuit avant intervention",
    heroCardTitle: "Plus d'eau chaude ?",
    heroCardSub: "Dépannage, remplacement, groupe de sécurité",
    heroUrgence: "Plus d'eau chaude ? Intervention rapide 7j/7",
    heroIntro: (city) => `Plus d'eau chaude, ballon qui fuit, disjoncteur qui saute ou eau tiède à ${city} ? Nos plombiers dépannent et remplacent votre chauffe-eau électrique, thermodynamique ou gaz, toutes marques.`,
    heroSpecialiste: (city) => `Spécialiste du chauffe-eau à ${city}`,
    checkpoints: [
      "Dépannage rapide 7j/7",
      "Électrique, thermodynamique, gaz",
      "Remplacement en une journée",
      "Évacuation de l'ancien ballon",
    ],
    messagePlaceholder: "Décrivez la panne (plus d'eau chaude, fuite, capacité du ballon, marque, âge, emplacement...)",
    aboutTitle: (city) => `Dépannage et remplacement de chauffe-eau à ${city}`,
    aboutParagraph: (city) => `Nos plombiers interviennent à ${city} et ses environs sur tous les chauffe-eau : ballons électriques à résistance blindée ou stéatite, chauffe-eau thermodynamiques, chauffe-eau gaz instantanés et ballons couplés à la chaudière. Plus d'eau chaude, eau tiède, ballon qui fuit, groupe de sécurité qui goutte en permanence ou disjoncteur qui saute : nous contrôlons l'alimentation, le thermostat, la résistance et l'anode, et remplaçons la pièce défectueuse. Lorsque le ballon est entartré, percé ou trop ancien, nous vous proposons un remplacement adapté à la taille de votre foyer, posé en une journée, avec l'évacuation de l'ancien appareil. Nous intervenons sur toutes les marques, Atlantic, Thermor, Ariston, De Dietrich, Chaffoteaux ou Sauter.`,
    ctaTitle: (city) => `Plus d'eau chaude à ${city} ?`,
    ctaText: (city) => `Nos plombiers dépannent ou remplacent votre chauffe-eau à ${city}, rapidement et proprement. Diagnostic clair, devis gratuit, travaux garantis.`,
    faqSectionTitle: "Vous avez des questions sur votre chauffe-eau ?",
    faqItems: [
      { q: (c) => `Combien coûte le remplacement d'un chauffe-eau à ${c} ?`, a: () => `Le remplacement d'un chauffe-eau électrique de 200 litres est proposé dès 890 € posé, fourniture comprise. Le dépannage (résistance, thermostat, groupe de sécurité) démarre à 99 €. Le prix dépend de la capacité, de la technologie et de l'accès.` },
      { q: () => `Pourquoi n'ai-je plus d'eau chaude ?`, a: () => `Vérifiez d'abord le disjoncteur du chauffe-eau et le contacteur heures creuses. Si le courant arrive bien, la résistance ou le thermostat sont probablement en cause. Un plombier peut les tester et les remplacer.` },
      { q: () => `Mon groupe de sécurité goutte : est-ce normal ?`, a: () => `Quelques gouttes pendant la chauffe sont normales : l'eau se dilate. Un écoulement permanent indique un groupe de sécurité défectueux ou entartré, à remplacer.` },
      { q: () => `Quelle capacité choisir ?`, a: () => `Comptez environ 50 litres par personne : 100 litres pour 1 à 2 personnes, 150 à 200 litres pour 3 à 4 personnes, 250 à 300 litres au-delà. Nous vous conseillons selon vos habitudes.` },
      { q: () => `Le chauffe-eau thermodynamique est-il intéressant ?`, a: () => `Oui, il consomme jusqu'à trois fois moins d'électricité qu'un ballon classique. Il demande un emplacement adapté (garage, cellier, buanderie) et peut bénéficier d'aides à la rénovation énergétique.` },
      { q: () => `Faut-il entretenir son chauffe-eau ?`, a: () => `Oui : actionner le groupe de sécurité chaque mois, et faire contrôler l'anode et détartrer le ballon tous les deux à trois ans prolonge sa durée de vie.` },
    ],
    knowsAbout: ["Chauffe-eau", "Dépannage chauffe-eau", "Remplacement chauffe-eau", "Ballon d'eau chaude", "Chauffe-eau thermodynamique", "Groupe de sécurité"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Chauffe-eau ${city}`,
    schemaDescription: (city, cp) => `Dépannage et remplacement de chauffe-eau à ${city} (${cp}) : électrique, thermodynamique et gaz, toutes marques. Devis gratuit.`,
    schemaKeywords: (city, cp) => `chauffe-eau ${city}, remplacement chauffe-eau ${city}, dépannage ballon eau chaude ${cp}, chauffe-eau thermodynamique ${city}`,
    schemaSlogan: "L'eau chaude retrouvée rapidement",
    schemaOffers: [
      { name: "Dépannage de chauffe-eau", desc: (city) => `Diagnostic et dépannage de chauffe-eau à ${city}.`, price: "99", unit: "intervention" },
      { name: "Remplacement de groupe de sécurité", desc: (city) => `Remplacement du groupe de sécurité d'un chauffe-eau à ${city}.`, price: "119", unit: "intervention" },
      { name: "Remplacement de résistance", desc: (city) => `Remplacement de la résistance et du thermostat d'un chauffe-eau à ${city}.`, price: "169", unit: "intervention" },
      { name: "Détartrage de chauffe-eau", desc: (city) => `Détartrage et contrôle de l'anode d'un chauffe-eau à ${city}.`, price: "149", unit: "intervention" },
      { name: "Remplacement de chauffe-eau 200 L", desc: (city) => `Fourniture et pose d'un chauffe-eau électrique de 200 litres à ${city}.`, price: "890", unit: "intervention" },
    ],
    tarifTitle: () => "Nos tarifs de dépannage et d'installation de chauffe-eau",
    tarifSubtitle: "Tarifs indicatifs TTC selon la capacité, la technologie et l'accès",
    serviceCards: [
      { title: "Panne de chauffe-eau", desc: (c) => `Plus d'eau chaude ou eau tiède à ${c} : contrôle de l'alimentation, du thermostat et de la résistance.`, image: IMG.chauffeEauPanne, svgPaths: boltPath },
      { title: "Fuite de chauffe-eau", desc: () => `Eau sous le ballon, raccord ou groupe de sécurité qui goutte : arrêt de la fuite et recherche de son origine.`, image: IMG.chauffeEauFuite, svgPaths: dropPath },
      { title: "Installation de chauffe-eau", desc: () => `Pose d'un ballon électrique ou thermodynamique adapté à votre foyer, raccordements et mise en service.`, image: IMG.chauffeEauInstallation, svgPaths: homePath },
      { title: "Remplacement de chauffe-eau", desc: () => `Ballon percé ou trop ancien : pose d'un appareil neuf en une journée, ancien chauffe-eau évacué.`, image: IMG.chauffeEauRemplacement, svgPaths: shieldPath },
      { title: "Réparation de chauffe-eau", desc: () => `Résistance, thermostat, joint ou groupe de sécurité : nous changeons seulement la pièce en cause.`, image: IMG.chauffeEauDepannage, svgPaths: cogPath },
      { title: "Détartrage et entretien", desc: () => `Détartrage de la cuve, contrôle de l'anode et du groupe de sécurité pour prolonger la vie du ballon.`, image: IMG.chauffeEauDetartrage, svgPaths: sunPath },
    ],
    seoBlocks: [
      {
        title: (c) => `Chauffe-eau en panne à ${c} : réparer ou remplacer ?`,
        text: (c) => `Une résistance, un thermostat ou un groupe de sécurité se remplacent facilement et pour un coût limité. Mais lorsqu'une cuve fuit ou qu'un ballon dépasse 10 à 15 ans, le remplacement est généralement plus rentable.\n\nÀ ${c}, nos plombiers vous donnent un avis honnête après diagnostic et vous remettent un devis clair, réparation ou remplacement.`,
        image: IMG.chauffeEau,
        imageAlt: (c) => `Dépannage d'un chauffe-eau électrique à ${c}`,
      },
      {
        title: () => `Électrique, thermodynamique ou gaz : bien choisir son chauffe-eau`,
        text: (c) => `Le chauffe-eau électrique reste simple et économique à l'achat. Le thermodynamique, plus cher, divise la consommation par deux à trois. Le gaz instantané convient aux logements déjà raccordés.\n\nNous vous conseillons à ${c} selon la taille de votre foyer, la place disponible et votre budget.`,
        image: IMG.pac,
        imageAlt: (c) => `Unité extérieure de pompe à chaleur à ${c}`,
      },
    ],
    quoteFormTitle: "Chauffe-eau : demandez votre devis gratuit",
    quoteFormSubtitle: "Dépannage et remplacement, toutes marques",
    etapes: {
      titre: "Votre eau chaude retrouvée en 3 étapes",
      contact: "Par téléphone, WhatsApp ou formulaire, indiquez la capacité et la marque de votre chauffe-eau. Une photo de la plaque signalétique nous aide.",
      intervention: "Un plombier dépanne ou remplace votre chauffe-eau, le plus souvent dans la journée. Pièces et main-d'œuvre garanties.",
    },
  },

  // ── 6. Installation sanitaire ──────────────────────────────────────────────
  {
    slug: "installation-sanitaire",
    label: "Installation sanitaire et salle de bain",
    heroImage: IMG.salleDeBain,
    aboutImage: IMG.cuisineSalleDeBain,
    title: (city, cp) => `Installation sanitaire et salle de bain à ${city} (${cp}) | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Installation sanitaire à ${city} ${dept} : pose de WC, lavabo, douche, baignoire, robinetterie et rénovation de salle de bain. Devis gratuit.`,
    h1: (city) => `Installation sanitaire à ${city}`,
    heroCardBadge: "Devis gratuit et conseils",
    heroCardTitle: "Sanitaires et salle de bain",
    heroCardSub: "WC, douche, baignoire, lavabo, robinetterie",
    heroUrgence: "Travaux soignés, délais respectés, garantie décennale",
    heroIntro: (city) => `Remplacement d'un WC, pose d'une douche à l'italienne, nouveau meuble vasque ou rénovation complète de salle de bain à ${city} ? Nos plombiers réalisent vos installations sanitaires avec soin, de l'alimentation à l'évacuation.`,
    heroSpecialiste: (city) => `Spécialiste des installations sanitaires à ${city}`,
    checkpoints: [
      "Conseils et devis gratuit",
      "Fourniture ou pose seule",
      "Travaux propres et soignés",
      "Accessibilité PMR",
    ],
    messagePlaceholder: "Décrivez votre projet (WC, douche, baignoire, lavabo, rénovation complète, dimensions, délais...)",
    aboutTitle: (city) => `Installation sanitaire à ${city}`,
    aboutParagraph: (city) => `Nos plombiers interviennent à ${city} et ses environs pour toutes vos installations sanitaires : pose et remplacement de WC classiques ou suspendus, sanibroyeurs, lavabos et meubles vasques, éviers, douches et receveurs extra-plats, douches à l'italienne, baignoires, robinetterie et colonnes de douche. Nous créons ou modifions les arrivées d'eau en cuivre, PER ou multicouche et les évacuations, et adaptons les salles de bain aux personnes âgées ou à mobilité réduite (remplacement de baignoire par une douche, WC rehaussé, barres d'appui). Nous vous conseillons sur le choix des équipements, posons le matériel que vous avez acheté ou le fournissons, et laissons un chantier propre.`,
    ctaTitle: (city) => `Un projet de salle de bain à ${city} ?`,
    ctaText: (city) => `Nos plombiers réalisent vos installations sanitaires à ${city}. Conseils, devis gratuit, travaux soignés et garantis.`,
    faqSectionTitle: "Tout savoir sur les installations sanitaires",
    faqItems: [
      { q: (c) => `Combien coûte la pose d'un WC à ${c} ?`, a: () => `La pose d'un WC à poser est proposée dès 190 € hors fourniture, celle d'un WC suspendu avec bâti dès 490 €. Le prix dépend de l'accès aux arrivées et évacuations existantes.` },
      { q: () => `Pouvez-vous remplacer ma baignoire par une douche ?`, a: () => `Oui. Nous déposons la baignoire, adaptons l'évacuation et posons un receveur extra-plat ou une douche à l'italienne, avec paroi et robinetterie.` },
      { q: () => `Posez-vous du matériel acheté par le client ?`, a: () => `Oui. Nous pouvons poser le matériel que vous avez acheté, ou le fournir nous-mêmes. Dans ce cas, la garantie couvre aussi les équipements.` },
      { q: () => `Combien de temps dure une rénovation de salle de bain ?`, a: () => `Comptez une journée pour remplacer un équipement, et une à deux semaines pour une rénovation complète selon la surface et les travaux.` },
      { q: () => `Existe-t-il des aides pour adapter une salle de bain ?`, a: () => `Oui. L'adaptation d'une salle de bain pour une personne âgée ou à mobilité réduite peut bénéficier d'aides (MaPrimeAdapt', caisses de retraite, crédit d'impôt). Nous vous orientons.` },
      { q: () => `Intervenez-vous en neuf et en rénovation ?`, a: () => `Oui, en rénovation comme en construction neuve, pour les particuliers et les professionnels.` },
    ],
    knowsAbout: ["Installation sanitaire", "Pose WC", "Pose douche à l'italienne", "Rénovation salle de bain", "Pose lavabo", "Robinetterie"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Installation sanitaire ${city}`,
    schemaDescription: (city, cp) => `Installation sanitaire et rénovation de salle de bain à ${city} (${cp}) : WC, douche, baignoire, lavabo, robinetterie. Devis gratuit.`,
    schemaKeywords: (city, cp) => `installation sanitaire ${city}, pose WC ${city}, douche à l'italienne ${cp}, rénovation salle de bain ${city}`,
    schemaSlogan: "Des sanitaires posés avec soin",
    schemaOffers: [
      { name: "Pose de WC", desc: (city) => `Pose ou remplacement d'un WC à ${city}.`, price: "190", unit: "intervention" },
      { name: "Pose de WC suspendu", desc: (city) => `Pose d'un WC suspendu avec bâti-support à ${city}.`, price: "490", unit: "intervention" },
      { name: "Pose de lavabo ou meuble vasque", desc: (city) => `Pose d'un lavabo ou d'un meuble vasque à ${city}.`, price: "190", unit: "intervention" },
      { name: "Remplacement baignoire par douche", desc: (city) => `Remplacement d'une baignoire par une douche à ${city}.` },
      { name: "Rénovation de salle de bain", desc: (city) => `Rénovation complète de salle de bain à ${city}.` },
    ],
    tarifTitle: (city) => `Nos tarifs d'installation sanitaire à ${city}`,
    tarifSubtitle: "Tarifs indicatifs TTC de main-d'œuvre, hors fourniture des équipements",
    serviceCards: [
      { title: "WC, chasse d'eau et sanibroyeur", desc: (c) => `WC à poser ou suspendus avec bâti-support, sanibroyeurs, lave-mains, mécanismes de chasse et robinets flotteurs à ${c}.`, image: IMG.saWc, svgPaths: homePath },
      { title: "Douche et baignoire", desc: () => `Receveur extra-plat, douche à l'italienne, paroi, colonne de douche, baignoire, pare-baignoire et mitigeur thermostatique.`, image: IMG.saBaignoire, svgPaths: dropPath },
      { title: "Lavabo, vasque et robinetterie", desc: () => `Lavabo, meuble vasque, double vasque, plan vasque, mitigeurs, robinets et bondes, raccordements compris.`, image: IMG.saLavabo, svgPaths: cogPath },
      { title: "Évier, lave-vaisselle et lave-linge", desc: () => `Pose d'évier et de robinet de cuisine, raccordement du lave-vaisselle, du lave-linge et du réfrigérateur à eau.`, image: IMG.saEvier, svgPaths: homePath },
      { title: "Salle de bain seniors et PMR", desc: () => `Douche de plain-pied, WC surélevé, barres d'appui, siège de douche et robinetterie adaptée aux personnes à mobilité réduite.`, image: IMG.saPmr, svgPaths: shieldPath },
      { title: "Arrivées d'eau et évacuations", desc: () => `Réseaux en cuivre, PER ou multicouche, collecteurs, robinets d'arrêt, réducteur de pression et évacuations en PVC.`, image: IMG.saReseaux, svgPaths: cogPath },
    ],
    seoBlocks: [
      {
        title: (c) => `Rénovation de salle de bain à ${c}`,
        text: (c) => `Remplacer une baignoire par une douche, installer un WC suspendu ou un double vasque : une rénovation de salle de bain demande de reprendre les arrivées d'eau et les évacuations avec soin.\n\nÀ ${c}, nos plombiers vous conseillent sur l'implantation et le choix des équipements, puis réalisent les travaux proprement et dans les délais annoncés.`,
        image: IMG.salleDeBain,
        imageAlt: (c) => `Salle de bain rénovée avec douche à l'italienne à ${c}`,
      },
      {
        title: () => `Une salle de bain adaptée à chaque âge`,
        text: (c) => `Douche de plain-pied, siège de douche, barres d'appui, WC rehaussé : quelques aménagements suffisent souvent pour rester autonome chez soi en toute sécurité.\n\nNous réalisons ces adaptations à ${c} et vous orientons vers les aides disponibles.`,
        image: IMG.cuisineSalleDeBain,
        imageAlt: (c) => `Salle de bain et cuisine rénovées à ${c}`,
      },
    ],
    quoteFormTitle: "Installation sanitaire : votre devis gratuit",
    quoteFormSubtitle: "WC, douche, baignoire, lavabo et rénovation de salle de bain",
    etapes: {
      titre: "Votre projet sanitaire en 3 étapes",
      contact: "Par téléphone, WhatsApp ou formulaire, décrivez votre projet. Des photos de la pièce nous aident à préparer la visite.",
      intervention: "Un plombier réalise l'installation proprement, dans les délais annoncés. Travaux garantis.",
    },
  },

  // ── 7. Entretien de chaudière ──────────────────────────────────────────────
  {
    slug: "entretien-chaudiere",
    label: "Entretien de chaudière",
    heroImage: IMG.entretienChaudiere,
    aboutImage: IMG.chaudiere,
    title: (city, cp) => `Entretien de chaudière à ${city} (${cp}) : attestation annuelle | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Entretien annuel de chaudière gaz, fioul ou à condensation à ${city} ${dept} : nettoyage, contrôle de sécurité, attestation d'entretien. Toutes marques.`,
    h1: (city) => `Entretien de chaudière à ${city}`,
    heroCardBadge: "Attestation d'entretien remise",
    heroCardTitle: "Entretien annuel obligatoire",
    heroCardSub: "Gaz, fioul, condensation, toutes marques",
    heroUrgence: "Entretien obligatoire chaque année : prenez rendez-vous",
    heroIntro: (city) => `L'entretien annuel de votre chaudière est obligatoire. À ${city}, nos chauffagistes nettoient, contrôlent et règlent votre chaudière gaz, fioul ou à condensation, et vous remettent l'attestation d'entretien.`,
    heroSpecialiste: (city) => `Spécialiste de l'entretien de chaudière à ${city}`,
    checkpoints: [
      "Attestation d'entretien remise",
      "Contrôle de sécurité complet",
      "Toutes marques de chaudières",
      "Contrat d'entretien annuel",
    ],
    messagePlaceholder: "Indiquez le type de chaudière (gaz, fioul, condensation), la marque, l'âge et vos disponibilités...",
    aboutTitle: (city) => `Entretien de chaudière à ${city}`,
    aboutParagraph: (city) => `Nos chauffagistes interviennent à ${city} et ses environs pour l'entretien annuel obligatoire des chaudières gaz, fioul et à condensation, murales ou au sol. L'entretien comprend le nettoyage du corps de chauffe et du brûleur, le contrôle des organes de sécurité, la vérification de l'évacuation des fumées, la mesure du monoxyde de carbone, le réglage de la combustion et le contrôle du vase d'expansion et de la pression. Nous vous remettons ensuite l'attestation d'entretien, exigée par votre assureur et par votre propriétaire si vous êtes locataire. Un contrat d'entretien annuel vous permet de ne plus y penser et de bénéficier d'une priorité d'intervention en cas de panne.`,
    ctaTitle: (city) => `L'entretien de votre chaudière à ${city}`,
    ctaText: (city) => `Nos chauffagistes entretiennent votre chaudière à ${city} et vous remettent l'attestation obligatoire. Prenez rendez-vous dès maintenant.`,
    faqSectionTitle: "Tout savoir sur l'entretien de chaudière",
    faqItems: [
      { q: (c) => `Combien coûte l'entretien d'une chaudière à ${c} ?`, a: () => `L'entretien d'une chaudière gaz est proposé dès 119 €, celui d'une chaudière fioul dès 169 €. Avec un contrat d'entretien annuel, vous bénéficiez d'un tarif préférentiel et d'une priorité d'intervention.` },
      { q: () => `L'entretien de chaudière est-il obligatoire ?`, a: () => `Oui. L'entretien annuel est obligatoire pour toutes les chaudières de 4 à 400 kW, qu'elles fonctionnent au gaz, au fioul ou au bois. Il doit être réalisé par un professionnel qualifié.` },
      { q: () => `Qui paie l'entretien : locataire ou propriétaire ?`, a: () => `L'entretien annuel est à la charge du locataire, sauf clause contraire du bail. Le remplacement de la chaudière reste à la charge du propriétaire.` },
      { q: () => `Que contient l'attestation d'entretien ?`, a: () => `L'attestation indique les opérations réalisées, le taux de monoxyde de carbone mesuré, le rendement de la chaudière et des conseils d'amélioration. Elle doit être conservée deux ans.` },
      { q: () => `Quand faire entretenir sa chaudière ?`, a: () => `Idéalement avant l'hiver, entre mai et octobre, pour éviter les pannes au moment des grands froids et obtenir un rendez-vous plus facilement.` },
      { q: () => `Entretenez-vous toutes les marques ?`, a: () => `Oui : Saunier Duval, Frisquet, De Dietrich, Viessmann, ELM Leblanc, Chaffoteaux, Vaillant, Atlantic, Chappée et la plupart des autres marques.` },
    ],
    knowsAbout: ["Entretien chaudière", "Entretien chaudière gaz", "Entretien chaudière fioul", "Attestation d'entretien", "Contrat d'entretien chaudière", "Ramonage"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Entretien chaudière ${city}`,
    schemaDescription: (city, cp) => `Entretien annuel de chaudière gaz, fioul et à condensation à ${city} (${cp}), attestation remise. Toutes marques.`,
    schemaKeywords: (city, cp) => `entretien chaudière ${city}, entretien chaudière gaz ${city}, contrat entretien chaudière ${cp}, attestation entretien chaudière ${city}`,
    schemaSlogan: "Une chaudière sûre et performante toute l'année",
    schemaOffers: [
      { name: "Entretien de chaudière gaz", desc: (city) => `Entretien annuel de chaudière gaz avec attestation à ${city}.`, price: "119", unit: "intervention" },
      { name: "Entretien de chaudière fioul", desc: (city) => `Entretien annuel de chaudière fioul avec attestation à ${city}.`, price: "169", unit: "intervention" },
      { name: "Contrat d'entretien annuel", desc: (city) => `Contrat d'entretien annuel de chaudière à ${city}.`, price: "129", unit: "an" },
      { name: "Désembouage", desc: (city) => `Désembouage du circuit de chauffage à ${city}.`, price: "490", unit: "intervention" },
    ],
    tarifTitle: (city) => `Nos tarifs d'entretien de chaudière à ${city}`,
    tarifSubtitle: "Tarifs indicatifs TTC, attestation d'entretien comprise",
    serviceCards: [
      { title: "Nettoyage", desc: () => `Nettoyage du corps de chauffe, du brûleur et de l'échangeur pour un rendement optimal.`, image: IMG.entretienChaudiere, svgPaths: cogPath },
      { title: "Contrôle de sécurité", desc: () => `Vérification des organes de sécurité et mesure du monoxyde de carbone.`, image: IMG.chaudiere, svgPaths: shieldPath },
      { title: "Réglage de la combustion", desc: () => `Analyse et réglage de la combustion pour consommer moins et polluer moins.`, image: IMG.chauffagiste, svgPaths: flamePath },
      { title: "Pression et vase d'expansion", desc: () => `Contrôle de la pression du circuit et du gonflage du vase d'expansion.`, image: IMG.tuyauterieCuivre, svgPaths: dropPath },
      { title: "Attestation", desc: (c) => `Attestation d'entretien remise à ${c}, à conserver et à transmettre à votre assureur.`, image: IMG.chaudierePanne, svgPaths: checkPath },
      { title: "Contrat annuel", desc: () => `Entretien planifié chaque année et priorité d'intervention en cas de panne.`, image: IMG.radiateur, svgPaths: clockPath },
    ],
    seoBlocks: [
      {
        title: (c) => `Entretien annuel de chaudière à ${c} : une obligation et une sécurité`,
        text: (c) => `L'entretien annuel est obligatoire pour toutes les chaudières gaz, fioul et bois. Il protège votre foyer du risque d'intoxication au monoxyde de carbone, prolonge la durée de vie de la chaudière et réduit votre consommation.\n\nÀ ${c}, nos chauffagistes réalisent un entretien complet et vous remettent l'attestation exigée par votre assureur.`,
        image: IMG.entretienChaudiere,
        imageAlt: (c) => `Entretien d'une chaudière gaz murale à ${c}`,
      },
      {
        title: () => `Le contrat d'entretien : la tranquillité toute l'année`,
        text: (c) => `Avec un contrat d'entretien, nous vous recontactons chaque année pour planifier la visite. Vous bénéficiez d'un tarif préférentiel et d'une priorité d'intervention en cas de panne, même en plein hiver à ${c}.`,
        image: IMG.chaudiere,
        imageAlt: (c) => `Chaudière murale entretenue à ${c}`,
      },
    ],
    quoteFormTitle: "Entretien de chaudière : prenez rendez-vous",
    quoteFormSubtitle: "Attestation d'entretien remise, toutes marques",
    etapes: {
      titre: "L'entretien de votre chaudière en 3 étapes",
      contact: "Par téléphone, WhatsApp ou formulaire, indiquez le type et la marque de votre chaudière, ainsi que vos disponibilités.",
      intervention: "Un chauffagiste entretient votre chaudière et vous remet l'attestation d'entretien le jour même.",
    },
  },

  // ── 8. Pompe à chaleur ─────────────────────────────────────────────────────
  {
    slug: "pompe-a-chaleur",
    label: "Pompe à chaleur",
    heroImage: IMG.pac,
    aboutImage: IMG.remplacementChaudiere,
    title: (city, cp) => `Pompe à chaleur à ${city} (${cp}) : installation et dépannage | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Installation, entretien et dépannage de pompe à chaleur air/eau et air/air à ${city} ${dept}. Remplacement de chaudière, conseils sur les aides. Devis gratuit.`,
    h1: (city) => `Pompe à chaleur à ${city}`,
    heroCardBadge: "Étude et devis gratuits",
    heroCardTitle: "Pompe à chaleur",
    heroCardSub: "Installation, entretien, dépannage",
    heroUrgence: "Jusqu'à 3 fois moins d'énergie consommée qu'un chauffage classique",
    heroIntro: (city) => `Vous souhaitez remplacer votre vieille chaudière ou réduire votre facture de chauffage à ${city} ? Nos chauffagistes installent, entretiennent et dépannent les pompes à chaleur air/eau et air/air.`,
    heroSpecialiste: (city) => `Spécialiste de la pompe à chaleur à ${city}`,
    checkpoints: [
      "Étude de vos besoins",
      "Air/eau et air/air",
      "Conseils sur les aides",
      "Entretien et dépannage",
    ],
    messagePlaceholder: "Décrivez votre projet (surface, chauffage actuel, radiateurs ou plancher chauffant, eau chaude...)",
    aboutTitle: (city) => `Pompe à chaleur à ${city}`,
    aboutParagraph: (city) => `Nos chauffagistes interviennent à ${city} et ses environs pour l'installation, l'entretien et le dépannage des pompes à chaleur. La pompe à chaleur air/eau remplace une chaudière en se raccordant à vos radiateurs ou à votre plancher chauffant, et peut produire l'eau chaude sanitaire. La pompe à chaleur air/air (climatisation réversible) chauffe en hiver et rafraîchit en été. Nous étudions votre logement (surface, isolation, émetteurs existants), dimensionnons l'équipement, réalisons l'installation et la mise en service, puis assurons l'entretien et le dépannage. Nous vous informons sur les aides à la rénovation énergétique auxquelles votre projet peut prétendre.`,
    ctaTitle: (city) => `Un projet de pompe à chaleur à ${city} ?`,
    ctaText: (city) => `Nos chauffagistes étudient votre projet à ${city} et vous remettent un devis gratuit et détaillé.`,
    faqSectionTitle: "Tout savoir sur la pompe à chaleur",
    faqItems: [
      { q: (c) => `Combien coûte une pompe à chaleur à ${c} ?`, a: () => `Le prix d'une pompe à chaleur air/eau dépend de la puissance nécessaire et de l'installation existante. Il est établi sur devis après étude de votre logement. L'entretien est proposé dès 149 €.` },
      { q: () => `Une pompe à chaleur peut-elle remplacer ma chaudière ?`, a: () => `Oui, une pompe à chaleur air/eau se raccorde à vos radiateurs ou à votre plancher chauffant existants. Nous vérifions que vos émetteurs sont adaptés lors de l'étude.` },
      { q: () => `Existe-t-il des aides pour installer une pompe à chaleur ?`, a: () => `Oui, sous conditions : MaPrimeRénov', certificats d'économies d'énergie (CEE), TVA réduite et éco-prêt à taux zéro. Les aides dépendent de vos revenus et de votre logement.` },
      { q: () => `L'entretien d'une pompe à chaleur est-il obligatoire ?`, a: () => `Oui, pour les pompes à chaleur contenant plus de 2 kg de fluide frigorigène, un contrôle d'étanchéité est obligatoire. Un entretien régulier est de toute façon recommandé pour garder un bon rendement.` },
      { q: () => `Dépannez-vous les pompes à chaleur ?`, a: () => `Oui. Nous intervenons sur les pannes de pompes à chaleur air/eau et air/air : code erreur, unité extérieure givrée, perte de pression, circulateur, sondes.` },
      { q: () => `Une pompe à chaleur est-elle bruyante ?`, a: () => `Les modèles récents sont silencieux. Nous choisissons l'emplacement de l'unité extérieure pour limiter toute gêne, pour vous comme pour vos voisins.` },
    ],
    knowsAbout: ["Pompe à chaleur", "Pompe à chaleur air/eau", "Pompe à chaleur air/air", "Installation pompe à chaleur", "Entretien pompe à chaleur", "Remplacement chaudière"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Pompe à chaleur ${city}`,
    schemaDescription: (city, cp) => `Installation, entretien et dépannage de pompe à chaleur air/eau et air/air à ${city} (${cp}). Devis gratuit.`,
    schemaKeywords: (city, cp) => `pompe à chaleur ${city}, installation pompe à chaleur ${city}, PAC air eau ${cp}, entretien pompe à chaleur ${city}`,
    schemaSlogan: "Un chauffage plus économique et plus écologique",
    schemaOffers: [
      { name: "Étude et devis", desc: (city) => `Étude de faisabilité d'une pompe à chaleur à ${city}.` },
      { name: "Installation de pompe à chaleur air/eau", desc: (city) => `Installation d'une pompe à chaleur air/eau à ${city}.` },
      { name: "Entretien de pompe à chaleur", desc: (city) => `Entretien et contrôle d'étanchéité d'une pompe à chaleur à ${city}.`, price: "149", unit: "intervention" },
      { name: "Dépannage de pompe à chaleur", desc: (city) => `Dépannage de pompe à chaleur à ${city}.`, price: "119", unit: "intervention" },
    ],
    tarifTitle: () => "Nos tarifs d'installation et d'entretien de pompe à chaleur",
    tarifSubtitle: "Tarifs indicatifs TTC : installation chiffrée sur devis après étude",
    serviceCards: [
      { title: "PAC air/eau", desc: () => `Remplacement de chaudière par une pompe à chaleur raccordée à vos radiateurs ou plancher chauffant.`, image: IMG.pac, svgPaths: sunPath },
      { title: "PAC air/air", desc: () => `Climatisation réversible : chauffage l'hiver, rafraîchissement l'été.`, image: IMG.pac, svgPaths: sunPath },
      { title: "Étude et dimensionnement", desc: (c) => `Étude de votre logement à ${c} pour choisir la bonne puissance.`, image: IMG.chauffagiste, svgPaths: checkPath },
      { title: "Entretien", desc: () => `Contrôle d'étanchéité, nettoyage des unités et vérification du rendement.`, image: IMG.entretienChaudiere, svgPaths: cogPath },
      { title: "Dépannage", desc: () => `Code erreur, givrage, perte de pression, circulateur ou sonde : diagnostic et réparation.`, image: IMG.collecteur, svgPaths: boltPath },
      { title: "Remplacement de chaudière", desc: () => `Dépose de l'ancienne chaudière et mise en service de votre nouvelle installation.`, image: IMG.remplacementChaudiere, svgPaths: flamePath },
    ],
    seoBlocks: [
      {
        title: (c) => `Remplacer sa chaudière par une pompe à chaleur à ${c}`,
        text: (c) => `Une pompe à chaleur air/eau capte les calories de l'air extérieur pour chauffer votre logement et votre eau chaude. Elle consomme jusqu'à trois fois moins d'énergie qu'un chauffage classique.\n\nÀ ${c}, nos chauffagistes étudient votre logement et vos émetteurs pour vous proposer une installation bien dimensionnée, gage de confort et d'économies.`,
        image: IMG.pac,
        imageAlt: (c) => `Pompe à chaleur air/eau installée à ${c}`,
      },
      {
        title: () => `Les aides pour votre pompe à chaleur`,
        text: (c) => `MaPrimeRénov', primes CEE, TVA réduite et éco-prêt à taux zéro peuvent réduire nettement le coût de votre projet, selon vos revenus et votre logement.\n\nNous vous informons sur les aides auxquelles vous pouvez prétendre à ${c} lors de l'étude de votre projet.`,
        image: IMG.remplacementChaudiere,
        imageAlt: (c) => `Chaufferie rénovée à ${c}`,
      },
    ],
    quoteFormTitle: "Pompe à chaleur : votre étude gratuite",
    quoteFormSubtitle: "Installation, entretien et dépannage",
    etapes: {
      titre: "Votre pompe à chaleur en 3 étapes",
      contact: "Par téléphone, WhatsApp ou formulaire, décrivez votre logement et votre chauffage actuel.",
      intervention: "Un chauffagiste étudie votre projet, vous remet un devis détaillé puis réalise l'installation et la mise en service.",
    },
  },
  // ── 9. Dépannage d'urgence (plomberie et chauffage) ─────────────────────────
  {
    slug: "depannage-urgence",
    label: "Dépannage d'urgence",
    heroImage: IMG.plombier,
    aboutImage: IMG.urgencePlomberie,
    title: (city, cp) => `Dépannage d'urgence plomberie à ${city} (${cp}) 24h/24 | Plomberie Rapidex`,
    metaDescription: (city, dept) => `Urgence plomberie ou chauffage à ${city} ${dept} : fuite d'eau, dégât des eaux, WC bouché, chaudière en panne. Intervention 24h/24 et 7j/7, prix annoncé avant.`,
    h1: (city) => `Dépannage d'urgence plomberie et chauffage à ${city}`,
    heroCardBadge: "Prix annoncé avant intervention",
    heroCardTitle: "Urgence 24h/24 et 7j/7",
    heroCardSub: "Fuite, dégât des eaux, WC bouché, plus de chauffage",
    heroUrgence: "Urgence ? Appelez-nous jour et nuit, week-end et jours fériés compris",
    heroIntro: (city) => `Canalisation qui éclate, WC qui déborde, chaudière arrêtée en plein hiver ou ballon d'eau chaude percé à ${city} ? Appelez-nous de jour comme de nuit : nous vous guidons par téléphone pour limiter les dégâts, puis nous intervenons pour mettre l'installation en sécurité et réparer.`,
    heroSpecialiste: (city) => `Votre dépanneur d'urgence à ${city}`,
    checkpoints: [
      "Disponible 24h/24 et 7j/7",
      "Conseils immédiats par téléphone",
      "Prix annoncé avant intervention",
      "Mise en sécurité puis réparation",
    ],
    messagePlaceholder: "Décrivez l'urgence (fuite, débordement, plus de chauffage, plus d'eau chaude, eau coupée ou non...)",
    aboutTitle: (city) => `Votre dépannage d'urgence à ${city}`,
    aboutParagraph: (city) => `Une urgence de plomberie ou de chauffage ne peut pas attendre l'ouverture des bureaux. Nous répondons 24h/24 et 7j/7 à ${city} et ses environs, y compris la nuit, le week-end et les jours fériés. Dès votre appel, nous vous indiquons les bons gestes : couper l'arrivée d'eau, protéger l'installation électrique, arrêter le chauffe-eau ou la chaudière. Sur place, la priorité est de stopper la fuite ou le débordement et de mettre votre logement en sécurité. Nous recherchons ensuite l'origine de la panne et vous annonçons le prix avant de commencer la réparation. Si une pièce spécifique doit être commandée, nous réalisons une réparation provisoire quand c'est possible et revenons pour la réparation définitive. En cas de dégât des eaux, la facture précise l'origine du sinistre pour votre assurance.`,
    ctaTitle: (city) => `Une urgence à ${city} ? Appelez-nous maintenant`,
    ctaText: (city) => `Fuite d'eau, débordement ou panne de chauffage à ${city} : nous répondons 24h/24 et 7j/7. Conseils par téléphone, prix annoncé avant intervention, travaux garantis.`,
    faqSectionTitle: "Tout savoir sur nos dépannages d'urgence",
    faqItems: [
      { q: () => `Quelles situations sont de vraies urgences ?`, a: () => `Une fuite que vous n'arrivez pas à arrêter, un dégât des eaux, un WC unique bouché ou qui déborde, un ballon d'eau chaude percé, une chaudière en panne par temps froid : dans ces cas, appelez sans attendre. Un robinet qui goutte ou un évier un peu lent peut attendre un rendez-vous en journée.` },
      { q: () => `Que faire en attendant l'arrivée du plombier ?`, a: () => `Fermez le robinet d'arrêt général, coupez l'électricité si l'eau approche de prises ou d'appareils, éloignez les meubles et prenez des photos pour votre assurance. Prévenez aussi vos voisins du dessous en appartement.` },
      { q: () => `Je sens une odeur de gaz : dois-je vous appeler ?`, a: () => `Pas en premier. N'actionnez aucun interrupteur, ouvrez les fenêtres, fermez le robinet de gaz et sortez. Une fois dehors, appelez Urgence Sécurité Gaz au 0 800 47 33 33 (gratuit, 24h/24). Nous intervenons ensuite sur la chaudière, une fois les lieux sécurisés.` },
      { q: (c) => `Combien coûte un dépannage d'urgence à ${c} ?`, a: () => `Le déplacement et le diagnostic sont proposés dès 69 € et une réparation de fuite dès 99 €. Le tarif dépend de la panne, des pièces et de l'heure d'intervention : il vous est annoncé avant le début des travaux.` },
      { q: (c) => `Intervenez-vous la nuit et les jours fériés à ${c} ?`, a: () => `Oui, nous répondons 24h/24 et 7j/7 toute l'année. Le délai d'arrivée dépend de votre commune et des interventions en cours : nous vous l'indiquons au téléphone.` },
      { q: () => `L'assurance prend-elle en charge une urgence ?`, a: () => `Selon votre contrat, l'assurance habitation peut couvrir les dommages d'un dégât des eaux et parfois la recherche de fuite. Déclarez le sinistre dans les 5 jours ouvrés et conservez notre facture.` },
    ],
    knowsAbout: ["Dépannage d'urgence", "Plombier urgence", "Chauffagiste urgence", "Fuite d'eau urgente", "Dégât des eaux", "WC bouché", "Chaudière en panne"],
    schemaName: (city) => `PLOMBERIE RAPIDEX – Dépannage d'urgence ${city}`,
    schemaDescription: (city, cp) => `Dépannage d'urgence en plomberie et chauffage à ${city} (${cp}), 24h/24 et 7j/7 : fuite d'eau, débordement, WC bouché, chaudière et chauffe-eau en panne.`,
    schemaKeywords: (city, cp) => `plombier urgence ${city}, dépannage urgence ${cp}, urgence fuite d'eau ${city}, plombier nuit ${city}, plombier dimanche ${city}`,
    schemaSlogan: "Une urgence ? Nous répondons 24h/24 et 7j/7",
    schemaOffers: [
      { name: "Déplacement et diagnostic d'urgence", desc: (city) => `Déplacement et diagnostic d'une urgence de plomberie à ${city}.`, price: "69", unit: "intervention" },
      { name: "Réparation de fuite en urgence", desc: (city) => `Arrêt et réparation d'une fuite d'eau à ${city}.`, price: "99", unit: "intervention" },
      { name: "Débouchage en urgence", desc: (city) => `Débouchage d'un WC, d'un évier ou d'une douche à ${city}.`, price: "89", unit: "intervention" },
      { name: "Dépannage de chaudière en urgence", desc: (city) => `Dépannage d'une chaudière en panne à ${city}, hors pièces.`, price: "99", unit: "intervention" },
    ],
    tarifTitle: (city) => `Nos tarifs de dépannage d'urgence à ${city}`,
    tarifSubtitle: "Tarifs indicatifs TTC, hors pièces de chauffage : le prix exact, selon l'heure et la panne, vous est annoncé avant l'intervention",
    serviceCards: [
      { title: "Fuite d'eau et dégât des eaux", desc: (c) => `Eau qui coule sans s'arrêter, plafond qui goutte ou infiltration chez le voisin à ${c} : coupure de l'eau, réparation de la fuite et facture détaillée pour l'assurance.`, image: IMG.fuite, svgPaths: dropPath },
      { title: "Plus d'eau chaude", desc: () => `Chauffe-eau qui ne chauffe plus, ballon percé ou qui fait disjoncter : mise en sécurité, réparation ou remplacement.`, image: IMG.chauffeEau, svgPaths: boltPath },
      { title: "Panne de chauffage et chaudière", desc: () => `Chaudière en sécurité, code erreur ou qui ne démarre plus en plein hiver : diagnostic et remise en route, toutes marques.`, image: IMG.chaudierePanne, svgPaths: flamePath },
      { title: "WC ou canalisation bouchés", desc: () => `WC qui déborde, évier ou douche qui ne se vident plus, eaux usées qui remontent : débouchage à la pompe, au furet ou par hydrocurage.`, image: IMG.debouchage, svgPaths: cogPath },
      { title: "Chasse d'eau en panne", desc: () => `Chasse d'eau qui coule en continu, ne se remplit plus ou ne se déclenche pas : réparation ou remplacement du mécanisme et du robinet flotteur.`, image: IMG.saWc, svgPaths: homePath },
      { title: "Radiateurs qui ne chauffent plus", desc: () => `Radiateurs froids, tièdes ou qui fuient : purge, remise en pression du circuit, déblocage du robinet thermostatique ou réparation de la fuite.`, image: IMG.radiateur, svgPaths: sunPath },
    ],
    seoBlocks: [
      {
        title: (c) => `Urgence plomberie à ${c} : d'abord stopper les dégâts`,
        text: (c) => `Lors d'une fuite importante, chaque minute compte. À ${c}, nous vous aidons dès l'appel à trouver le robinet d'arrêt et à couper l'eau, puis nous intervenons pour isoler la partie endommagée et rétablir l'eau dans le reste du logement dès que possible.\n\nLa réparation vient ensuite, avec un prix annoncé avant les travaux. Si l'origine de la fuite n'est pas visible, une recherche de fuite sans casse inutile permet de la localiser.`,
        image: IMG.fuite,
        imageAlt: (c) => `Réparation en urgence d'une fuite d'eau à ${c}`,
      },
      {
        title: () => `Panne de chauffage ou d'eau chaude : une remise en route rapide`,
        text: (c) => `Avant de nous appeler, vérifiez la pression de la chaudière (entre 1 et 1,5 bar à froid), le thermostat et le disjoncteur, puis tentez un seul réarmement. Si la panne persiste, un chauffagiste se déplace à ${c} pour en trouver la cause.\n\nPour un ballon d'eau chaude qui fuit, coupez son alimentation électrique et son arrivée d'eau froide. Nous vous dirons sur place s'il peut être réparé ou s'il faut le remplacer.`,
        image: IMG.chaudierePanne,
        imageAlt: (c) => `Dépannage en urgence d'une chaudière à ${c}`,
      },
    ],
    quoteFormTitle: "Une urgence : demandez votre dépannage",
    quoteFormSubtitle: "Pour une intervention immédiate, le plus rapide est de nous appeler",
    etapes: {
      titre: "Votre urgence prise en charge en 3 étapes",
      contact: "Appelez-nous de jour comme de nuit : nous vous donnons les premiers gestes pour limiter les dégâts et un délai d'arrivée.",
      intervention: "Nous mettons l'installation en sécurité, puis réparons, le plus souvent dès le premier passage. Pièces et main-d'œuvre garanties.",
    },
  },
]

// Titre de la section « Nos services » de chaque prestation
export const SERVICES_SECTION_TITLE: Record<string, string> = {
  "depannage-plomberie": "Les équipements de plomberie que nous traitons",
  "depannage-chauffage": "Les équipements de chauffage que nous traitons",
  "recherche-fuite-eau": "Nos méthodes de recherche de fuite",
  "debouchage-canalisation": "Nos solutions de débouchage",
  "chauffe-eau": "Nos solutions pour votre chauffe-eau",
  "installation-sanitaire": "Nos installations sanitaires",
  "entretien-chaudiere": "Ce que comprend l'entretien",
  "pompe-a-chaleur": "Nos solutions pompe à chaleur",
  "depannage-urgence": "Les urgences que nous traitons",
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getSousServiceBySlug(slug: string): SousServiceConfig | undefined {
  return SOUS_SERVICES.find((s) => s.slug === slug)
}

// ─── Resolved (serializable) config ──────────────────────────────────────────

export interface ResolvedSousServiceConfig {
  slug: string
  label: string
  heroImage: string
  ogImage?: string
  aboutImage: string
  engagementImage?: string
  title: string
  metaDescription: string
  h1: string
  heroCardBadge: string
  heroCardTitle: string
  heroCardSub: string
  heroUrgence: string
  heroIntro: string
  heroSpecialiste: string
  checkpoints: string[]
  messagePlaceholder: string
  aboutTitle: string
  aboutParagraph: string
  ctaTitle: string
  ctaText: string
  faqSectionTitle: string
  faqItems: { q: string; a: string }[]
  knowsAbout: string[]
  schemaName: string
  schemaDescription: string
  schemaKeywords: string
  schemaSlogan: string
  schemaOffers: { name: string; desc: string; price?: string; unit?: string }[]
  tarifTitle: string
  tarifSubtitle: string
  serviceCards: { title: string; desc: string; image: string; svgPaths: string[] }[]
  quoteFormTitle: string
  quoteFormSubtitle: string
  // Section « Comment ça marche ? » : titre, étape 1 (contact) et étape 3 (intervention) propres à la prestation
  etapes: { titre: string; contact: string; intervention: string }
}

export function resolveSousServiceConfig(
  config: SousServiceConfig,
  city: string,
  cp: string,
  deptName: string,
  pageUrl: string,
): ResolvedSousServiceConfig {
  return {
    slug: config.slug,
    label: config.label,
    heroImage: config.heroImage,
    ogImage: config.ogImage,
    engagementImage: config.engagementImage,
    aboutImage: config.aboutImage,
    title: config.title(city, cp),
    metaDescription: config.metaDescription(city, deptName),
    h1: config.h1(city),
    heroCardBadge: config.heroCardBadge,
    heroCardTitle: config.heroCardTitle,
    heroCardSub: config.heroCardSub,
    heroUrgence: config.heroUrgence,
    heroIntro: config.heroIntro(city),
    heroSpecialiste: config.heroSpecialiste(city),
    checkpoints: config.checkpoints,
    messagePlaceholder: config.messagePlaceholder,
    aboutTitle: config.aboutTitle(city),
    aboutParagraph: config.aboutParagraph(city),
    ctaTitle: config.ctaTitle(city),
    ctaText: config.ctaText(city),
    faqSectionTitle: config.faqSectionTitle,
    faqItems: config.faqItems.map((f) => ({ q: f.q(city), a: f.a(city) })),
    knowsAbout: config.knowsAbout,
    schemaName: config.schemaName(city),
    schemaDescription: config.schemaDescription(city, cp),
    schemaKeywords: config.schemaKeywords(city, cp),
    schemaSlogan: config.schemaSlogan,
    schemaOffers: config.schemaOffers.map((o) => ({
      name: o.name,
      desc: o.desc(city, pageUrl),
      price: o.price,
      unit: o.unit,
    })),
    tarifTitle: config.tarifTitle(city),
    tarifSubtitle: config.tarifSubtitle,
    serviceCards: config.serviceCards.map((c) => ({
      title: c.title,
      desc: c.desc(city),
      image: c.image,
      svgPaths: c.svgPaths,
    })),
    quoteFormTitle: config.quoteFormTitle,
    quoteFormSubtitle: config.quoteFormSubtitle,
    etapes: config.etapes,
  }
}


// ─── Version nationale (sans ville ni département) ───────────────────────────
// Les textes sont écrits pour une ville (« … à Angers »). Pour les pages /nos-services/[slug],
// on les résout avec des marqueurs puis on retire proprement la mention de lieu.

const CITY = "§VILLE§"
const CP = "§CP§"
const DEPT = "§DEPT§"

function withoutPlace(text: string): string {
  return text
    .replace(new RegExp(`à ${CITY} et dans toute la région`, "g"), "à Angers et dans tout le Maine-et-Loire")
    .replace(new RegExp(`à ${CITY} et ses environs`, "g"), "à Angers et dans tout le Maine-et-Loire")
    .replace(new RegExp(`à ${CITY} et dans les communes[^.]*`, "g"), "à Angers et dans tout le Maine-et-Loire")
    // « À Angers, notre équipe… » → « Notre équipe… »
    .replace(new RegExp(`(^|[.!?]\\s+)À ${CITY}, (\\p{L})`, "gu"), (_m, start: string, letter: string) => start + letter.toUpperCase())
    .replace(new RegExp(`\\s*\\(${CP}\\)`, "g"), "")
    .replace(new RegExp(`\\s+(à|de|sur|dans|près de) ${CITY}`, "g"), "")
    .replace(new RegExp(`\\s*(${CITY}|${CP}|${DEPT})`, "g"), "")
    .replace(/\s+([,.])/g, "$1")
    // Espaces doublés réduits, sans toucher aux sauts de paragraphe (\n\n des blocs « En détail »)
    .replace(/[^\S\n]{2,}/g, " ")
    .trim()
}

function stripPlaces<T>(value: T): T {
  if (typeof value === "string") return withoutPlace(value) as T
  if (Array.isArray(value)) return value.map(stripPlaces) as T
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, stripPlaces(v)])) as T
  }
  return value
}

export function resolveSousServiceNational(config: SousServiceConfig, pageUrl: string): ResolvedSousServiceConfig {
  return stripPlaces(resolveSousServiceConfig(config, CITY, CP, DEPT, pageUrl))
}

// ─── Version département (/maine-et-loire/depannage-plomberie) ─────────────────
// Même principe : « à Angers » devient « en Maine-et-Loire », « Angers (49000) » devient « Maine-et-Loire (49) ».

function mapStrings<T>(value: T, fn: (s: string) => string): T {
  if (typeof value === "string") return fn(value) as T
  if (Array.isArray(value)) return value.map((v) => mapStrings(v, fn)) as T
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mapStrings(v, fn)])) as T
  }
  return value
}

export function resolveSousServiceDepartment(
  config: SousServiceConfig,
  dept: { name: string; displayName: string; postalCode: string },
  pageUrl: string,
): ResolvedSousServiceConfig {
  // displayName : « en Maine-et-Loire »
  const inDept = dept.displayName
  const InDept = inDept.charAt(0).toUpperCase() + inDept.slice(1)
  const resolved = mapStrings(resolveSousServiceConfig(config, CITY, CP, DEPT, pageUrl), (text) =>
    text
      .replace(new RegExp(`à ${CITY} ${DEPT}`, "g"), inDept)
      .replace(new RegExp(`à ${CITY} et (dans toute la région|ses environs)`, "g"), inDept)
      .replace(new RegExp(`à ${CITY} et dans les communes[^.]*`, "g"), inDept)
      .replace(new RegExp(`(^|[.!?]\\s+)À ${CITY},`, "g"), (_m, start: string) => `${start}${InDept},`)
      .replace(new RegExp(`(à|dans|près de) ${CITY}`, "g"), inDept)
      .replace(new RegExp(`(de|sur) ${CITY}`, "g"), `$1 ${dept.name}`)
      .replace(new RegExp(CITY, "g"), dept.name)
      .replace(new RegExp(CP, "g"), dept.postalCode)
      .replace(new RegExp(DEPT, "g"), inDept),
  )
  // Titre principal sans lieu : la page ajoute « en Maine-et-Loire » en surligné
  return { ...resolved, h1: resolveSousServiceNational(config, pageUrl).h1 }
}
