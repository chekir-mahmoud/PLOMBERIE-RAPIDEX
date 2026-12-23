// Gestion du consentement aux cookies (RGPD / CNIL) et Google Consent Mode v2.
// Seul outil soumis à consentement : Google Ads (catégorie « Publicité »).
// Aucun outil de mesure d'audience n'est utilisé : analytics_storage reste toujours refusé.
// Le choix du visiteur est stocké dans un cookie first-party pendant 6 mois,
// puis relu à chaque chargement de page par le script placé dans <head>,
// avant le chargement de Google Tag Manager.

export const GTM_ID = "GTM-5G2TKP83"

export const CONSENT_COOKIE = "adv_consent"
export const CONSENT_VERSION = 1
// 6 mois (recommandation CNIL : le choix est conservé au maximum 6 mois)
export const CONSENT_MAX_AGE_SECONDS = 182 * 24 * 60 * 60

// Événement navigateur pour rouvrir le panneau (lien « Gérer les cookies »)
export const OPEN_CONSENT_EVENT = "adv:open-cookie-settings"

export interface ConsentChoice {
  v: number
  ts: number
  ads: boolean
}

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function toGtagConsent(ads: boolean) {
  const value = ads ? "granted" : "denied"
  return { ad_storage: value, ad_user_data: value, ad_personalization: value }
}

export function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null
  try {
    const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`))
    if (!match) return null
    const c = JSON.parse(decodeURIComponent(match[1])) as ConsentChoice
    if (c?.v !== CONSENT_VERSION || typeof c.ts !== "number") return null
    if (Date.now() - c.ts > CONSENT_MAX_AGE_SECONDS * 1000) return null
    return { v: c.v, ts: c.ts, ads: c.ads === true }
  } catch {
    return null
  }
}

// Supprime les cookies Google Ads déposés par le site (retrait du consentement)
function deleteAdsCookies() {
  const host = location.hostname
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`]
  for (const part of document.cookie.split("; ")) {
    const name = part.split("=")[0]
    if (!name.startsWith("_gcl_")) continue
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`
    }
  }
}

export function saveConsent(ads: boolean) {
  const value: ConsentChoice = { v: CONSENT_VERSION, ts: Date.now(), ads }
  const secure = location.protocol === "https:" ? "; Secure" : ""
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; path=/; SameSite=Lax${secure}`

  window.dataLayer = window.dataLayer || []
  // gtag est défini par le script du <head> ; repli si jamais il manque
  const gtag = window.gtag ?? function () { window.dataLayer.push(arguments) } // eslint-disable-line prefer-rest-params
  gtag("consent", "update", toGtagConsent(ads))
  window.dataLayer.push({ event: "cookie_consent_update", consent_ads: ads ? "granted" : "denied" })

  if (!ads) deleteAdsCookies()
}

export function hasAdsConsent(): boolean {
  return readConsent()?.ads === true
}

// Script exécuté dans <head> AVANT Google Tag Manager :
// 1. consentement par défaut = tout refusé ;
// 2. relecture du choix enregistré ;
// 3. chargement de GTM.
export const CONSENT_AND_GTM_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', false);
try {
  var m = document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([^;]*)/);
  if (m) {
    var c = JSON.parse(decodeURIComponent(m[1]));
    if (c && c.v === ${CONSENT_VERSION} && typeof c.ts === 'number' && Date.now() - c.ts <= ${CONSENT_MAX_AGE_SECONDS * 1000}) {
      var ads = c.ads === true ? 'granted' : 'denied';
      gtag('consent', 'update', { ad_storage: ads, ad_user_data: ads, ad_personalization: ads });
    }
  }
} catch (e) {}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');
`
