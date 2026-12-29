import { useI18n } from "../lib/i18n"
import { useEffect, useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"
import Logo from "./Logo"
import LanguageSwitcher from "./LanguageSwitcher"
import styles from "../styles/Nav.module.scss"

const links = [
  { href: "#apartmany", label: "rooms" },
  { href: "#galerie", label: "gallery" },
  { href: "#okoli", label: "area" },
  { href: "#akce", label: "events" },
  { href: "#iris", label: "winery" },
  { href: "#kontakt", label: "contact" },
] as const

export default function Nav() {
  const { t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className={`${styles.nav} ${scrolled || open ? styles.solid : ""}`}
    >
      <div className={styles.bar}>
        <a href="#top" className={styles.logo} onClick={() => setOpen(false)}>
          <Logo size="md" tagline />
        </a>

        <nav
          id="hlavni-menu"
          className={`${styles.links} ${open ? styles.open : ""}`}
          aria-label={t.nav.label}
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {t.nav[l.label]}
            </a>
          ))}
        </nav>

        <LanguageSwitcher />

        <a href="#kontakt" className={styles.cta} onClick={() => setOpen(false)}>
          {t.nav.inquire}
        </a>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? t.nav.close : t.nav.open}
          aria-expanded={open}
          aria-controls="hlavni-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  )
}
