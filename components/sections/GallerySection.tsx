import Gallery from "../Gallery"
import styles from "../../styles/Home.module.scss"

export default function GallerySection() {
  return (
    <section className={styles.gallery} id="galerie">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Fotogalerie</p>
        <h2>Podívejte se k nám</h2>
        <Gallery />
      </div>
    </section>
  )
}
