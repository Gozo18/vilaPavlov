/* eslint-disable @next/next/no-img-element */
import Image from "next/image"
import { FaMapMarkerAlt, FaGlobe, FaPhone, FaEnvelope } from "react-icons/fa"
import styles from "../styles/Winery.module.scss"

const tags = ["Degustace", "Káva", "Zmrzlina"]

const items = [
  {
    icon: <FaMapMarkerAlt />,
    label: "Prodej ze sklepa",
    value: "Podhradní 180, Pavlov",
    hint: "Otevřít v mapě",
    href: "https://mapy.cz/zakladni?q=Podhradn%C3%AD%20180%2C%20Pavlov",
  },
  {
    icon: <FaGlobe />,
    label: "Online",
    value: "vinoiris.cz",
    hint: "Navštívit web",
    href: "https://vinoiris.cz",
  },
  {
    icon: <FaPhone />,
    label: "Telefon",
    value: "+420 602 528 545",
    hint: "Zavolat",
    href: "tel:+420602528545",
  },
  {
    icon: <FaEnvelope />,
    label: "E-mail",
    value: "info@vinoiris.cz",
    hint: "Napsat zprávu",
    href: "mailto:info@vinoiris.cz",
  },
]

export default function Winery() {
  return (
    <section
      className={styles.winery}
      id="iris"
      aria-label="Víno Iris"
    >
      <div className={styles.top}>
        <div className={styles.sketch} aria-hidden="true">
          <Image
          fill
          style={{ objectFit: "cover", objectPosition: "center top" }}
            src="/iris/pavlov-sketch.webp"
            alt=""
            sizes="100vw"
          />
        </div>
        <div className={styles.intro}>
          <div className={styles.text}>
            <p className={styles.label}>Malé vinařství · Pavlov</p>
            <img
              className={styles.wordmark}
              src="/iris/wordmark-2.svg"
              alt="vínoIris"
              width="1500"
              height="460"
              loading="lazy"
              decoding="async"
            />
            <span className={styles.rule} />
            <p className={styles.desc}>
              Skvělá vína, káva a zmrzlina v našem vinařství s posezením cestou
              na hrad.
            </p>
            <div className={styles.actions}>
              <div className={styles.tags}>
                {tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a
                className={styles.btn}
                href="https://vinoiris.cz"
                target="_blank"
                rel="noopener noreferrer"
              >
                vinoiris.cz
                <span className="sr-only"> (otevře se v novém okně)</span>
              </a>
            </div>
          </div>
          <div className={styles.flower}>
            <Image
          fill
          style={{ objectFit: "contain", objectPosition: "right center" }}
              src="/iris/iris.webp"
              alt="Kosatec"
              sizes="(max-width: 799px) 45vw, 35vw"
            />
          </div>
        </div>
      </div>

      <div className={styles.buy}>
        <div className={styles.buyHead}>
          <p className={styles.label}>Pavlov · Pálava</p>
          <h2>
            Kde koupíte <em>naše vína</em>
          </h2>
          <p className={styles.buyLead}>
            Zastavte se u nás ve sklepě, nebo se nám ozvěte.
          </p>
        </div>
        <ul className={styles.items}>
          {items.map((it) => {
            const external = it.href.startsWith("http")
            return (
              <li key={it.label}>
                <a
                  href={it.href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className={styles.itemIcon} aria-hidden="true">
                    {it.icon}
                  </span>
                  <span className={styles.itemText}>
                    <span className={styles.itemLabel}>{it.label}</span>
                    <span className={styles.itemValue}>{it.value}</span>
                    <span className={styles.itemHint}>{it.hint}</span>
                  </span>
                  {external && (
                    <span className="sr-only"> (otevře se v novém okně)</span>
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
