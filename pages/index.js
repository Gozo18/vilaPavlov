import Layout from "../components/Layout"
import Image from "next/image"
import styles from "../styles/Home.module.scss"

export default function Home() {
  return (
    <Layout
      title="vilaPavlov – ubytování v Pavlově na Pálavě"
      description="Moderní penzion v obci Pavlov pod Pálavou, nad Mušovskými jezery. Apartmány pro 1–4 osoby, vinařská turistika, cyklostezky a vodní sporty v okolí."
    >
      <div className={styles.bottleBox}>
        <h1>vilaPavlov</h1>
        <h2>ubytování v Pavlově na Pálavě</h2>

        <span>
          <Image
            src="/bottlePal.png"
            alt="Pálava a obec Pavlov nad Mušovskými jezery v obrysu vinné láhve"
            layout="fill"
            objectFit="contain"
          />
        </span>
      </div>
    </Layout>
  )
}
