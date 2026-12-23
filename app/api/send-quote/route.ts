import { NextResponse } from "next/server"
import { SITE_URL } from "@/lib/site"

const escapeHtml = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

// Une ligne « libellé / valeur » du bloc client
const ligne = (libelle: string, valeur: string) => `
  <tr>
    <td style="padding:12px 0;border-bottom:1px solid #eeeeee;width:110px;vertical-align:top;font-size:13px;color:#6b7280;">${libelle}</td>
    <td style="padding:12px 0;border-bottom:1px solid #eeeeee;vertical-align:top;font-size:15px;color:#0a0a0a;font-weight:600;word-break:break-word;">${valeur}</td>
  </tr>`


export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { prenom, nom, telephone, email, adresse, message, pagePath } = body

    // Validate required fields (email facultatif)
    if (!prenom || !nom || !telephone || !adresse) {
      return NextResponse.json({ error: "Tous les champs obligatoires doivent être remplis" }, { status: 400 })
    }

    const nomComplet = `${prenom} ${nom}`.trim()
    const envoyeLe = new Date().toLocaleString("fr-FR", {
      timeZone: "Europe/Paris",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })

    // Texte copié par le bouton « Copier la demande » (sans la page d'origine)
    const texteCopie = [
      "DEMANDE DE DEVIS",
      `Reçue le ${envoyeLe}`,
      "",
      `Nom : ${nomComplet}`,
      `Téléphone : ${telephone}`,
      email ? `Email : ${email}` : null,
      `Adresse : ${adresse}`,
      "",
      "Message :",
      message ? String(message) : "(aucun message)",
    ]
      .filter((l) => l !== null)
      .join("\n")
    // Version texte de l'email : la demande et la page d'origine
    const texte = pagePath ? `${texteCopie}\n\nPage : ${SITE_URL}${pagePath}` : texteCopie

    // Le texte est passé après le # : il reste dans le navigateur et n'est jamais envoyé au serveur
    const lienCopier = `${SITE_URL}/copier#${Buffer.from(texteCopie, "utf-8").toString("base64url")}`
    const lienItineraire = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adresse)}`
    const telHref = `tel:${String(telephone).replace(/[^0-9+]/g, "")}`

    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demande de devis</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;">

          <!-- En-tête -->
          <tr>
            <td style="background:#001E56;padding:24px 24px 20px;">
              <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#0193F7;">Plomberie Rapidex</p>
              <h1 style="margin:0;font-size:22px;line-height:1.3;color:#ffffff;">Nouvelle demande de devis</h1>
              <p style="margin:8px 0 0;font-size:13px;color:#d1d5db;">Reçue le ${escapeHtml(envoyeLe)}</p>
            </td>
          </tr>
          <tr><td style="height:4px;background:#0193F7;line-height:4px;font-size:0;">&nbsp;</td></tr>

          <!-- Client -->
          <tr>
            <td style="padding:24px 24px 8px;">
              <p style="margin:0 0 4px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6b7280;">Client</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${ligne("Nom", escapeHtml(nomComplet))}
                ${ligne("Téléphone", `<a href="${escapeHtml(telHref)}" style="color:#0a0a0a;text-decoration:underline;text-decoration-color:#0193F7;">${escapeHtml(telephone)}</a>`)}
                ${email ? ligne("Email", `<a href="mailto:${escapeHtml(email)}" style="color:#0a0a0a;text-decoration:underline;text-decoration-color:#0193F7;">${escapeHtml(email)}</a>`) : ""}
                ${ligne("Adresse", `<a href="${escapeHtml(lienItineraire)}" style="color:#0a0a0a;text-decoration:underline;text-decoration-color:#0193F7;">${escapeHtml(adresse)}</a>`)}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:16px 24px 8px;">
              <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6b7280;">Message</p>
              <div style="background:#f9fafb;border-left:4px solid #0193F7;border-radius:8px;padding:14px 16px;font-size:15px;line-height:1.6;color:#111827;white-space:pre-wrap;word-break:break-word;">${
                message ? escapeHtml(message) : '<span style="color:#9ca3af;">Aucun message</span>'
              }</div>
            </td>
          </tr>

          <!-- Copier la demande -->
          <tr>
            <td style="padding:20px 24px 8px;">
              <a href="${escapeHtml(lienCopier)}" style="display:block;padding:15px 12px;border-radius:999px;background:#0193F7;border:2px solid #0193F7;color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;text-align:center;">Copier la demande</a>
            </td>
          </tr>

          <!-- Pied -->
          <tr>
            <td style="padding:16px 24px 24px;">
              ${
                pagePath
                  ? `<p style="margin:0 0 6px;font-size:13px;color:#6b7280;">Envoyée depuis la page : <a href="${escapeHtml(SITE_URL + pagePath)}" style="color:#0a0a0a;font-weight:600;">${escapeHtml(pagePath)}</a></p>`
                  : ""
              }
              <p style="margin:0;font-size:12px;color:#9ca3af;">${email ? "Répondez directement à cet email pour écrire au client. " : ""}Email automatique du site plomberie-rapidex.fr.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

    // Send email using Resend
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "PLOMBERIE RAPIDEX <onboarding@resend.dev>",
        to: "chekir.mahmoud91@gmail.com",
        // « Répondre » écrit directement au client
        ...(email ? { reply_to: String(email) } : {}),
        subject: `Demande de devis – ${nomComplet} – ${adresse}`,
        html,
        text: texte,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: "Erreur lors de l'envoi de l'email" }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ error: "Une erreur est survenue" }, { status: 500 })
  }
}
