import Image from "next/image"
import { FaChild, FaSignInAlt, FaSignOutAlt, FaMoon, FaSmokingBan, FaPaw } from "react-icons/fa"
import { rooms, amenities, stay } from "../../data/content"
import { useI18n } from "../../lib/i18n"
import styles from "../../styles/Home.module.scss"

export default function Rooms() {
  const { locale, t } = useI18n()
  const rules = [
    { icon: <FaSignInAlt />, text: `${t.stay.checkIn} ${stay.checkInFrom}–${stay.checkInTo}` },
    { icon: <FaSignOutAlt />, text: `${t.stay.checkOut} ${stay.checkOut}` },
    { icon: <FaMoon />, text: `${t.stay.quiet} ${stay.quietFrom}–${stay.quietTo}` },
    { icon: <FaSmokingBan />, text: t.stay.noSmoking },
    { icon: <FaPaw />, text: t.stay.noPets },
  ]

  return (
    <section className={styles.rooms} id="apartmany">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>{t.rooms.eyebrow}</p>
        <h2>{t.rooms.title}</h2>
      </div>
      <div className={styles.shelf}>
        {rooms.map((r) => {
          const text = t.rooms.items[r.id]
          return (
            <article className={styles.card} key={r.id}>
              <Image
                fill
                style={{ objectFit: "cover" }}
                src={r.img}
                alt={text.alt}
                // karta je na výšku a fotka na šířku (16:9), ořez proto potřebuje
                // obrázek asi 2,2× širší než karta
                sizes="(max-width: 414px) 156vw, (max-width: 920px) 645px, (max-width: 1160px) 74vw, 800px"
                quality={85}
              />
              <div className={styles.cardInfo}>
                <h3>{text.name}</h3>
                <p>{text.desc}</p>
                <div className={styles.cardPrice}>
                  {t.rooms.from} {r.price.toLocaleString(locale)} <span>{t.rooms.unit}</span>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <div className={styles.wrap}>
        <p className={styles.priceNote}>{t.rooms.priceNote}</p>
        <div className={styles.kids}>
          <span className={styles.kidsIcon}>
            <FaChild />
          </span>
          <p>
            {t.rooms.kids} <strong>{t.rooms.free}</strong>
          </p>
        </div>
        <ul className={styles.rules}>
          {rules.map((rule) => (
            <li key={rule.text}>
              <span aria-hidden="true">{rule.icon}</span>
              {rule.text}
            </li>
          ))}
        </ul>

        <h3 className={styles.amenitiesTitle}>{t.rooms.amenitiesTitle}</h3>
        <ul className={styles.amenities}>
          {amenities.map((a) => (
            <li key={a.id}>
              <span>{a.icon}</span>
              {t.rooms.amenities[a.id]}
            </li>
          ))}
        </ul>
        <a href="#kontakt" className={styles.btnPrimary}>
          {t.rooms.ask}
        </a>
      </div>
    </section>
  )
}
