/* eslint-disable @next/next/no-img-element */
import { useI18n } from "../lib/i18n"
import Image from "next/image"
import type { Dictionary } from "../locales/cs"
import { FaMapMarkerAlt, FaGlobe, FaPhone, FaEnvelope } from "react-icons/fa"
import styles from "../styles/Winery.module.scss"

const getItems = (w: Dictionary["winery"]) => [
  {
    icon: <FaMapMarkerAlt />,
    label: w.cellar,
    value: "Podhradní 180, Pavlov",
    hint: w.openMap,
    href: "https://mapy.cz/zakladni?q=Podhradn%C3%AD%20180%2C%20Pavlov",
  },
  {
    icon: <FaGlobe />,
    label: w.online,
    value: "vinoiris.cz",
    hint: w.visit,
    href: "https://vinoiris.cz",
  },
  {
    icon: <FaPhone />,
    label: w.phone,
    value: "+420 602 528 545",
    hint: w.call,
    href: "tel:+420602528545",
  },
  {
    icon: <FaEnvelope />,
    label: w.email,
    value: "info@vinoiris.cz",
    hint: w.write,
    href: "mailto:info@vinoiris.cz",
  },
]

export default function Winery() {
  const { t } = useI18n()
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
            <p className={styles.label}>{t.winery.eyebrow}</p>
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
              {t.winery.desc}
            </p>
            <div className={styles.actions}>
              <div className={styles.tags}>
                {t.winery.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                className={styles.btn}
                href="https://vinoiris.cz"
                target="_blank"
                rel="noopener noreferrer"
              >
                vinoiris.cz
                <span className="sr-only"> {t.common.newWindow}</span>
              </a>
            </div>
          </div>
          <div className={styles.flower}>
            <Image
          fill
          style={{ objectFit: "contain", objectPosition: "right center" }}
              src="/iris/iris.webp"
              alt={t.winery.flowerAlt}
              sizes="(max-width: 799px) 45vw, 35vw"
            />
          </div>
        </div>
      </div>

      <div className={styles.buy}>
        <div className={styles.buyHead}>
          <p className={styles.label}>{t.winery.buyEyebrow}</p>
          <h2>
            {t.winery.buyStart} <em>{t.winery.buyEm}</em>
          </h2>
          <p className={styles.buyLead}>
            {t.winery.buyLead}
          </p>
        </div>
        <ul className={styles.items}>
          {getItems(t.winery).map((it) => {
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
                    <span className="sr-only"> {t.common.newWindow}</span>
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
