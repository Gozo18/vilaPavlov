import { useI18n } from "../../lib/i18n"
import Image from "next/image"
import { FaArrowRight } from "react-icons/fa"
import { places } from "../../data/content"
import styles from "../../styles/Home.module.scss"

export default function Area() {
  const { t } = useI18n()
  return (
    <section className={styles.area} id="okoli">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>{t.area.eyebrow}</p>
        <h2>{t.area.title}</h2>
        <p className={styles.areaLead}>
          {t.area.lead}
        </p>
        <div className={styles.places}>
          {places.map((place) => {
            const pl = { ...place, ...t.area.places[place.id] }
            return (
            <article className={styles.place} key={pl.id}>
              <Image fill style={{ objectFit: "cover" }} src={pl.img} alt={pl.alt} sizes="(max-width: 920px) 111vw, (max-width: 1160px) 55vw, 600px" />
              <div className={styles.placeInfo}>
                <h3>{pl.name}</h3>
                <p>{pl.desc}</p>
              </div>
            </article>
            )
          })}
          <a href="#kontakt" className={`${styles.place} ${styles.placeTip}`}>
            <h3>{t.area.tipTitle}</h3>
            <p>
              {t.area.tipText}
            </p>
            <span>
              {t.area.tipLink} <FaArrowRight />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
