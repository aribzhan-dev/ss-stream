const KZ_LOCAL_PREFIX = '8'
const KZ_COUNTRY_CODE = '7'
const KZ_NUMBER_LENGTH = 11

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === KZ_NUMBER_LENGTH && digits.startsWith(KZ_LOCAL_PREFIX)) {
    return KZ_COUNTRY_CODE + digits.slice(1)
  }
  return digits
}

export function renderTemplate(template: string, variables: Record<string, string>): string {
  return template
    .replace(/\{(\w+)\}/g, (match, key: string) => (key in variables ? variables[key] : match))
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(message)}`
}
