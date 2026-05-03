import styles from './Hero.module.css'
import { personal } from '../../data/content'

function Hero() {
  const handleClick = (href) => {
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'auto' })
  }

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.grid}>

        {/* LEFT — NAME BLOCK */}
        <div className={styles.nameBlock}>
          <div className={styles.roleStamps}>
            <span className={styles.stamp}>GAME DESIGNER</span>
            <span className={styles.stamp}>FRONTEND DEV</span>
          </div>

          <div className={styles.nameWrap}>
            <h1 className={styles.firstName}>P.K.</h1>
            <h1 className={styles.lastName}>PRRASHANTH</h1>
          </div>

          <div className={styles.taglineBlock}>
            <p className={styles.tagline}>
              Building worlds with pixels and code.<br />
              Where game logic meets browser logic.<br />
              Systems over decoration. Always.
            </p>
          </div>

          <div className={styles.heroCta}>
            <button
              className={styles.ctaBtn}
              onClick={() => handleClick('#projects')}
            >
              VIEW WORK →
            </button>
            <button
              className={styles.ctaBtnOutline}
              onClick={() => handleClick('#contact')}
            >
              GET IN TOUCH
            </button>
          </div>
        </div>

        {/* RIGHT — ROLE BLOCKS */}
        <div className={styles.roleBlock}>
          <div className={styles.roleCard}>
            <span className={styles.roleNum}>// ROLE 01</span>
            <h2 className={styles.roleTitle}>GAME<br />DESIGNER</h2>
            <p className={styles.roleSkills}>
              UNREAL ENGINE · UNITY<br />
              BLENDER · LEVEL DESIGN<br />
              BLUEPRINT SCRIPTING
            </p>
          </div>

          <div className={styles.roleCard}>
            <span className={styles.roleNum}>// ROLE 02</span>
            <h2 className={styles.roleTitle}>FRONTEND<br />DEVELOPER</h2>
            <p className={styles.roleSkills}>
              REACT · JAVASCRIPT<br />
              TAILWIND · GSAP<br />
              VITE · RESPONSIVE
            </p>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className={styles.bottomBar}>
        <span className={styles.mono}>EST. 2021</span>
        <span className={styles.available}>
          <span className={styles.dot} />
          CURRENTLY AVAILABLE
        </span>
        <span className={styles.mono}>CHENNAI, IN</span>
      </div>
    </section>
  )
}

export default Hero