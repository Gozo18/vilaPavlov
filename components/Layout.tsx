import type { ReactNode } from "react"
import Head from "next/head"
import Nav from "./Nav"
import CtaButtons from "./CtaButtons"
import SeoLinks from "./SeoLinks"
import { SITE_URL, localeUrl, useI18n } from "../lib/i18n"

const ogLocales = { cs: "cs_CZ", en: "en_GB", de: "de_DE", pl: "pl_PL" }

export default function Layout({ children }: { children: ReactNode }) {
  const { locale, t } = useI18n()
  const { title, description, keywords, ogImageAlt } = t.meta
  const url = localeUrl(locale, "/")
  const image = `${SITE_URL}/image1.jpg`

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="vilaPavlov" />
        <meta property="og:locale" content={ogLocales[locale]} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={ogImageAlt} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
      </Head>
      <SeoLinks path="/" />
      <a href="#main" className="skip-link">
        {t.common.skip}
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <CtaButtons />
    </>
  )
}
