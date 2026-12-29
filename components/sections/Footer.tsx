import Link from "next/link"
import Logo from "../Logo"
import { contact, provider } from "../../data/content"
import { useI18n } from "../../lib/i18n"
import styles from "../../styles/Home.module.scss"

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className={styles.footer}>
      <Logo variant="stacked" tone="light" size="md" className={styles.footerLogo} />
      <span>© {new Date().getFullYear()} Vila Pavlov · Pavlov, Pálava</span>
      <div className={styles.legal}>
        <p>
          {t.footer.operator}: {provider.name}, {t.footer.ico}: {provider.ico}
          <br />
          {t.footer.seat}: {provider.seat}
          <br />
          {t.footer.register} · <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <p>
          {t.footer.adr}{" "}
          <a href="https://adr.coi.gov.cz" target="_blank" rel="noopener noreferrer">
            adr.coi.gov.cz
          </a>
          .
        </p>
        <Link href="/podminky-ubytovani">{t.footer.terms}</Link>
        {" · "}
        <Link href="/ochrana-osobnich-udaju">{t.footer.privacy}</Link>
      </div>
    </footer>
  )
}
