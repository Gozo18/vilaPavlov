import Image from "next/image"
import styles from "../../styles/Home.module.scss"

export default function View() {
  return (
    <section className={styles.view}>
      <div className={`${styles.wrap} ${styles.viewGrid}`}>
        <div className={styles.viewText}>
          <p className={styles.eyebrow}>Pavlov pod Pálavou</p>
          <blockquote>
            Staráme se, aby se Vám v Pavlově <em>líbilo.</em>
          </blockquote>
          <p className={styles.viewLead}>
            Největším oceněním pro nás je, když se k nám vracíte.
          </p>
          <a href="#kontakt" className={styles.btnPrimary}>
            Zeptat se na volný termín
          </a>
        </div>
        <div className={styles.viewPhoto}>
          <Image
            fill
            style={{ objectFit: "cover", objectPosition: "50% 68%" }}
            src="/pavlov-jezero.jpg"
            alt="Letecký pohled na Pavlov pod Pálavou, zříceninu hradu a Novomlýnské nádrže"
            quality={85}
            sizes="(max-width: 920px) 100vw, 60vw"
          />
        </div>
      </div>
    </section>
  )
}
