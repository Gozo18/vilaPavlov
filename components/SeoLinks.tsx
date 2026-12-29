import Head from "next/head"
import { defaultLocale, localeUrl, locales, useI18n } from "../lib/i18n"

/** canonical a hreflang pro stránku na dané cestě */
export default function SeoLinks({ path }: { path: string }) {
  const { locale } = useI18n()
  return (
    <Head>
      <link rel="canonical" href={localeUrl(locale, path)} key="canonical" />
      {locales.map((l) => (
        <link key={`alt-${l}`} rel="alternate" hrefLang={l} href={localeUrl(l, path)} />
      ))}
      <link key="alt-default" rel="alternate" hrefLang="x-default" href={localeUrl(defaultLocale, path)} />
    </Head>
  )
}
