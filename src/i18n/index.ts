import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import en from './en/translation.json'
import sr from './sr/translation.json'

export const languages = ['sr', 'en'] as const
export type Language = (typeof languages)[number]

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { sr: { translation: sr }, en: { translation: en } },
    fallbackLng: 'sr',
    supportedLngs: languages,
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    detection: {
      // Serbian by default; only a language the visitor picked (saved in localStorage) overrides it.
      order: ['localStorage'],
      lookupLocalStorage: 'lang',
      caches: [],
    },
  })

const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng.startsWith('en') ? 'en' : 'sr'
}
// There is no document while the pages are being prerendered.
if (typeof document !== 'undefined') {
  syncHtmlLang(i18n.resolvedLanguage ?? 'sr')
  i18n.on('languageChanged', syncHtmlLang)
}

/** Remembers the language only when the visitor picks one, as the privacy text says. */
export function chooseLanguage(language: Language) {
  try {
    localStorage.setItem('lang', language)
  } catch {
    // Storage is blocked: the choice lasts until the page closes.
  }
  void i18n.changeLanguage(language)
}

export default i18n
