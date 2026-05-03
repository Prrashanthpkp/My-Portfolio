import styles from './Footer.module.css'
import { personal } from '../../data/content'

const footerLinks = [
  { label: 'INDEX', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ACHIEVEMENTS', href: '#achievements' },
  { label: 'CONTACT', href: '#contact' },
]

function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'auto' })
  }

  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>

      {/* DIVIDER */}
      {/* <div className={styles.divider} /> */}

      {/* BOTTOM ROW */}
      <div className={styles.bottomRow}>
        <span className={styles.bottomText}>
          © {year} P.K. PRRASHANTH — ALL RIGHTS RESERVED
        </span>
        <div className={styles.bottomLinks}>
          
           <a href={personal.github}
            target="_blank"
            rel="noreferrer"
            className={styles.bottomLink}
          >
            GITHUB
          </a>
          <span className={styles.sep}>·</span>
          
           <a href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className={styles.bottomLink}
          >
            LINKEDIN
          </a>
          <span className={styles.sep}>·</span>
          
           <a href={`mailto:${personal.email}`}
            className={styles.bottomLink}
          >
            EMAIL
          </a>
        </div>
        <span className={styles.bottomText}>
          BUILT WITH REACT · VITE · BRUTALISM
        </span>
      </div>

    </footer>
  )
}

export default Footer