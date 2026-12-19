import { useState } from "react"
import Image from "next/image"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"
import { FaExpand } from "react-icons/fa"
import styles from "../styles/Gallery.module.scss"

const photos = [
  { src: "/image0.jpg", caption: "Pavlov a Mušovská jezera", big: true, alt: "Pohled na obec Pavlov, Mušovská jezera a vinice pod Pálavou" },
  { src: "/image1.jpg", caption: "Penzion vilaPavlov", alt: "Penzion vilaPavlov v Pavlově – pohled zvenku" },
  { src: "/image2.jpg", caption: "Dvoulůžkový apartmán", alt: "Dvoulůžkový apartmán s francouzským oknem a výhledem na střechy Pavlova" },
  { src: "/image3.jpg", caption: "Podkrovní apartmán", alt: "Podkrovní apartmán s manželskou postelí a kuchyňským koutem" },
  { src: "/image4.jpg", caption: "Koupelna", alt: "Koupelna se sprchovým koutem a umyvadlem" },
  { src: "/image5.jpg", caption: "Manželská postel", alt: "Manželská postel v apartmánu s dřevěným čelem" },
  { src: "/image6.jpg", caption: "Apartmán se dvěma lůžky", big: true, alt: "Apartmán se dvěma jednolůžky a jídelním stolem" },
  { src: "/image7.jpg", caption: "Sprchový kout", alt: "Sprchový kout s obklady v koupelně apartmánu" },
  { src: "/image8.jpg", caption: "Kuchyňský kout", alt: "Kuchyňský kout s dřezem, rychlovarnou konvicí a nádobím" },
  { src: "/image9.jpg", caption: "Připraveno pro hosty", alt: "Manželská postel s ručníky v apartmánu" },
  { src: "/image10.jpg", caption: "Kuchyňka a jídelní stůl", alt: "Apartmán s kuchyňským koutem, jídelním stolem a dvěma lůžky" },
  { src: "/image11.jpg", caption: "Podkroví s kuchyňkou", big: true, alt: "Podkrovní apartmán s manželskou postelí, kuchyňkou a jídelním stolem" },
  { src: "/image12.jpg", caption: "Panoramatické okno", alt: "Podkrovní apartmán s panoramatickým oknem a výhledem na Pavlov" },
  { src: "/image13.jpg", caption: "Výhled na hrad", alt: "Jídelní stůl u okna s výhledem na Děvičky a zříceninu hradu nad Pavlovem" },
  { src: "/image14.jpg", caption: "Pálava za oknem", alt: "Prosklená stěna apartmánu s výhledem na Pálavu a zříceninu hradu" },
]

const slides = photos.map((p) => ({
  src: p.src,
  alt: p.alt,
  title: p.caption,
  width: 1080,
  height: 1080,
}))

export default function Gallery() {
  const [index, setIndex] = useState(-1)

  return (
    <>
      <div className={styles.grid}>
        {photos.map((p, i) => (
          <button
            type="button"
            key={p.src}
            className={`${styles.tile} ${p.big ? styles.big : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Zvětšit fotku: ${p.caption}`}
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
          close={() => setIndex(-1)}
        />
      )}
    </>
  )
}
