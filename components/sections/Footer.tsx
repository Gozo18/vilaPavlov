import Link from "next/link"
import Logo from "../Logo"
import { contact, provider } from "../../data/content"
import styles from "../../styles/Home.module.scss"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Logo variant="stacked" tone="light" size="md" className={styles.footerLogo} />
      <span>© {new Date().getFullYear()} Vila Pavlov · Pavlov pod Pálavou</span>
      <div className={styles.legal}>
        <p>
          Provozovatel: {provider.name}, IČO: {provider.ico}
          <br />
          Sídlo: {provider.seat}
          <br />
          {provider.register} · <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <p>
          Subjektem mimosoudního řešení spotřebitelských sporů je Česká obchodní
          inspekce,{" "}
          <a href="https://adr.coi.gov.cz" target="_blank" rel="noopener noreferrer">
            adr.coi.gov.cz
          </a>
          .
        </p>
        <Link href="/podminky-ubytovani">Podmínky ubytování</Link>
        {" · "}
        <Link href="/ochrana-osobnich-udaju">Ochrana osobních údajů a cookies</Link>
      </div>
    </footer>
  )
}
