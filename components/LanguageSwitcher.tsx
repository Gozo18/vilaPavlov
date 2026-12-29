import Link from "next/link"
import { useRouter } from "next/router"
import { locales, useI18n } from "../lib/i18n"
import styles from "../styles/LanguageSwitcher.module.scss"

export default function LanguageSwitcher() {
  const { locale, t } = useI18n()
  const { asPath } = useRouter()

  return (
    <nav className={styles.switcher} aria-label={t.common.language}>
      {locales.map((l) => (
        <Link
          key={l}
          href={asPath}
          locale={l}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </nav>
  )
}
