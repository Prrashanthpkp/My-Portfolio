import { useState } from 'react'
import styles from './Navbar.module.css'
import { personal } from '../../data/content'

const navLinks = [
  { label: 'INDEX', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ACHIEVEMENTS', href: '#achievements' },
  { label: 'CONTACT', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'auto' })
    setMenuOpen(false)
  }

  return (
    <nav className={styles.navbar}>

      {/* TOP BAR */}
      <div className={styles.topBar}>
        <div className={styles.logo}>
          <a href="#hero" onClick={(e) => handleClick(e, '#hero')}>
            {personal.initials}
          </a>
        </div>

        {/* DESKTOP LINKS */}
        <ul className={styles.navLinks}>
          {navLinks.map((link) => (
            <li key={link.label}>
              
             <a   href={link.href}
                className={styles.navLink}
                onClick={(e) => handleClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* HAMBURGER BUTTON */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barTop : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barMid : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barBot : ''}`} />
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {navLinks.map((link) => (
          
          <a  key={link.label}
            href={link.href}
            className={styles.mobileLink}
            onClick={(e) => handleClick(e, link.href)}
          >
            {link.label}
            <span className={styles.mobileLinkArrow}>→</span>
          </a>
        ))}
      </div>

    </nav>
  )
}

export default Navbar