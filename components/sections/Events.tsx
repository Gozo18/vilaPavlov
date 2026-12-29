import { useI18n } from "../../lib/i18n"
import { events } from "../../data/content"
import styles from "../../styles/Home.module.scss"

export default function Events() {
  const { t } = useI18n()
  return (
    <section className={styles.events} id="akce">
      <div className={`${styles.wrap} ${styles.eventsLayout}`}>
        <div className={styles.eventsHead}>
          <p className={styles.eyebrowLight}>{t.events.eyebrow}</p>
          <h2>{t.events.title}</h2>
          <p>
            {t.events.lead}
          </p>
        </div>
        <ul className={styles.eventList}>
          {events.map((event) => {
            const e = { ...event, ...t.events.items[event.id] }
            return (
            <li className={styles.event} key={e.id}>
              <span className={styles.eventIcon}>{e.icon}</span>
              <span className={styles.eventWhen}>{e.when}</span>
              <div className={styles.eventText}>
                <h3>{e.what}</h3>
                <p>{e.desc}</p>
              </div>
            </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
