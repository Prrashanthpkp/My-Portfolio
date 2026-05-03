import styles from './Achievements.module.css'
import { achievements } from '../../data/content'

const manifesto = ["RAW.", "BUILT.", "SHIPPED.", "REPEAT."]

function Achievements() {
  return (
    <section className={styles.achievements} id="achievements">

      {/* SECTION HEADER */}
      <div className={styles.sectionHeader}>
        <div className={styles.headerLeft}>
          <span className={styles.sectionLabel}>// SECTION 04 — RECOGNITION</span>
          <h2 className={styles.sectionTitle}>ACHIEVE<br />MENTS</h2>
        </div>
        <div className={styles.headerRight}>
          {manifesto.map((word, i) => (
            <span
              key={i}
              className={`${styles.manifestoWord} ${i === 0 ? styles.manifestoActive : ''}`}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* ACHIEVEMENTS GRID */}
      <div className={styles.achieveGrid}>
        {achievements.map((item) => (
          <div key={item.id} className={styles.achieveCard}>
            <div className={styles.cardNum}>{item.id}</div>
            <div className={styles.cardDate}>{item.date}</div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardDesc}>{item.description}</p>
          </div>
        ))}

        {/* STATS FILLER CARDS */}
        <div className={styles.statCard}>
          <div className={styles.statNum}>3</div>
          <div className={styles.statLabel}>COMPETITIONS<br />ENTERED</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statNum}>₹65K</div>
          <div className={styles.statLabel}>CASH PRIZE<br />WON</div>
        </div>
      </div>

      {/* BOTTOM STRIP */}
      <div className={styles.bottomStrip}>
        <span className={styles.stripText}>
          GAME DESIGNER · FRONTEND DEVELOPER · BUILDER · SHIPPER · CHENNAI, IN
        </span>
      </div>

    </section>
  )
}

export default Achievements