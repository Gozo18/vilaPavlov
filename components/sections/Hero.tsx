import { useI18n } from "../../lib/i18n"
import Image from "next/image"
import { FaArrowRight } from "react-icons/fa"
import styles from "../../styles/Home.module.scss"

export default function Hero() {
  const { t } = useI18n()
  return (
    <>
      <section className={styles.hero} id="top">
        <div className={styles.heroPhoto}>
          <Image
            className={styles.heroBg}
            fill
            priority
            fetchPriority="high"
            quality={90}
            sizes="100vw"
            src="/pavlov-jezero.jpg"
            alt={t.hero.imageAlt}
          />
          <a href="#apartmany" className={styles.heroCard}>
              <span className={styles.heroCardPhoto}>
                <Image
                  fill
                  style={{ objectFit: "cover", objectPosition: "35% 50%" }}
                  src="/image14.jpg"
                  alt=""
                  sizes="220px"
                />
              </span>
              <span className={styles.heroCardText}>
                <strong>{t.hero.cardTitle}</strong>
                <span>
                  {t.hero.cardLink} <FaArrowRight aria-hidden="true" />
                </span>
              </span>
            </a>
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={styles.heroEyebrow}>{t.hero.eyebrow}</p>
            <h1>
              <span className="sr-only">Vila Pavlov: </span>
              {t.hero.titleStart} <em>{t.hero.titleEm}</em>
            </h1>
            <p className={styles.heroLead}>
              {t.hero.lead}
            </p>
            <div className={styles.heroActions}>
              <a href="#kontakt" className={styles.btnPrimary}>
                {t.hero.inquire}
              </a>
              <a href="#apartmany" className={styles.btnOutline}>
                {t.hero.prices}
              </a>
            </div>
          </div>

        </div>
      </section>
      <ul className={styles.facts}>
        {t.hero.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </>
  )
}
