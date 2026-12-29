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
    <Layout>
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
