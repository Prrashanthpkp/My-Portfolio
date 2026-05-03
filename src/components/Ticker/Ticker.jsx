import styles from './Ticker.module.css'
import { tickerItems } from '../../data/content'

function Ticker() {
  const repeated = [...tickerItems, ...tickerItems, ...tickerItems]

  return (
    <div className={styles.tickerWrapper}>
      <div className={styles.tickerTrack}>
        {repeated.map((item, index) => (
          <span key={index} className={styles.tickerItem}>
            {item}
            <span className={styles.tickerDot}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Ticker