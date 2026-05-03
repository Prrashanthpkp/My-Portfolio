import { useState } from 'react'
import styles from './Contact.module.css'
import { personal } from '../../data/content'

const FORMSPREE_ID = 'mlgzglqg' // ← replace this after setup

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  })

  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) return

    setStatus('sending')

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          projectType: formData.projectType,
          message: formData.message,
        }),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', projectType: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const contactInfo = [
    { label: 'EMAIL', value: personal.email, href: `mailto:${personal.email}` },
    { label: 'PHONE', value: personal.phone, href: `tel:${personal.phone}` },
    { label: 'GITHUB', value: personal.githubHandle, href: personal.github },
    { label: 'LINKEDIN', value: personal.linkedinHandle, href: personal.linkedin },
    { label: 'BASED', value: 'Chennai, India — Remote OK', href: null },
  ]

  return (
    <section className={styles.contact} id="contact">

      {/* SECTION HEADER */}
      <div className={styles.sectionHeader}>
        <span className={styles.sectionLabel}>// SECTION 05 — GET IN TOUCH</span>
        <h2 className={styles.sectionTitle}>LET'S<br />TALK.</h2>
      </div>

      {/* MAIN GRID */}
      <div className={styles.contentGrid}>

        {/* LEFT — CONTACT INFO */}
        <div className={styles.leftCol}>

          {/* INFO TABLE */}
          <div className={styles.infoTable}>
            {contactInfo.map((row) => (
              <div key={row.label} className={styles.infoRow}>
                <div className={styles.infoLabel}>{row.label}</div>
                <div className={styles.infoValue}>
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith('http') ? '_blank' : '_self'}
                      rel="noreferrer"
                      className={styles.infoLink}
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* AVAILABILITY BLOCK */}
          <div className={styles.availBlock}>
            <span className={styles.availLabel}>// CURRENT AVAILABILITY</span>
            <h3 className={styles.availTitle}>OPEN FOR WORK</h3>
            <p className={styles.availSub}>
              Taking freelance & contract projects.<br />
              Game design · Frontend · Fullstack
            </p>
          </div>

        </div>

        {/* RIGHT — FORM */}
        <div className={styles.rightCol}>
          <h3 className={styles.formTitle}>SEND A MESSAGE</h3>

          {status === 'success' ? (
            <div className={styles.successBlock}>
              <span className={styles.successText}>
                ✓ MESSAGE SENT — I'LL GET BACK TO YOU SOON.
              </span>
            </div>
          ) : (
            <div className={styles.formBlock}>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>YOUR NAME</label>
                <input
                  className={styles.formInput}
                  type="text"
                  name="name"
                  placeholder="— Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>EMAIL ADDRESS</label>
                <input
                  className={styles.formInput}
                  type="email"
                  name="email"
                  placeholder="— Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>PROJECT TYPE</label>
                <input
                  className={styles.formInput}
                  type="text"
                  name="projectType"
                  placeholder="— Game Design / Frontend / Both"
                  value={formData.projectType}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>MESSAGE</label>
                <textarea
                  className={styles.formTextarea}
                  name="message"
                  placeholder="— State your business. Be direct."
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                />
              </div>

              <button
                className={styles.submitBtn}
                onClick={handleSubmit}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE →'}
              </button>

              {status === 'error' && (
                <span style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: '0.65rem',
                  letterSpacing: '0.1em',
                  color: '#cc0000',
                  padding: '10px 16px',
                }}>
                  ✕ SOMETHING WENT WRONG — TRY AGAIN.
                </span>
              )}

            </div>
          )}
        </div>

      </div>
    </section>
  )
}

export default Contact
