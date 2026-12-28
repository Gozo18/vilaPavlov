import Link from "next/link"
import { useRef, useState, type FormEvent } from "react"
import styles from "../styles/ContactForm.module.scss"

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const startedAt = useRef(Date.now())

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    const form = e.currentTarget
    const values = new FormData(form)
    const formData = {
      name: values.get("fullname"),
      email: values.get("email"),
      subject: values.get("subject"),
      message: values.get("message"),
      website: values.get("website"), // honeypot – lidé ho nevyplní
      elapsed: Date.now() - startedAt.current, // jak dlouho trvalo vyplnění
    }

    let result: { success?: boolean } = {}
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
      result = await res.json().catch(() => ({}))
    } catch (err) {
      // výpadek sítě – ukážeme chybovou hlášku a tlačítko znovu povolíme
    } finally {
      setLoading(false)
    }

    if (result.success) {
      setStatus("Zpráva byla úspěšně odeslána ✅")
      form.reset()
    } else {
      setStatus("Nastala chyba při odesílání ❌")
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h3>Pošlete nám Váš dotaz</h3>

        {/* Honeypot: skryté pole pro boty */}
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}
        >
          <label>
            Web
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className={styles.formLine}>
          <label>
            Jméno<span aria-hidden="true">*</span>
            <input type="text" name="fullname" autoComplete="name" required />
          </label>
        </div>

        <div className={styles.formLine}>
          <label>
            E-mail<span aria-hidden="true">*</span>
            <input type="email" name="email" autoComplete="email" required />
          </label>
        </div>

        <div className={styles.formLine}>
          <label>
            Předmět<span aria-hidden="true">*</span>
            <input type="text" name="subject" required />
          </label>
        </div>

        <div className={styles.formLine}>
          <label>
            Váš vzkaz<span aria-hidden="true">*</span>
            <textarea name="message" required></textarea>
          </label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Odesílám..." : "Odeslat"}
        </button>

        <p className={styles.note}>
          Údaje použijeme k vyřízení vašeho dotazu.{" "}
          <Link href="/ochrana-osobnich-udaju">Jak zpracováváme osobní údaje</Link>
        </p>

        {status && (
          <p className={styles.status} role="status">
            {status}
          </p>
        )}
      </form>
    </div>
  )
}
