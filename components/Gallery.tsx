import { useI18n } from "../lib/i18n"
import { useState } from "react"
import Image from "next/image"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import Captions from "yet-another-react-lightbox/plugins/captions"
import "yet-another-react-lightbox/plugins/captions.css"
import { FaExpand } from "react-icons/fa"
import styles from "../styles/Gallery.module.scss"

// Popisky a alt texty jsou v locales/ ve stejném pořadí.
const BIG = [0, 6, 11]
const PHOTO_COUNT = 15

export default function Gallery() {
  const { t } = useI18n()
  const [index, setIndex] = useState(-1)
  const photos = Array.from({ length: PHOTO_COUNT }, (_, i) => {
    const [caption, alt] = t.gallery.photos[i]
    return { src: `/image${i}.jpg`, caption, alt, big: BIG.includes(i) }
  })
  const slides = photos.map((p) => ({
    src: p.src,
    alt: p.alt,
    title: p.caption,
    width: 1080,
    height: 1080,
  }))

  return (
    <>
      <div className={styles.grid}>
        {photos.map((p, i) => (
          <button
            type="button"
            key={p.src}
            className={`${styles.tile} ${p.big ? styles.big : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`${t.gallery.zoom}: ${p.caption}`}
          >
            <Image fill style={{ objectFit: "cover" }}
              src={p.src}
              alt={p.alt}
              sizes={p.big ? "(max-width: 920px) 100vw, 50vw" : "(max-width: 920px) 50vw, 25vw"}
            />
            <span className={styles.shade} />
            <span className={styles.icon}>
              <FaExpand />
            </span>
            <span className={styles.caption}>{p.caption}</span>
          </button>
        ))}
      </div>

      {index >= 0 && (
        <Lightbox
          index={index}
          slides={slides}
          open
          plugins={[Captions]}
          close={() => setIndex(-1)}
        />
      )}
    </>
  )
}
