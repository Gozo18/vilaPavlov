import styles from "../../styles/Home.module.scss"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.script}>vilaPavlov</span>
      <span>© {new Date().getFullYear()} vilaPavlov · Pavlov pod Pálavou</span>
    </footer>
  )
}
