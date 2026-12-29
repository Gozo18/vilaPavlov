import Head from "next/head"
import Link from "next/link"
import Logo from "../components/Logo"
import { useI18n } from "../lib/i18n"
import styles from "../styles/Home.module.scss"

export default function NotFound() {
  const { t } = useI18n()
  return (
    <>
      <Head>
        <title>{`${t.notFound.title} | vilaPavlov`}</title>
        <meta name="robots" content="noindex" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
      </Head>
      <main className={styles.page}>
        <Logo variant="stacked" />
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <Link href="/">{t.notFound.home}</Link>
      </main>
    </>
  )
}

// díky tomu se stránka předgeneruje pro každý jazyk
export function getStaticProps() {
  return { props: {} }
}
