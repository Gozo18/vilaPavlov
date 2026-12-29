import { useRouter } from "next/compat/router"
import cs, { type Dictionary } from "../locales/cs"
import en from "../locales/en"
import de from "../locales/de"
import pl from "../locales/pl"

export const SITE_URL = "https://www.vilapavlov.cz"
export const locales = ["cs", "en", "de", "pl"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "cs"

export const dictionaries: Record<Locale, Dictionary> = { cs, en, de, pl }

export const toLocale = (value: unknown): Locale =>
  locales.includes(value as Locale) ? (value as Locale) : defaultLocale

/** Absolutní URL stránky v daném jazyce; čeština je bez prefixu. */
export const localeUrl = (locale: Locale, path: string) => {
  const prefix = locale === defaultLocale ? "" : `/${locale}`
  return `${SITE_URL}${prefix}${path === "/" ? "" : path}`
}

export function useI18n() {
  // compat router vrací mimo Next (testy) null místo výjimky
  const locale = toLocale(useRouter()?.locale)
  return { locale, t: dictionaries[locale] }
}
