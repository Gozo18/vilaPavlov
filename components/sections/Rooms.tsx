import Image from "next/image"
import { FaChild } from "react-icons/fa"
import { rooms, amenities } from "../../data/content"
import styles from "../../styles/Home.module.scss"

export default function Rooms() {
  return (
    <section className={styles.rooms} id="apartmany">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Apartmány a ceník</p>
        <h2>Apartmány pro dva, pro čtyři i sólo</h2>
      </div>
      <div className={styles.shelf}>
        {rooms.map((r) => (
          <article className={styles.card} key={r.name}>
            <Image fill style={{ objectFit: "cover" }} src={r.img} alt={r.alt} />
            <div className={styles.cardInfo}>
              <h3>{r.name}</h3>
              <p>{r.desc}</p>
              <div className={styles.cardPrice}>
                od {r.price} <span>Kč / apartmán a noc</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.wrap}>
        <p className={styles.priceNote}>
          Ceny jsou za celý apartmán a noc a už zahrnují místní poplatek z pobytu.
        </p>
        <div className={styles.kids}>
          <span className={styles.kidsIcon}>
            <FaChild />
          </span>
          <p>
            Děti bez nároku na vlastní postel <strong>zdarma</strong>
          </p>
        </div>

        <h3 className={styles.amenitiesTitle}>Vybavení apartmánů</h3>
        <ul className={styles.amenities}>
          {amenities.map((a) => (
            <li key={a.label}>
              <span>{a.icon}</span>
              {a.label}
            </li>
          ))}
        </ul>
        <a href="#kontakt" className={styles.btnPrimary}>
          Zeptat se na volný termín
        </a>
      </div>
    </section>
  )
}
