import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaMap, FaDirections } from "react-icons/fa"
import ContactForm from "../ContactForm"
import { contact, mapLinks } from "../../data/content"
import { useI18n } from "../../lib/i18n"
import styles from "../../styles/Home.module.scss"

export default function Contact() {
  const { t } = useI18n()
  const links = [
    { href: mapLinks.map, label: t.contact.openMap, icon: <FaMap /> },
    { href: mapLinks.navigate, label: t.contact.navigate, icon: <FaDirections /> },
  ]

  return (
    <section className={styles.contact} id="kontakt">
      <div className={`${styles.wrap} ${styles.contactGrid}`}>
        <div>
          <p className={styles.eyebrow}>{t.contact.eyebrow}</p>
          <h2>{t.contact.title}</h2>
          <address className={styles.address}>
            {contact.phones.map((ph) => (
              <a key={ph.href} href={ph.href}>
                <FaPhone /> {ph.label}
              </a>
            ))}
            <a href={`mailto:${contact.email}`}>
              <FaEnvelope /> {contact.email}
            </a>
            <span>
              <FaMapMarkerAlt /> {contact.address}
            </span>
          </address>
          <div className={styles.mapLinks}>
            {links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">{l.icon}</span>
                {l.label}
                <span className="sr-only"> {t.common.newWindow}</span>
              </a>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
