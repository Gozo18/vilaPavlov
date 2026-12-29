import Link from "next/link"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { contact, rooms } from "../data/content"
import { useI18n } from "../lib/i18n"
import styles from "../styles/ContactForm.module.scss"

const nextDay = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}

export default function ContactForm() {
  const { locale, t } = useI18n()
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)
  const [today, setToday] = useState("")
  const [arrival, setArrival] = useState("")
  const [departure, setDeparture] = useState("")
  const startedAt = useRef(Date.now())

  // až v prohlížeči, ať se datum z buildu neliší od dnešního
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA")), [])

  const hasDates = Boolean(arrival && departure)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    const form = e.currentTarget
    const values = new FormData(form)
    const formData = {
      name: values.get("fullname"),
      email: values.get("email"),
      arrival,
      departure,
      guests: values.get("guests"),
      apartment: values.get("apartment"),
      message: values.get("message"),
      locale,
      website: values.get("website"), // honeypot – lidé ho nevyplní
      elapsed: Date.now() - startedAt.current, // jak dlouho trvalo vyplnění
    }

    let result: { success?: boolean; code?: keyof typeof t.form.errors } = {}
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
      setStatus({ ok: true, text: t.form.success })
      form.reset()
      setArrival("")
      setDeparture("")
    } else {
      setStatus({
        ok: false,
        text: (result.code && t.form.errors[result.code]) || t.form.failure,
      })
    }
  }

  const required = <span aria-hidden="true">*</span>

  return (
    <div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h3>{t.form.title}</h3>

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
            {t.form.name}
            {required}
            <input type="text" name="fullname" autoComplete="name" maxLength={100} required />
          </label>
        </div>

        <div className={styles.formLine}>
          <label>
            {t.form.email}
            {required}
            <input type="email" name="email" autoComplete="email" maxLength={200} required />
          </label>
        </div>

        <div className={styles.formRow}>
          <label>
            {t.form.arrival}
            <input
              type="date"
              name="arrival"
              min={today}
              value={arrival}
              required={Boolean(departure)}
              onChange={(e) => setArrival(e.target.value)}
            />
          </label>
          <label>
            {t.form.departure}
            <input
              type="date"
              name="departure"
              min={arrival ? nextDay(arrival) : today}
              value={departure}
              required={Boolean(arrival)}
              onChange={(e) => setDeparture(e.target.value)}
            />
          </label>
        </div>

        <div className={styles.formRow}>
          <label>
            {t.form.guests}
            <input type="number" name="guests" inputMode="numeric" min={1} max={12} />
          </label>
          <label>
            {t.form.apartment}
            <select name="apartment" defaultValue="">
              <option value="">{t.form.any}</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {t.rooms.items[r.id].name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={styles.formLine}>
          <label>
            {t.form.message}
            {!hasDates && required}
            <textarea
              name="message"
              minLength={hasDates ? undefined : 10}
              maxLength={3000}
              required={!hasDates}
              aria-describedby="message-hint"
            ></textarea>
          </label>
          <p id="message-hint" className={styles.hint}>
            {t.form.hint}
          </p>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? t.form.sending : t.form.send}
        </button>

        <p className={styles.note}>
          {t.form.note}{" "}
          <Link href="/ochrana-osobnich-udaju">{t.form.privacy}</Link>
        </p>

        {status && (
          <p className={styles.status} role="status">
            {status.text}
            {!status.ok && (
              <>
                {" "}
                {t.form.alsoCall}{" "}
                <a href={contact.phones[0].href}>{contact.phones[0].label}</a>.
              </>
            )}
          </p>
        )}
      </form>
    </div>
  )
}
