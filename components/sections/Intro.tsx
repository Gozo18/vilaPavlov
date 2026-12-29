import { useI18n } from "../../lib/i18n"
import Image from "next/image"
import styles from "../../styles/Home.module.scss"

export default function Intro() {
  const { t } = useI18n()
  return (
    <section className={styles.intro}>
      <div className={styles.wrap}>
        <h2>{t.intro.title}</h2>
        <p>
          {t.intro.text}
        </p>
      </div>
      <div className={styles.bottle}>
        <Image
          fill
          style={{ objectFit: "contain" }}
          src="/bottlePal.png"
          sizes="(max-width: 1100px) 92vw, 1000px"
          alt={t.intro.bottleAlt}
        />
      </div>
    </section>
  )
}
