import { useI18n } from "../../lib/i18n"
import Gallery from "../Gallery"
import styles from "../../styles/Home.module.scss"

export default function GallerySection() {
  const { t } = useI18n()
  return (
    <section className={styles.gallery} id="galerie">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>{t.gallery.eyebrow}</p>
        <h2>{t.gallery.title}</h2>
        <Gallery />
      </div>
    </section>
  )
}
