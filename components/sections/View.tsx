import Image from "next/image"
import styles from "../../styles/Home.module.scss"

export default function View() {
  return (
    <section className={styles.view}>
      <Image
        fill
        style={{ objectFit: "cover", objectPosition: "50% 68%" }}
        src="/pavlov-jezero.jpg"
        alt="Letecký pohled na Pavlov pod Pálavou, zříceninu hradu a Novomlýnské nádrže"
        quality={90}
        sizes="100vw"
      />
      <div className={styles.viewShade} />
      <blockquote>
        Staráme se, aby se Vám v Pavlově líbilo.
        <cite>Největším oceněním pro nás je, když se k nám vracíte.</cite>
      </blockquote>
    </section>
  )
}
