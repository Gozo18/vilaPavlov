import Image from "next/image"
import styles from "../../styles/Home.module.scss"

export default function Intro() {
  return (
    <section className={styles.intro}>
      <div className={styles.wrap}>
        <h2>Pálava, jezera a víno na jednom místě</h2>
        <p>
          Máme pro Vás připraveny apartmány a k nim velké spektrum vyžití. Od
          vinařské turistiky, cyklistiky a vodních sportů až po přírodní krásy
          okolních kopců.
        </p>
      </div>
      <div className={styles.bottle}>
        <Image
          fill
          style={{ objectFit: "contain" }}
          src="/bottlePal.png"
          alt="Pálava a obec Pavlov nad Mušovskými jezery v obrysu vinné láhve"
        />
      </div>
    </section>
  )
}
