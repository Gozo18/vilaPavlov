import { useI18n } from "../../lib/i18n"
import Image from "next/image"
import styles from "../../styles/Home.module.scss"

export default function View() {
  const { t } = useI18n()
  return (
    <section className={styles.view}>
      <div className={`${styles.wrap} ${styles.viewGrid}`}>
        <div className={styles.viewText}>
          <p className={styles.eyebrow}>{t.view.eyebrow}</p>
          <blockquote>
            {t.view.quoteStart} <em>{t.view.quoteEm}</em>
          </blockquote>
          <p className={styles.viewLead}>
            {t.view.lead}
          </p>
          <a href="#kontakt" className={styles.btnPrimary}>
            {t.rooms.ask}
          </a>
        </div>
        <div className={styles.viewPhoto}>
          <Image
            fill
            style={{ objectFit: "cover", objectPosition: "50% 68%" }}
            src="/pavlov-jezero.jpg"
            alt={t.view.imageAlt}
            quality={85}
            sizes="(max-width: 920px) 100vw, 60vw"
          />
        </div>
      </div>
    </section>
  )
}
