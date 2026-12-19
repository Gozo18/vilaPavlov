import { useEffect, useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"
import Logo from "./Logo"
import styles from "../styles/Nav.module.scss"

const links = [
  { href: "#apartmany", label: "Apartmány" },
  { href: "#galerie", label: "Galerie" },
  { href: "#okoli", label: "Okolí" },
  { href: "#akce", label: "Akce" },
  { href: "#iris", label: "Víno Iris" },
  { href: "#kontakt", label: "Kontakt" },
]

export default function Nav() {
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
          aria-label="Hlavní navigace"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          </nav>

        <a href="#kontakt" className={styles.cta} onClick={() => setOpen(false)}>
          Poptat
        </a>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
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
