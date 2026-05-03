import styles from './About.module.css'
import { about, skills, experience, personal } from '../../data/content'

function About() {
  return (
    <section className={styles.about} id="about">

      {/* SECTION HEADER */}
      <div className={styles.sectionHeader}>
        <div className={styles.headerLeft}>
          <span className={styles.sectionLabel}>// SECTION 02</span>
          <div className={styles.sectionNum}>02</div>
          <h2 className={styles.sectionTitle}>ABOUT</h2>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.sectionLabel}>FRONTEND DEV + GAME DESIGNER</span>
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className={styles.contentGrid}>

        {/* SIDEBAR */}
        <div className={styles.sidebar}>

          <div className={styles.sideBlock}>
            <span className={styles.sideLabel}>// CONNECT</span>
            <a href={personal.github} target="_blank" rel="noreferrer" className={styles.sideLink}>
              ↗ GITHUB
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className={styles.sideLink}>
              ↗ LINKEDIN
            </a>
            <a href={`mailto:${personal.email}`} className={styles.sideLink}>
              ↗ EMAIL
            </a>
            <a href={`tel:${personal.phone}`} className={styles.sideLink}>
              ↗ PHONE
            </a>
          </div>

          <div className={styles.statusBlock}>
            <span className={styles.sideLabel}>// CURRENT STATUS</span>
            <div className={styles.statusText}>FREELANCE</div>
          </div>

          <div className={styles.sideBlock}>
            <span className={styles.sideLabel}>// LOCATION</span>
            <div className={styles.sideValue}>CHENNAI, IN</div>
          </div>

          <div className={styles.sideBlock}>
            <span className={styles.sideLabel}>// EXPERIENCE</span>
            <div className={styles.sideValue}>1+ YEARS</div>
          </div>

          <div className={styles.sideBlock}>
            <span className={styles.sideLabel}>// EDUCATION</span>
            <div className={styles.sideValue}>B.TECH CSE</div>
            <div className={styles.sideValue}>GAMING TECH</div>
            <div className={styles.sideValue}>SRM IST RMP</div>
          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.mainContent}>

          {/* BIO */}
          <div className={styles.bioBlock}>
            <span className={styles.blockLabel}>BIO</span>
            {about.bio.map((para, i) => (
              <p key={i} className={styles.bioPara}>{para}</p>
            ))}
          </div>

          {/* SKILL STACK */}
          <div className={styles.skillBlock}>
            <h3 className={styles.skillTitle}>SKILL STACK</h3>
            <div className={styles.skillTable}>
              {skills.map((group) => (
                <div key={group.category} className={styles.skillCol}>
                  <div className={styles.skillHeader}>{group.category}</div>
                  {group.items.map((item) => (
                    <div key={item} className={styles.skillItem}>
                      ↳ {item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* WORK EXPERIENCE */}
          <div className={styles.expBlock}>
            <h3 className={styles.skillTitle}>WORK EXPERIENCE</h3>
            {experience.map((job) => (
              <div key={job.company} className={styles.expCard}>
                <div className={styles.expHeader}>
                  <div className={styles.expLeft}>
                    <span className={styles.expRole}>{job.role}</span>
                    <span className={styles.expCompany}>{job.company}</span>
                  </div>
                  <div className={styles.expRight}>
                    <span className={styles.expPeriod}>{job.period}</span>
                    <span className={styles.expDuration}>{job.duration}</span>
                  </div>
                </div>
                <ul className={styles.expPoints}>
                  {job.points.map((point, i) => (
                    <li key={i}>↳ {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default About