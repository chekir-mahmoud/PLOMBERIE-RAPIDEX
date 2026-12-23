"use client"

import type React from "react"
import { useState } from "react"
import { DEFAULT_PHONE } from "@/lib/phone-config"
import Header from "@/components/header"
import HomeHero from "@/components/home-hero"
import SectionEyebrow from "@/components/section-eyebrow"
import Footer from "@/components/Footer"
import QuoteForm from "@/components/quote-form"
import FloatingButtons from "@/components/FloatingButtons"
import { Phone, Plus, Wrench, Zap, MapPin, Euro, DollarSign, FileText, ShieldCheck } from "lucide-react"

export default function FAQPage() {
  const phoneConfig = DEFAULT_PHONE
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  // Icônes mapping
  const iconMap: { [key: string]: React.ComponentType<{ className?: string; strokeWidth?: number }> } = {
    Wrench,
    Zap,
    MapPin,
    Euro,
    DollarSign,
    ShieldCheck,
    FileText,
  }

  const faqData = {
    clients: {
      title: "Tout savoir sur nos interventions",
      subtitle: "Plomberie, fuites, débouchage, chauffe-eau, chaudière et pompe à chaleur : nos réponses sur nos prestations et notre zone d'intervention à Angers et dans tout le Maine-et-Loire.",
      categories: [
        {
          id: "depannage",
          title: "Dépannage de plomberie",
          icon: "Wrench",
          subcategories: [
            {
              id: "depannage-details",
              title: "Fuites, bouchons et pannes",
              faqs: [
                {
                  question: "J'ai une fuite d'eau : que faire ?",
                  answer: "Fermez le robinet d'arrêt général (près du compteur ou sous l'évier), coupez l'électricité si l'eau approche d'une prise, épongez et placez un récipient sous la fuite. Prenez quelques photos pour votre assurance, puis appelez-nous : un plombier intervient 24h/24 et 7j/7.",
                },
                {
                  question: "Intervenez-vous en urgence la nuit et le week-end ?",
                  answer: "Oui. Notre service de plomberie d'urgence fonctionne 24h/24 et 7j/7, y compris le week-end et les jours fériés, pour les fuites d'eau, les dégâts des eaux et les canalisations bouchées.",
                },
                {
                  question: "Mon WC est bouché : puis-je utiliser un produit déboucheur ?",
                  answer: "Évitez les produits chimiques : ils abîment les canalisations et sont dangereux à manipuler. Essayez une ventouse ; si le bouchon persiste, nos plombiers débouchent le WC au furet ou par hydrocurage, sans abîmer la cuvette.",
                },
                {
                  question: "Comment savoir si j'ai une fuite d'eau cachée ?",
                  answer: "Fermez tous les robinets, relevez le compteur, puis contrôlez-le une à deux heures plus tard sans consommer d'eau. S'il a tourné, il y a une fuite. Nous la localisons sans casse inutile grâce à la caméra thermique et au gaz traceur.",
                },
                {
                  question: "Le dépannage est-il réalisé en une seule visite ?",
                  answer: "Dans la grande majorité des cas, oui : nos véhicules transportent les pièces les plus courantes (joints, raccords, flexibles, cartouches, mécanismes de chasse, groupes de sécurité). Si une pièce spécifique doit être commandée, l'installation est mise en sécurité en attendant la réparation.",
                },
                {
                  question: "Je n'ai plus d'eau chaude : que vérifier ?",
                  answer: "Vérifiez le disjoncteur du chauffe-eau et le contacteur heures creuses. Si le courant arrive bien, la résistance ou le thermostat sont probablement en cause : un plombier peut les tester et les remplacer rapidement.",
                },
              ],
            },
          ],
        },
        {
          id: "chauffage",
          title: "Chauffage, chaudière et pompe à chaleur",
          icon: "Zap",
          subcategories: [
            {
              id: "chauffage-details",
              title: "Nos prestations de chauffage",
              faqs: [
                {
                  question: "Ma chaudière s'est mise en sécurité : que faire ?",
                  answer: "Contrôlez la pression du circuit (entre 1 et 1,5 bar à froid), l'arrivée de gaz et le thermostat, puis tentez un réarmement. Si la chaudière se remet en sécurité, n'insistez pas : un chauffagiste doit intervenir.",
                },
                {
                  question: "Intervenez-vous sur toutes les marques de chaudières ?",
                  answer: "Oui : Saunier Duval, Frisquet, De Dietrich, Viessmann, ELM Leblanc, Chaffoteaux, Vaillant, Atlantic, Chappée et la plupart des autres fabricants, en gaz, fioul ou électrique.",
                },
                {
                  question: "L'entretien de chaudière est-il obligatoire ?",
                  answer: "Oui, l'entretien annuel est obligatoire pour les chaudières gaz, fioul et bois de 4 à 400 kW. Nous vous remettons l'attestation d'entretien demandée par votre assureur.",
                },
                {
                  question: "Mes radiateurs restent froids : pourquoi ?",
                  answer: "Un radiateur froid en haut contient de l'air et doit être purgé. Froid en bas ou plusieurs radiateurs tièdes : le circuit est probablement embouché, un désembouage est alors conseillé.",
                },
                {
                  question: "Installez-vous des pompes à chaleur ?",
                  answer: "Oui. Nous installons, entretenons et dépannons les pompes à chaleur air/eau et air/air, après une étude de votre logement, et vous informons sur les aides disponibles.",
                },
                {
                  question: "Faut-il réparer ou remplacer une vieille chaudière ?",
                  answer: "Au-delà de 15 ans, ou si les pannes se répètent, le remplacement par une chaudière à condensation ou une pompe à chaleur est souvent plus rentable. Nous vous conseillons honnêtement lors du diagnostic.",
                },
              ],
            },
          ],
        },
        {
          id: "zone",
          title: "Zone d'intervention et délais",
          icon: "MapPin",
          subcategories: [
            {
              id: "zone-details",
              title: "Où et quand intervenons-nous ?",
              faqs: [
                {
                  question: "Où intervenez-vous ?",
                  answer: "À Angers et dans tout le Maine-et-Loire : Angers Loire Métropole, le Choletais, le Saumurois, les Mauges, le Segréen et le Baugeois, des grandes villes aux petites communes rurales.",
                },
                {
                  question: "Quel est le délai d'intervention ?",
                  answer: "Pour une fuite ou une panne urgente, nous intervenons le plus rapidement possible, 24h/24 et 7j/7. Pour un entretien ou une installation, le rendez-vous est fixé selon vos disponibilités après validation du devis.",
                },
                {
                  question: "Travaillez-vous pour les copropriétés et les professionnels ?",
                  answer: "Oui. Nous intervenons pour les particuliers, les syndics de copropriété, les bailleurs, les commerces, les restaurants et les entreprises, ponctuellement ou dans le cadre d'un contrat d'entretien.",
                },
                {
                  question: "Dois-je être présent pendant l'intervention ?",
                  answer: "Oui, ou une personne de confiance : le plombier doit accéder à l'installation (compteur, robinet d'arrêt, chaudière, chauffe-eau) et vous montrer le bon fonctionnement à la fin de l'intervention.",
                },
                {
                  question: "Comment préparer l'intervention ?",
                  answer: "Dégagez l'accès à l'installation concernée et, si possible, envoyez-nous une photo de la fuite ou de la plaque signalétique de votre chaudière ou chauffe-eau. Ces informations permettent au plombier de prévoir les bonnes pièces.",
                },
                {
                  question: "Combien de temps dure une intervention ?",
                  answer: "Une réparation de fuite ou un débouchage prennent en général moins d'une heure. Le remplacement d'un chauffe-eau demande une demi-journée, celui d'une chaudière une à deux journées. Le plombier vous donne une estimation dès le diagnostic.",
                },
              ],
            },
          ],
        },
      ],
    },
    pratique: {
      title: "Devis, prix et paiement",
      subtitle: "Devis gratuit, tarifs, paiement et garanties : tout ce qu'il faut savoir avant de faire appel à nos plombiers.",
      categories: [
        {
          id: "devis",
          title: "Devis gratuit",
          icon: "FileText",
          subcategories: [
            {
              id: "devis-details",
              title: "Votre devis",
              faqs: [
                {
                  question: "Le devis est-il gratuit ?",
                  answer: "Oui. Le devis est 100 % gratuit et sans engagement. Il vous est toujours remis avant toute intervention : vous connaissez le prix avant de donner votre accord.",
                },
                {
                  question: "Comment obtenir un devis ?",
                  answer: "Remplissez le formulaire de demande de devis, appelez-nous ou écrivez-nous sur WhatsApp. Une photo de la panne ou de l'équipement nous aide à vous donner une première estimation rapide.",
                },
                {
                  question: "Le devis est-il détaillé ?",
                  answer: "Oui. Il précise le déplacement, chaque pièce remplacée (avec sa marque et sa référence), la main-d'œuvre, le taux de TVA et la durée de garantie.",
                },
                {
                  question: "Le prix peut-il changer après le devis ?",
                  answer: "Non, le prix validé est celui que vous payez. Si le plombier découvre une panne supplémentaire pendant l'intervention, il vous la signale et aucun travail supplémentaire n'est réalisé sans votre accord.",
                },
                {
                  question: "Puis-je estimer le prix en ligne ?",
                  answer: "Oui. Notre page tarifs indique les prix de départ de nos principales interventions. Pour un prix ferme, envoyez-nous une photo par WhatsApp ou demandez un devis gratuit.",
                },
                {
                  question: "Le devis m'engage-t-il ?",
                  answer: "Non. Le devis est sans engagement : vous êtes libre de l'accepter ou non. Aucune intervention n'est réalisée tant que vous ne l'avez pas validé, et sa durée de validité figure sur le devis.",
                },
              ],
            },
          ],
        },
        {
          id: "tarifs",
          title: "Prix des interventions",
          icon: "Euro",
          subcategories: [
            {
              id: "tarifs-details",
              title: "Combien coûte une intervention ?",
              faqs: [
                {
                  question: "Combien coûte l'intervention d'un plombier ?",
                  answer: "Le déplacement et le diagnostic sont proposés dès 69 €, une réparation de fuite dès 99 € et un débouchage de WC ou d'évier dès 89 €. Le prix final dépend de la panne et des pièces : il vous est annoncé avant l'intervention.",
                },
                {
                  question: "Combien coûte un dépannage de chaudière ?",
                  answer: "Le dépannage d'une chaudière est proposé dès 99 € hors pièces. Le remplacement d'une pièce (circulateur, vase d'expansion, carte, sonde) est chiffré sur devis.",
                },
                {
                  question: "Combien coûte l'entretien d'une chaudière ?",
                  answer: "L'entretien d'une chaudière gaz est proposé dès 119 €, celui d'une chaudière fioul dès 169 €, attestation comprise. Un contrat annuel vous fait bénéficier d'un tarif préférentiel.",
                },
                {
                  question: "Combien coûte le remplacement d'un chauffe-eau ?",
                  answer: "Le remplacement d'un chauffe-eau électrique de 200 litres est proposé dès 890 €, fourniture et pose comprises. Le prix dépend de la capacité, de la technologie et de l'accès.",
                },
                {
                  question: "Quel taux de TVA s'applique ?",
                  answer: "Pour les travaux réalisés dans un logement achevé depuis plus de deux ans, un taux de TVA réduit de 10 % (voire 5,5 % pour certains travaux de rénovation énergétique) peut s'appliquer, sous conditions. Le taux figure sur le devis.",
                },
                {
                  question: "Combien coûte une recherche de fuite ?",
                  answer: "Une recherche de fuite simple est proposée dès 149 €, une recherche non destructive (caméra thermique, gaz traceur, test de pression) dès 290 €. En cas de dégât des eaux, elle est souvent prise en charge par l'assurance.",
                },
              ],
            },
          ],
        },
        {
          id: "paiement",
          title: "Paiement et garanties",
          icon: "ShieldCheck",
          subcategories: [
            {
              id: "paiement-details",
              title: "Paiement et garanties",
              faqs: [
                {
                  question: "Quels moyens de paiement acceptez-vous ?",
                  answer: "Nous acceptons la carte bancaire (CB, Visa, Mastercard), le virement, le chèque et les espèces dans la limite légale de 1 000 €.",
                },
                {
                  question: "Quand dois-je payer ?",
                  answer: "Le paiement se fait à la fin de l'intervention, une fois que vous avez constaté le bon fonctionnement de votre installation. Aucun paiement à l'avance n'est demandé pour un dépannage.",
                },
                {
                  question: "Un acompte est-il demandé ?",
                  answer: "Uniquement pour les chantiers de plus de 3 000 €, par exemple le remplacement d'une chaudière ou la rénovation d'une salle de bain : un acompte de 30 % est alors demandé à la signature du devis. Le solde est réglé à la fin des travaux.",
                },
                {
                  question: "Recevrai-je une facture ?",
                  answer: "Oui, une facture détaillée vous est remise à la fin de l'intervention. Conservez-la : elle sert de justificatif pour la garantie et, en cas de dégât des eaux, pour votre assurance.",
                },
                {
                  question: "Les réparations sont-elles garanties ?",
                  answer: "Oui. Les pièces remplacées et la main-d'œuvre sont garanties. Les chaudières, chauffe-eau et équipements neufs bénéficient en plus de la garantie du fabricant. Les durées figurent sur le devis et la facture.",
                },
                {
                  question: "Que faire si la panne revient après la réparation ?",
                  answer: "Contactez-nous avec votre facture. Si la panne concerne une pièce que nous avons remplacée ou notre intervention, le plombier revient et la reprise est prise en charge dans le cadre de la garantie.",
                },
              ],
            },
          ],
        },
      ],
    },
  }

  // Numérotation continue des questions sur toute la page
  let numero = 0

  return (
    // theme-rose : même palette marine / blanc / bleu vif que l'accueil
    <div className="theme-rose min-h-screen overflow-x-hidden bg-white">
      <Header phoneConfig={phoneConfig} onContactClick={() => setIsQuoteFormOpen(true)} forceShowHeader={isQuoteFormOpen} variant="home" />

      {/* Hero : le même que les autres pages (logo, titre centré, 2 boutons, les 4 métiers en cartes) */}
      <HomeHero
        ariaLabel="Questions fréquentes sur nos services"
        title={<>Vos questions sur <span className="text-(--brand-accent)">nos services</span></>}
        image="/images/plomberie/plombier-reparation-tuyauterie.webp"
        phoneConfig={phoneConfig}
        onQuote={() => setIsQuoteFormOpen(true)}
      />

      {/* FAQ transmise à Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [faqData.clients, faqData.pratique]
              .flatMap((group) => group.categories)
              .flatMap((category) => category.subcategories)
              .flatMap((subcategory) => subcategory.faqs)
              .map((f) => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } })),
          }),
        }}
      />

      {/* Deux grandes parties : en-tête centré, puis chaque thème avec ses questions en cartes (style de la FAQ de l'accueil) */}
      {[
        { group: faqData.clients, eyebrow: "Nos prestations", bg: "bg-white" },
        { group: faqData.pratique, eyebrow: "Prix & organisation", bg: "bg-gray-50" },
      ].map(({ group, eyebrow, bg }) => (
        <section key={group.title} className={`${bg} py-12 md:py-16`}>
          <div className="container mx-auto px-4 md:px-8">
            <div className="apparition mx-auto mb-12 max-w-3xl text-center">
              <SectionEyebrow>{eyebrow}</SectionEyebrow>
              <h2 className="mb-3 text-3xl font-bold text-(--brand-primary) md:text-4xl">{group.title}</h2>
              <p className="text-lg text-balance text-gray-600">{group.subtitle}</p>
            </div>

            <div className="mx-auto max-w-7xl space-y-12">
              {group.categories.map((category) => {
                const IconComponent = iconMap[category.icon]
                const faqs = category.subcategories.flatMap((subcategory) => subcategory.faqs).map((faq) => ({ ...faq, index: numero++ }))
                const moitie = Math.ceil(faqs.length / 2)
                return (
                  <div key={category.id} className="apparition">
                    <div className="mb-5 flex items-center gap-4">
                      <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-accent) text-(--brand-on-accent)">
                        <IconComponent className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="text-xl font-bold text-(--brand-primary) md:text-2xl">{category.title}</h3>
                    </div>

                    {/* 2 colonnes indépendantes sur ordinateur : ouvrir une question ne décale pas sa voisine */}
                    <div className="grid items-start gap-3 lg:grid-cols-2 lg:gap-5">
                      {[faqs.slice(0, moitie), faqs.slice(moitie)].map((colonne, c) => (
                        <div key={c} className="space-y-3">
                          {colonne.map((faq) => (
                            <details
                              key={faq.question}
                              className="faq-item group rounded-2xl border border-gray-200 bg-white transition-all duration-300 open:border-(--brand-primary) open:shadow-lg hover:border-gray-300"
                            >
                              <summary className="flex min-h-[5.5rem] w-full cursor-pointer list-none items-center gap-4 px-5 py-4 text-left md:gap-5 md:px-6 [&::-webkit-details-marker]:hidden">
                                <span className="hidden w-7 flex-shrink-0 text-sm font-bold text-gray-400 transition-colors group-open:text-(--brand-primary) sm:block">
                                  {String(faq.index + 1).padStart(2, "0")}
                                </span>
                                {/* Espace insécable avant « ? » : le point d'interrogation ne passe jamais seul à la ligne */}
                                <span className="flex-1 font-bold text-(--brand-primary)">{faq.question.replace(/ ([?!:])/g, " $1")}</span>
                                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-white transition-all duration-300 group-open:rotate-45 group-open:bg-(--brand-accent) group-open:text-(--brand-on-accent)">
                                  <Plus className="h-5 w-5" aria-hidden="true" />
                                </span>
                              </summary>
                              <p lang="fr" className="px-5 pb-6 leading-relaxed text-gray-600 sm:pl-[4.25rem] md:pr-16">{faq.answer}</p>
                            </details>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Bandeau bleu vif d'appel, le même que sous la FAQ de l'accueil, à la fin de la page */}
            {group === faqData.pratique && (
              <div className="apparition relative mx-auto mt-14 flex max-w-7xl flex-col items-center gap-6 overflow-hidden rounded-3xl bg-(--brand-accent) px-6 py-7 text-center text-(--brand-on-accent) md:px-10 lg:flex-row lg:justify-between lg:text-left">
                <Phone className="pointer-events-none absolute -bottom-6 left-1/2 h-36 w-36 rotate-12 text-white/[0.08]" aria-hidden="true" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-(--brand-primary) px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--brand-accent) opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-(--brand-accent)" />
                    </span>
                    Rappel sous 30 min
                  </span>
                  <h3 className="mt-3 text-xl font-bold leading-tight md:text-2xl">Vous ne trouvez pas votre réponse ?</h3>
                  <p className="mt-1 max-w-2xl text-sm text-white/85">Appelez-nous ou demandez un devis gratuit : un plombier répond à vos questions et intervient 24h/24 et 7j/7, à Angers et dans tout le Maine-et-Loire.</p>
                </div>
                <div className="relative flex flex-shrink-0 flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setIsQuoteFormOpen(true)}
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-(--brand-primary) px-7 font-bold text-white transition-colors duration-300 hover:bg-white hover:text-(--brand-primary)"
                  >
                    <FileText className="h-5 w-5" aria-hidden="true" />
                    Demander un devis
                  </button>
                  <a
                    href={`tel:${phoneConfig.tel}`}
                    className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/80 px-7 font-bold transition-colors duration-300 hover:bg-white hover:text-(--brand-primary)"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    {phoneConfig.display}
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      ))}

      <Footer phoneConfig={phoneConfig} />

      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} phoneConfig={phoneConfig} />

      <FloatingButtons phoneConfig={phoneConfig} onQuoteClick={() => setIsQuoteFormOpen(true)} />
    </div>
  )
}
