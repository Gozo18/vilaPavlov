import { useEffect, useState } from "react"
import Link from "next/link"
import { FaPhone, FaEnvelope } from "react-icons/fa"
import { contact } from "../data/content"
import { useI18n } from "../lib/i18n"
import styles from "../styles/CtaButtons.module.scss"

const track = (event: string) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({ event })
  }
}

export default function CtaButtons() {
  const { t } = useI18n()
  const [atForm, setAtForm] = useState(false)
  const phone = contact.phones[0]

  // Na mobilu lištu schováme, když je vidět kontakt s formulářem
  useEffect(() => {
    const target = document.getElementById("kontakt")
    if (!target || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => setAtForm(entry.isIntersecting),
      { rootMargin: "0px 0px -25% 0px" }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`${styles.cta} ${atForm ? styles.atForm : ""}`}>
      <a
        href={phone.href}
        className={`${styles.btn} ${styles.phone}`}
        aria-label={`${t.cta.callLabel} ${phone.label}`}
        onClick={() => track("cta_phone_click")}
      >
        <FaPhone />
        <span className={styles.number}>{phone.label}</span>
        <span className={styles.short}>{t.cta.call}</span>
      </a>
      <Link
        href="/#kontakt"
        className={`${styles.btn} ${styles.inquiry}`}
        onClick={() => track("cta_inquiry_click")}
      >
        <FaEnvelope />
        <span>{t.cta.inquire}</span>
      </Link>
    </div>
  )
}
