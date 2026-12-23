// Sur-titre de section (« Nos prestations », « Nos marques »…) : trait bleu vif + libellé.
// Sur l'accueil (.theme-rose), globals.css le transforme en pastille bleu vif de largeur fixe,
// identique pour toutes les sections.
export default function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="section-eyebrow mb-3 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-(--brand-on-accent)">
      <span className="section-eyebrow-bar h-1 w-8 rounded-full bg-(--brand-accent)" aria-hidden="true" />
      {children}
    </p>
  )
}
