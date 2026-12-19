import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa"
import ContactForm from "../ContactForm"
import { contact } from "../../data/content"
import styles from "../../styles/Home.module.scss"

export default function Contact() {
  return (
    <section className={styles.contact} id="kontakt">
      <div className={`${styles.wrap} ${styles.contactGrid}`}>
        <div>
          <p className={styles.eyebrow}>Kontakt</p>
          <h2>Neváhejte nám napsat nebo zavolat</h2>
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
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
