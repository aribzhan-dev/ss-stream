import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'

import type { Language, LocalizedText } from '@/shared/api/types'

import { kk } from './locales/kk'
import { ru } from './locales/ru'

export const LANGUAGES: Language[] = ['kk', 'ru']
export const DEFAULT_LANGUAGE: Language = 'kk'
const STORAGE_KEY = 'ss-language'

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return LANGUAGES.includes(stored as Language) ? (stored as Language) : DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

i18n.use(initReactI18next).init({
  resources: { kk: { translation: kk }, ru: { translation: ru } },
  lng: readStoredLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: { escapeValue: false },
  returnObjects: true,
})

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Storage may be unavailable in private mode; language still switches for the session.
  }
})
document.documentElement.lang = i18n.language

export function localize(text: LocalizedText | undefined, language: Language): string {
  if (!text) return ''
  return text[language] || text[DEFAULT_LANGUAGE] || text.ru || ''
}

export function useLanguage() {
  const { i18n: instance } = useTranslation()
  const language = (LANGUAGES.includes(instance.language as Language)
    ? instance.language
    : DEFAULT_LANGUAGE) as Language
  return {
    language,
    setLanguage: (next: Language) => instance.changeLanguage(next),
    l: (text: LocalizedText | undefined) => localize(text, language),
  }
}

export default i18n
