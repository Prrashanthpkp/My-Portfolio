import { useEffect, useRef } from 'react'
import styles from './Cursor.module.css'

function Cursor() {
  const blobRef = useRef(null)
  const pos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const current = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const rafRef = useRef(null)

  useEffect(() => {
    const blob = blobRef.current
    if (!blob) return

    // hide default cursor
    document.body.style.cursor = 'none'

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }

    const lerp = (a, b, t) => a + (b - a) * t

    const animate = () => {
      current.current.x = lerp(current.current.x, pos.current.x, 0.12)
      current.current.y = lerp(current.current.y, pos.current.y, 0.12)

      blob.style.transform = `translate(${current.current.x}px, ${current.current.y}px) translate(-50%, -50%)`

      rafRef.current = requestAnimationFrame(animate)
    }

    // detect white vs black background under cursor
    const onEnterWhite = () => blob.classList.add(styles.onWhite)
    const onLeaveWhite = () => blob.classList.remove(styles.onWhite)

    // attach to all white bg sections
    const whiteSections = document.querySelectorAll(
      '#about, #projects, #contact'
    )
    whiteSections.forEach((el) => {
      el.addEventListener('mouseenter', onEnterWhite)
      el.addEventListener('mouseleave', onLeaveWhite)
    })

    window.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      whiteSections.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterWhite)
        el.removeEventListener('mouseleave', onLeaveWhite)
      })
      cancelAnimationFrame(rafRef.current)
      document.body.style.cursor = ''
    }
  }, [])

  return <div ref={blobRef} className={styles.blob} />
}

export default Cursor