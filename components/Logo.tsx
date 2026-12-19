import Image from "next/image"
import styles from "../styles/Logo.module.scss"

type LogoProps = {
  /** horizontal = znak vedle nápisu, stacked = znak nad nápisem, text = jen nápis */
  variant?: "horizontal" | "stacked" | "text"
  /** dark = na světlém pozadí, light = na tmavém */
  tone?: "dark" | "light"
  /** výška znaku/velikost písma */
  size?: "sm" | "md" | "lg"
  /** pod nápisem zobrazit řádek Pálava */
  tagline?: boolean
  className?: string
}

// Rozměry oříznutého znaku (public/logo/mark*.png)
const MARK_W = 227
const MARK_H = 594

export default function Logo({
  variant = "horizontal",
  tone = "dark",
  size = "md",
  tagline = false,
  className = "",
}: LogoProps) {
  const classes = [
    styles.logo,
    styles[variant],
    styles[tone],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <span className={classes}>
      {variant !== "text" && (
        <Image
          className={styles.mark}
          src={tone === "light" ? "/logo/mark-light.png" : "/logo/mark.png"}
          alt=""
          // malé PNG (pár KB) – bez optimalizátoru, ať logo nezávisí na jeho limitech
          unoptimized
          width={MARK_W}
          height={MARK_H}
        />
      )}
      <span className={styles.words}>
        <span className={styles.name}>Vila Pavlov</span>
        {variant === "stacked" && <span className={styles.rule} />}
        {(tagline || variant === "stacked") && (
          <span className={styles.tagline}>
            {variant === "stacked" ? "Pálava · Jižní Morava" : "Pálava"}
          </span>
        )}
      </span>
    </span>
  )
}
