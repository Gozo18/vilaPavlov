import { events } from "../../data/content"
import styles from "../../styles/Home.module.scss"

export default function Events() {
  return (
    <section className={styles.events} id="akce">
      <div className={`${styles.wrap} ${styles.eventsLayout}`}>
        <div className={styles.eventsHead}>
          <p className={styles.eyebrowLight}>Celý rok v pohybu</p>
          <h2>Akce, které si nenecháte ujít</h2>
          <p>
            Od jara do podzimu se v Pavlově a okolí děje něco zajímavého.
            Přijeďte ochutnat, projít se vinicemi nebo si zapádlovat.
          </p>
        </div>
        <ul className={styles.eventList}>
          {events.map((e) => (
            <li className={styles.event} key={e.what}>
              <span className={styles.eventIcon}>{e.icon}</span>
              <span className={styles.eventWhen}>{e.when}</span>
              <div className={styles.eventText}>
                <h3>{e.what}</h3>
                <p>{e.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
