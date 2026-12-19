/* eslint-disable @next/next/no-img-element */
import Image from "next/image"
import styles from "../styles/Winery.module.scss"

const tags = ["Degustace", "Káva", "Zmrzlina"]

const items = [
  { label: "Online", value: "vinoiris.cz", href: "https://vinoiris.cz" },
  { label: "Prodej ze sklepa", value: "Podhradní 180, Pavlov" },
  {
    label: "Kontakt",
    value: "+420 602 528 545",
    secondary: "info@vinoiris.cz",
    href: "tel:+420602528545",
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
              src="/iris/wordmark.svg"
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
        </div>
        <ul className={styles.items}>
          {items.map((it) => {
            const inner = (
              <>
                <span className={styles.itemLabel}>{it.label}</span>
                <span className={styles.itemValue}>{it.value}</span>
                {it.secondary && (
                  <span className={styles.itemSub}>{it.secondary}</span>
                )}
              </>
            )
            return (
              <li key={it.label}>
                {it.href ? (
                  <a
                    href={it.href}
                    {...(it.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {inner}
                  </a>
                ) : (
                  <div>{inner}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
