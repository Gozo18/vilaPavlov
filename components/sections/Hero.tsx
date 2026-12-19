import Image from "next/image"
import Logo from "../Logo"
import styles from "../../styles/Home.module.scss"

export default function Hero() {
  return (
    <>
      <section className={styles.hero} id="top">
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Penzion pod Pálavou</p>
          <div className={styles.heroLogo} aria-hidden="true">
            <Logo variant="text" size="lg" />
          </div>
          <h1>
            <span className="sr-only">Vila Pavlov: </span>
            Ubytování uprostřed vinic, s výhledem na hrad
          </h1>
          <p className={styles.lead}>
            Novostavba v malebném Pavlově, na úbočí Pálavských vrchů a nad
            Mušovskými jezery. Apartmány pro 1–4 osoby a široké spektrum vyžití
            hned za dveřmi.
          </p>
          <div className={styles.heroActions}>
            <a href="#kontakt" className={styles.btnPrimary}>
              Poptat ubytování
            </a>
            <a href="#apartmany" className={styles.btnGhost}>
              Ceník od 1 500 Kč
            </a>
          </div>
        </div>

        <div className={styles.heroMedia}>
          <div className={styles.arch}>
            <Image
              fill
              style={{ objectFit: "cover" }}
              src="/image0.jpg"
              alt="Pohled na obec Pavlov, Mušovská jezera a vinice pod Pálavou"
              sizes="(max-width: 920px) 100vw, 45vw"
              priority
              fetchPriority="high"
            />
          </div>
          <div className={styles.heroInset}>
            <Image
              fill
              style={{ objectFit: "cover" }}
              src="/image14.jpg"
              alt="Prosklená stěna apartmánu s výhledem na Pálavu a zříceninu hradu"
            />
          </div>
        </div>
      </section>
      <ul className={styles.facts}>
        <li>Ve vinařské obci Pavlov</li>
        <li>Pod Pálavou</li>
        <li>Nad Mušovskými jezery</li>
        <li>Na cyklistické stezce</li>
      </ul>
    </>
  )
}
