import { useState } from 'react'
import styles from './Projects.module.css'

function GameCard({ project }) {
  const [activeImg, setActiveImg] = useState(0)
  const [hovered, setHovered] = useState(false)

  const prevImg = (e) => {
    e.stopPropagation()
    setActiveImg((prev) => (prev === 0 ? project.images.length - 1 : prev - 1))
  }

  const nextImg = (e) => {
    e.stopPropagation()
    setActiveImg((prev) => (prev === project.images.length - 1 ? 0 : prev + 1))
  }

  return (
    <div
      className={styles.gameCard}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={styles.cardHeader}>
        <span className={styles.cardNum}>// {project.id}</span>
        <span className={styles.cardType}>{project.type}</span>
      </div>

      <div className={styles.imageBlock}>
        <img
          src={project.images[activeImg]}
          alt={project.title}
          className={styles.cardImg}
        />

        {project.images.length > 1 && hovered && (
          <div className={styles.imageNav}>
            <button className={styles.navArrow} onClick={prevImg}>←</button>
            <span className={styles.imageCounter}>
              {activeImg + 1} / {project.images.length}
            </span>
            <button className={styles.navArrow} onClick={nextImg}>→</button>
          </div>
        )}

        {project.images.length > 1 && (
          <div className={styles.imageDots}>
            {project.images.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === activeImg ? styles.dotActive : ''}`}
                onClick={() => setActiveImg(i)}
              />
            ))}
          </div>
        )}
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description}</p>
        <div className={styles.cardTags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function FrontendCard({ project }) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className={styles.frontendCard}
      style={{ textDecoration: 'none', color: 'inherit' }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.cardNum}>{project.id}</span>
        <span className={styles.cardType}>{project.type}</span>
        <span className={styles.cardArrow}>↗</span>
      </div>

      <div className={styles.feImageBlock}>
        <img
          src={project.image}
          alt={project.title}
          className={styles.feImg}
        />
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description}</p>
        <div className={styles.cardTags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      </div>
    </a>
  )
}

export { GameCard, FrontendCard }
