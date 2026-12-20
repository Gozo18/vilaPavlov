import type { ReactNode } from "react"
import Head from "next/head"
import { useRouter } from "next/router"
import Nav from "./Nav"
import CtaButtons from "./CtaButtons"

const SITE_URL = "https://www.vilapavlov.cz"

type LayoutProps = {
  title?: string
  keywords?: string
  description?: string
  ogImage?: string
  ogImageAlt?: string
  children: ReactNode
}

export default function Layout({
  title = "Ubytování Pavlov – penzion pod Pálavou | vilaPavlov",
  keywords = "ubytování Pavlov, ubytování pod Pálavou, penzion Pavlov, ubytovani Pavlov",
  description = "Vila Pavlov Vám nabízí ubytování v penzionu v malebné vesnici Pavlov s výraznou vinařskou tradicí.",
  ogImage = "/image0.jpg",
  ogImageAlt = "Pohled na obec Pavlov, Mušovská jezera a vinice pod Pálavou",
  children,
}: LayoutProps) {
  const { asPath } = useRouter()
  // canonical podle aktuální cesty, bez query a hash
  const path = asPath.split("#")[0].split("?")[0]
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`
  const image = `${SITE_URL}${ogImage}`

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" lang="cs" content={keywords}></meta>
        <meta httpEquiv="content-language" content="cs"></meta>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="canonical" href={canonical} key="canonical" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="vilaPavlov" />
        <meta property="og:locale" content="cs_CZ" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={ogImageAlt} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
      </Head>
      <a href="#main" className="skip-link">
        Přeskočit na obsah
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <CtaButtons />
    </>
  )
}
