// « dans tout le Maine-et-Loire » : le site ne couvre que le Maine-et-Loire (département masculin)
export function getDepartmentAreaPhrase(
  departmentConfig?: { name: string; displayName: string } | null,
  departmentSlug?: string,
): string {
  if (departmentSlug === "maine-et-loire") return "dans tout le Maine-et-Loire"
  return departmentConfig?.displayName ?? "dans tout le Maine-et-Loire"
}
