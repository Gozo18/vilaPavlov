import type { ReactNode } from "react"
import Head from "next/head"
import Link from "next/link"
import Footer from "./sections/Footer"
import LanguageSwitcher from "./LanguageSwitcher"
import SeoLinks from "./SeoLinks"
import { useI18n, type Locale } from "../lib/i18n"
import cs from "../locales/legal/cs"
import en from "../locales/legal/en"
import de from "../locales/legal/de"
import pl from "../locales/legal/pl"
import type { LegalTexts } from "../locales/legal/types"
import styles from "../styles/Home.module.scss"

const texts: Record<Locale, LegalTexts> = { cs, en, de, pl }

type Props = {
  page: keyof LegalTexts
  path: string
  children?: ReactNode
}

export default function LegalLayout({ page, path, children }: Props) {
  const { locale, t } = useI18n()
  const { title, description, body } = texts[locale][page]

  return (
    <>
      <Head>
        <title>{`${title} | vilaPavlov`}</title>
        <meta name="description" content={description} />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
      </Head>
      <SeoLinks path={path} />
      <main className={styles.page}>
        <div className={styles.languages}>
          <Link href="/">{t.common.back}</Link>
          <LanguageSwitcher />
        </div>
        {body}
        {children}
      </main>
      <Footer />
    </>
  )
}
