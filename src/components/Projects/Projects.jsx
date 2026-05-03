import { useState } from 'react'
import styles from './Projects.module.css'
import { GameCard, FrontendCard } from './ProjectCard'
import { gameProjects, frontendProjects, blenderImages } from '../../data/content'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGamepad, faCode, faCube } from '@fortawesome/free-solid-svg-icons'

function Projects() {
    return (
        <section className={styles.projects} id="projects">

            {/* SECTION HEADER */}
            <div className={styles.sectionHeader}>
                <div className={styles.headerLeft}>
                    <h2 className={styles.sectionTitle}>SELECT<br />ED<br />WORKS</h2>
                </div>
                <div className={styles.headerRight}>
                    <div className={styles.ghostNum}>09</div>
                    <p className={styles.headerDesc}>
                        Nine projects across game design,<br />
                        3D art, and frontend development.<br />
                        Every one shipped. Every one intentional.
                    </p>
                </div>
            </div>

            {/* GAME DESIGN PROJECTS */}
            <div className={styles.categoryHeader}>
                <FontAwesomeIcon icon={faGamepad} className={styles.categoryIcon} />
                <h3 className={styles.categoryTitle}>GAME DESIGN PROJECTS</h3>
                <span className={styles.categoryCount}>03 Projects</span>
            </div>

            <div className={styles.gameGrid}>
                {gameProjects.map((project) => (
                    <GameCard key={project.id} project={project} />
                ))}
            </div>

            {/* BLENDER / 3D WORKS */}
            <div className={styles.categoryHeader}>
                <FontAwesomeIcon icon={faCube} className={styles.categoryIcon} />
                <h3 className={styles.categoryTitle}>3D ART — BLENDER</h3>
                <span className={styles.categoryCount}>06 Renders</span>
            </div>

            <div className={styles.blenderGrid}>
                {blenderImages.map((img) => (
                    <div key={img.id} className={styles.blenderCard}>
                        <img src={img.src} alt={img.label} className={styles.blenderImg} />
                        <div className={styles.blenderLabel}>{img.label}</div>
                    </div>
                ))}
            </div>

            {/* FRONTEND PROJECTS */}
            <div className={styles.categoryHeader}>
                <FontAwesomeIcon icon={faCode} className={styles.categoryIcon} />
                <h3 className={styles.categoryTitle}>FRONTEND PROJECTS</h3>
                <span className={styles.categoryCount}>05 Projects</span>
            </div>

            <div className={styles.frontendGrid}>
                {frontendProjects.map((project) => (
                    <FrontendCard key={project.id} project={project} />
                ))}
                
                {/* FILLER CARD */}
                <div className={styles.fillerCard}>
                    <span className={styles.fillerNum}>///</span>
                    <h3 className={styles.fillerTitle}>MORE<br />COMING<br />SOON</h3>
                    <p className={styles.fillerSub}>
                        — New projects in progress.<br />
                        — Check back soon.
                    </p>
                </div>
            </div>

        </section>
    )
}

export default Projects