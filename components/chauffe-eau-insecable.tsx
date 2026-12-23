import type { ReactNode } from "react"

// Garde « chauffe-eau » entier dans les grands titres (sinon le navigateur coupe la ligne au trait d'union).
// suite : mise en forme éventuelle du texte qui suit (nom de la ville surligné)
export function chauffeEauInsecable(titre: string, suite: (texte: string) => ReactNode = (t) => t): ReactNode {
  const i = titre.indexOf("chauffe-eau")
  if (i < 0) return suite(titre)
  const fin = i + "chauffe-eau".length
  return (
    <>
      {titre.slice(0, i)}
      <span className="whitespace-nowrap">{titre.slice(i, fin)}</span>
      {suite(titre.slice(fin))}
    </>
  )
}
