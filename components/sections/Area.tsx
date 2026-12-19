import Image from "next/image"
import { FaArrowRight } from "react-icons/fa"
import { places } from "../../data/content"
import styles from "../../styles/Home.module.scss"

export default function Area() {
  return (
    <section className={styles.area} id="okoli">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Okolí</p>
        <h2>Vinice, hrady, jezero a pohoda</h2>
        <p className={styles.areaLead}>
          Pavlov je obec v okrese Břeclav na úpatí Pavlovských vrchů, při
          pravém břehu vodní nádrže Nové Mlýny, asi 8 km severně od Mikulova.
          Hlavním zdrojem bohatství obce vždy bylo vinařství.
        </p>
        <div className={styles.places}>
          {places.map((pl) => (
            <article className={styles.place} key={pl.name}>
              <Image fill style={{ objectFit: "cover" }} src={pl.img} alt={pl.alt} sizes="(max-width: 920px) 50vw, 25vw" />
              <div className={styles.placeInfo}>
                <h3>{pl.name}</h3>
                <p>{pl.desc}</p>
              </div>
            </article>
          ))}
          <a href="#kontakt" className={`${styles.place} ${styles.placeTip}`}>
            <h3>Tipy od nás</h3>
            <p>
              Doporučíme Vám nejlepší cyklovýlety, restaurace i vinařství.
              Stačí se zeptat.
            </p>
            <span>
              Zeptat se <FaArrowRight />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
