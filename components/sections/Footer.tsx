import Logo from "../Logo"
import styles from "../../styles/Home.module.scss"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Logo variant="stacked" tone="light" size="md" className={styles.footerLogo} />
      <span>© {new Date().getFullYear()} Vila Pavlov · Pavlov pod Pálavou</span>
    </footer>
  )
}
