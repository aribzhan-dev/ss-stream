import type { Language } from '@/shared/api/types'

const LOCALES: Record<Language, string> = { kk: 'kk-KZ', ru: 'ru-RU' }

export function formatMoney(amount: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(amount).replace(/[\u00a0\u202f]/g, ' ')} ₸`
}

export function formatDateTime(iso: string, language: Language = 'ru'): string {
  return new Intl.DateTimeFormat(LOCALES[language], {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(iso))
}

export function applyDiscount(price: number, discountPercent: number): number {
  return Math.round((price * (100 - discountPercent)) / 100)
}
