// Section « Ce que nous réparons » : pannes courantes (pages Plomberie, Chauffage, Recherche de fuite et Débouchage)
import { Bath, Building2, CloudRain, Cog, Droplet, Droplets, Fan, Flame, Gauge, Heater, House, Receipt, ShowerHead, Sprout, Thermometer, Trees, Utensils, Video, Volume2, Waves, Wind, Wrench, type LucideIcon } from "lucide-react"
import SectionEyebrow from "@/components/section-eyebrow"

type Panne = { icon: LucideIcon; title: string; text: string }

const PANNES_PLOMBERIE: Panne[] = [
  { icon: Droplets, title: "Fuite d'eau sur canalisation ou raccord", text: "Raccord qui suinte, flexible percé, joint usé ou canalisation fissurée : nous coupons l'eau, localisons la fuite et réparons durablement." },
  { icon: Droplet, title: "WC bouché ou chasse d'eau qui fuit", text: "WC qui déborde, chasse d'eau qui coule en continu ou ne se remplit plus : débouchage, remplacement du mécanisme ou du robinet flotteur." },
  { icon: Bath, title: "Évier, lavabo ou douche bouchés", text: "Eau qui stagne ou se vide lentement : nettoyage du siphon, débouchage au furet ou hydrocurage de l'évacuation." },
  { icon: Wrench, title: "Robinet ou mitigeur défectueux", text: "Robinet qui goutte, mitigeur dur ou qui grince, débit faible : remplacement de la cartouche, des joints ou du robinet complet." },
  { icon: Thermometer, title: "Plus d'eau chaude", text: "Ballon qui ne chauffe plus, eau tiède ou disjoncteur qui saute : contrôle et remplacement de la résistance, du thermostat ou du chauffe-eau." },
  { icon: Gauge, title: "Groupe de sécurité ou pression d'eau", text: "Groupe de sécurité qui goutte en permanence, pression trop forte ou trop faible : remplacement du groupe ou pose d'un réducteur de pression." },
  { icon: ShowerHead, title: "Joints de douche et de baignoire", text: "Infiltrations autour du receveur ou de la baignoire : reprise des joints silicone et contrôle de l'étanchéité de la bonde." },
  { icon: Flame, title: "Chaudière en panne", text: "Chaudière en sécurité, code erreur ou radiateurs froids : nos chauffagistes diagnostiquent et réparent toutes les marques." },
]

const PANNES_CHAUFFAGE: Panne[] = [
  { icon: Flame, title: "Chaudière en sécurité ou code erreur", text: "Chaudière qui se met en sécurité, ne s'allume plus ou affiche un code erreur : diagnostic complet et réparation, toutes marques." },
  { icon: Heater, title: "Radiateurs froids ou qui chauffent mal", text: "Radiateurs tièdes, froids en haut ou chauffe inégale entre les pièces : purge, équilibrage du circuit et contrôle des robinets thermostatiques." },
  { icon: Gauge, title: "Baisse de pression du circuit", text: "Pression qui chute sans cesse ou chaudière bloquée faute de pression : remise en eau, recherche de la fuite et contrôle du vase d'expansion." },
  { icon: ShowerHead, title: "Plus d'eau chaude avec la chaudière", text: "Eau tiède ou plus d'eau chaude sur une chaudière mixte : contrôle de l'échangeur, de la vanne trois voies et du débitmètre." },
  { icon: Droplets, title: "Fuite sur chaudière ou radiateur", text: "Goutte sous la chaudière, robinet de radiateur ou raccord qui fuit : remplacement des joints, du robinet ou de la pièce en cause." },
  { icon: Volume2, title: "Bruits dans le circuit de chauffage", text: "Claquements, sifflements ou gargouillis dans les radiateurs et la chaudière : purge de l'air et désembouage du circuit si nécessaire." },
  { icon: Thermometer, title: "Thermostat ou circulateur défaillant", text: "Chauffage qui ne s'arrête plus, ne démarre pas ou ignore la consigne : contrôle et remplacement du thermostat, de la sonde ou du circulateur." },
  { icon: Fan, title: "Pompe à chaleur en panne", text: "Code erreur, unité extérieure givrée, chauffe insuffisante ou perte de pression : diagnostic et réparation des pompes à chaleur air/eau et air/air." },
]

