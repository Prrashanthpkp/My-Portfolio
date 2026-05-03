import { useEffect, useState } from "react";
import styles from "./Loader.module.css";

const LETTERS = ["P", "K", "P", "."];

export default function Loader({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [sweeping, setSweeping] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Reveal letters one by one
    const timers = [];

    LETTERS.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setVisibleCount(i + 1);
          if (i === 0) setSweeping(true); // start bar on first letter
        }, 400 + i * 420)
      );
    });

    // After all letters revealed, wait then exit
    timers.push(
      setTimeout(() => {
        setExiting(true);
        setTimeout(() => {
          onComplete();
        }, 700);
      }, 400 + LETTERS.length * 420 + 600)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className={`${styles.overlay} ${exiting ? styles.exit : ""}`}>
      {/* Scanline texture */}
      <div className={styles.scanlines} />

      <div className={styles.center}>
        {/* Letters */}
        <div className={styles.textRow}>
          {LETTERS.map((char, i) => (
            <span
              key={i}
              className={`${styles.letter} ${
                i < visibleCount ? styles.visible : ""
              } ${char === "." ? styles.dot : ""}`}
            >
              {char}
            </span>
          ))}
        </div>

        {/* Progress bar container */}
        <div className={styles.barTrack}>
          <div
            className={`${styles.barFill} ${sweeping ? styles.barAnimate : ""}`}
          />
          <div
            className={`${styles.barGlow} ${sweeping ? styles.barAnimate : ""}`}
          />
        </div>

        {/* Subtle label */}
        <div className={`${styles.label} ${exiting ? styles.labelFade : ""}`}>
          LOADING PORTFOLIO
        </div>
      </div>
    </div>
  );
}
