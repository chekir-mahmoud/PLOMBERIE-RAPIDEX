export interface PhoneConfig {
  display: string
  tel: string
  department: string
}

// Numéro unique du site (Angers et Maine-et-Loire)
export const DEFAULT_PHONE: PhoneConfig = {
  display: "06 14 46 98 88",
  tel: "+33614469888",
  department: "Maine-et-Loire (49)",
}

// Un seul numéro pour tout le Maine-et-Loire
export function getPhoneByDepartment(_departmentSlug?: string): PhoneConfig {
  return DEFAULT_PHONE
}