const PANNES_FUITE: Panne[] = [
  { icon: Receipt, title: "Facture d'eau anormalement élevée", text: "Consommation qui grimpe sans raison ou compteur qui tourne robinets fermés : nous localisons la fuite cachée et la réparons." },
  { icon: Droplets, title: "Fuite sur canalisation encastrée", text: "Tuyau en cuivre, PER ou multicouche qui fuit dans un mur ou une cloison : localisation précise puis réparation avec une ouverture limitée." },
  { icon: Waves, title: "Fuite sous dalle ou sous carrelage", text: "Sol humide, carrelage qui se décolle ou chape qui reste mouillée : détection sans casse et réparation ciblée de la canalisation." },
  { icon: House, title: "Tache d'humidité ou dégât des eaux", text: "Auréole au plafond, peinture qui cloque ou moisissures : recherche de l'origine de l'infiltration et rapport pour votre assurance." },
  { icon: ShowerHead, title: "Infiltration de douche ou de baignoire", text: "Eau qui passe sous le receveur ou derrière la faïence : contrôle de la bonde, des joints et des raccords encastrés, puis remise en étanchéité." },
  { icon: Heater, title: "Fuite sur circuit de chauffage", text: "Pression de chaudière qui chute sans cesse ou plancher chauffant qui fuit : localisation sur le réseau puis réparation." },
  { icon: Sprout, title: "Fuite enterrée avant compteur ou jardin", text: "Terrain détrempé, flaque persistante ou regard plein d'eau : recherche sur la canalisation enterrée et réparation de la portion en cause." },
  { icon: Gauge, title: "Perte de pression ou chasse d'eau qui coule", text: "Pression d'eau en baisse, WC ou groupe de sécurité qui coule en permanence : contrôle de l'installation et remplacement des pièces fuyardes." },
]

const PANNES_DEBOUCHAGE: Panne[] = [
  { icon: Droplet, title: "WC bouché ou qui déborde", text: "Cuvette qui se vide mal, eau qui remonte ou objet tombé dans les toilettes : débouchage à la pompe ou au furet, sans dégât." },
  { icon: Cog, title: "Sanibroyeur bloqué ou en panne", text: "Broyeur qui tourne sans évacuer, bruit anormal ou refoulement : débouchage, nettoyage et remplacement des pièces si nécessaire." },
  { icon: Utensils, title: "Évier de cuisine bouché", text: "Graisses, restes alimentaires ou marc de café dans l'évacuation : démontage et nettoyage du siphon, débouchage au furet de la canalisation." },
  { icon: Bath, title: "Douche, baignoire ou lavabo qui se vide mal", text: "Eau qui stagne à cause des cheveux, du savon ou du calcaire : nettoyage de la bonde et du siphon, débouchage de l'évacuation." },
  { icon: Wind, title: "Mauvaises odeurs de canalisation", text: "Odeurs d'égout dans la salle de bains ou la cuisine : contrôle des siphons et de la ventilation, nettoyage des dépôts dans les tuyaux." },
  { icon: Building2, title: "Colonne d'évacuation bouchée", text: "Bouchon sur une colonne commune d'immeuble ou une descente d'eaux usées : débouchage au furet électrique ou par hydrocurage." },
  { icon: CloudRain, title: "Regard ou canalisation extérieure bouchés", text: "Regard qui déborde, eaux pluviales ou eaux usées qui ne s'évacuent plus : curage du regard et hydrocurage haute pression de la canalisation." },
  { icon: Video, title: "Bouchons à répétition", text: "Canalisation qui se rebouche sans cesse : inspection par caméra pour repérer une contre-pente, un tuyau écrasé, un raccord déboîté ou des racines." },
]

const VARIANTES = {
  plomberie: { pannes: PANNES_PLOMBERIE, intro: "Nos plombiers traitent la plupart des pannes dès la première visite, avec les pièces en stock." },
  debouchage: { pannes: PANNES_DEBOUCHAGE, intro: "Nos plombiers débouchent la plupart des canalisations en une seule intervention, au furet, à la pompe ou par hydrocurage." },
  fuite: { pannes: PANNES_FUITE, intro: "Nos techniciens localisent la fuite sans casse inutile puis la réparent, le plus souvent dans la même intervention." },
  chauffage: { pannes: PANNES_CHAUFFAGE, intro: "Nos chauffagistes traitent la plupart des pannes dès la première visite, sur toutes les marques de chaudières et de pompes à chaleur." },
}

export default function PannesSection({
  className = "bg-white",
  padding = "py-10 md:py-14",
  variante = "plomberie",
}: {
  className?: string
  padding?: string
  variante?: keyof typeof VARIANTES
}) {
  const { pannes, intro } = VARIANTES[variante]
  return (
    <section className={`${className} ${padding}`} id="pannes" aria-labelledby="pannes-titre">
      <div className="container mx-auto px-4 md:px-8">
        {/* En-tête centré, comme les autres sections */}
        <div className="apparition mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <SectionEyebrow>Ce que nous réparons</SectionEyebrow>
          <h2 id="pannes-titre" className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">Pannes courantes que nous résolvons</h2>
          <p className="text-lg text-balance text-gray-600">
            {intro}
          </p>
        </div>

        {/* Cartes claires à icône bleu vif, en 2 colonnes (même largeur que « Nos services ») */}
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 md:gap-5">
          {pannes.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="apparition group flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-(--brand-primary) hover:shadow-lg md:gap-5 md:p-6"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-(--brand-accent) text-(--brand-on-accent) transition-transform duration-300 group-hover:scale-105 md:h-14 md:w-14">
                <Icon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold leading-snug text-(--brand-primary) md:text-lg">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
