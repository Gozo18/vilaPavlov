import Image from "next/image"
import { FaArrowRight } from "react-icons/fa"
import styles from "../../styles/Home.module.scss"

export default function Hero() {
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
            alt="Pohled na obec Pavlov pod Pálavou, zříceninu hradu a Mušovská jezera"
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
                <strong>Apartmány s výhledem</strong>
                <span>
                  Ceník a nabídka <FaArrowRight aria-hidden="true" />
                </span>
              </span>
            </a>
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={styles.heroEyebrow}>Vila Pavlov · Penzion pod Pálavou</p>
            <h1>
              <span className="sr-only">Vila Pavlov: </span>
              Ubytování uprostřed vinic, s výhledem na <em>hrad</em>
            </h1>
            <p className={styles.heroLead}>
              Novostavba v malebném Pavlově, na úbočí Pálavských vrchů a nad
              Mušovskými jezery. Apartmány pro 1–4 osoby a široké spektrum
              vyžití hned za dveřmi.
            </p>
            <div className={styles.heroActions}>
              <a href="#kontakt" className={styles.btnPrimary}>
                Poptat ubytování
              </a>
              <a href="#apartmany" className={styles.btnOutline}>
                Apartmány a ceník
              </a>
            </div>
          </div>

        </div>
      </section>
      <ul className={styles.facts}>
        <li>Ve vinařské obci Pavlov</li>
        <li>Pod Pálavou</li>
        <li>Nad Mušovskými jezery</li>
        <li>Na cyklistické stezce</li>
      </ul>
    </>
  )
}
