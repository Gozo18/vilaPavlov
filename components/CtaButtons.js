import Link from "next/link"
import { FaPhone, FaEnvelope } from "react-icons/fa"
import styles from "../styles/CtaButtons.module.scss"

const track = (event) => {
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.push({ event })
  }
}

export default function CtaButtons() {
  return (
    <div className={styles.cta}>
      <a
        href="tel:+420602172230"
        className={`${styles.btn} ${styles.phone}`}
        aria-label="Zavolat na číslo +420 602 172 230"
        onClick={() => track("cta_phone_click")}
      >
        <FaPhone />
        <span>602 172 230</span>
      </a>
      <Link href="/ubytovani#contact">
        <a
          className={`${styles.btn} ${styles.inquiry}`}
          onClick={() => track("cta_inquiry_click")}
        >
          <FaEnvelope />
          <span>Poptat</span>
        </a>
      </Link>
    </div>
  )
}
