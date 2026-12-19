import Layout from "../components/Layout"
import Winery from "../components/Winery"
import Hero from "../components/sections/Hero"
import Intro from "../components/sections/Intro"
import Rooms from "../components/sections/Rooms"
import View from "../components/sections/View"
import GallerySection from "../components/sections/GallerySection"
import Area from "../components/sections/Area"
import Events from "../components/sections/Events"
import Contact from "../components/sections/Contact"
import Footer from "../components/sections/Footer"

export default function Home() {
  return (
    <Layout
      title="Ubytování v Pavlově – apartmány od 1 500 Kč | vilaPavlov"
      description="Apartmány v novém penzionu v Pavlově pod Pálavou: jedno- až čtyřlůžkové, kuchyňka, Wi-Fi, parkování. Ceník, fotogalerie a poptávka online."
      keywords="ubytování Pavlov, apartmány Pavlov, penzion Pavlov, ubytování pod Pálavou, ubytování Mušovská jezera, ceník ubytování Pavlov"
      ogImage="/image1.jpg"
      ogImageAlt="Penzion vilaPavlov v Pavlově"
    >
      <Hero />
      <Intro />
      <Rooms />
      <View />
      <GallerySection />
      <Area />
      <Events />
      <Winery />
      <Contact />
      <Footer />
    </Layout>
  )
}
