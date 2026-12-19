import { useState } from "react"
import PhotoAlbum from "react-photo-album"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

const photos = [
  { src: "/image0.jpg", alt: "Pohled na obec Pavlov, Mušovská jezera a vinice pod Pálavou", width: 1080, height: 1080 },
  { src: "/image1.jpg", alt: "Penzion vilaPavlov v Pavlově – pohled zvenku", width: 1080, height: 1080 },
  { src: "/image2.jpg", alt: "Dvoulůžkový apartmán s francouzským oknem a výhledem na střechy Pavlova", width: 1080, height: 1080 },
  { src: "/image3.jpg", alt: "Podkrovní apartmán s manželskou postelí a kuchyňským koutem", width: 1080, height: 1080 },
  { src: "/image4.jpg", alt: "Koupelna se sprchovým koutem a umyvadlem", width: 1080, height: 1080 },
  { src: "/image5.jpg", alt: "Manželská postel v apartmánu s dřevěným čelem", width: 1080, height: 1080 },
  { src: "/image6.jpg", alt: "Apartmán se dvěma jednolůžky a jídelním stolem", width: 1080, height: 1080 },
  { src: "/image7.jpg", alt: "Sprchový kout s obklady v koupelně apartmánu", width: 1080, height: 1080 },
  { src: "/image8.jpg", alt: "Kuchyňský kout s dřezem, rychlovarnou konvicí a nádobím", width: 1080, height: 1080 },
  { src: "/image9.jpg", alt: "Manželská postel s ručníky v apartmánu", width: 1080, height: 1080 },
  { src: "/image10.jpg", alt: "Apartmán s kuchyňským koutem, jídelním stolem a dvěma lůžky", width: 1080, height: 1080 },
  { src: "/image11.jpg", alt: "Podkrovní apartmán s manželskou postelí, kuchyňkou a jídelním stolem", width: 1080, height: 1080 },
  { src: "/image12.jpg", alt: "Podkrovní apartmán s panoramatickým oknem a výhledem na Pavlov", width: 1080, height: 1080 },
  { src: "/image13.jpg", alt: "Jídelní stůl u okna s výhledem na Děvičky a zříceninu hradu nad Pavlovem", width: 1080, height: 1080 },
  { src: "/image14.jpg", alt: "Prosklená stěna apartmánu s výhledem na Pálavu a zříceninu hradu", width: 1080, height: 1080 },
]

export default function App() {
  const [index, setIndex] = useState(-1)

  return (
    <>
      <PhotoAlbum
        layout="rows"
        photos={photos}
        onClick={({ index: current }) => setIndex(current)}
      />

      <Lightbox
        index={index}
        slides={photos}
        open={index >= 0}
        close={() => setIndex(-1)}
      />
    </>
  )
}
