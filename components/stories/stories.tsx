"use client"

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react"
import { display, sans } from "./fonts"
import { slides } from "./slides"
import styles from "./stories.module.css"

const LAST = slides.length - 1
const SWIPE_PX = 45

function slideFromHash() {
  return slides.findIndex((s) => `#${s.id}` === window.location.hash)
}

export function Stories() {
  const [index, setIndex] = useState(0)
  const [announce, setAnnounce] = useState("")
  const touch = useRef<{ x: number; y: number } | null>(null)

  const show = useCallback((next: number) => {
    const i = Math.min(LAST, Math.max(0, next))
    setIndex(i)
    setAnnounce(`${slides[i].name}, slide ${i + 1} of ${slides.length}`)
    window.history.replaceState(null, "", i === 0 ? window.location.pathname : `#${slides[i].id}`)
  }, [])

  // Links like baynestudio.com/#barzi open on that slide.
  useEffect(() => {
    const sync = () => {
      const i = slideFromHash()
      if (i >= 0) setIndex(i)
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key === "ArrowRight") show(index + 1)
      if (e.key === "ArrowLeft") show(index - 1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, show])

  const onTouchStart = (e: TouchEvent) => {
    touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
  }

  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1))
  }

  return (
    <main
      className={`${display.variable} ${sans.variable} ${styles.frame}`}
      style={{ background: slides[index].color }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => (touch.current = null)}
    >
      <h1 className={styles.name}>Bayne Studio</h1>

      <nav className={styles.bars} aria-label="Slides">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={i <= index ? styles.on : undefined}
            aria-label={s.name}
            aria-current={i === index ? "step" : undefined}
            onClick={() => show(i)}
          >
            <i />
            <span>{s.name}</span>
          </button>
        ))}
      </nav>

      {slides.map((s, i) => (
        <section key={s.id} hidden={i !== index} aria-label={s.name} className={styles.slide} style={{ background: s.color }}>
          <div className={styles.copy}>{s.copy}</div>
          {s.art(i <= index + 1 ? "eager" : "lazy")}
        </section>
      ))}

      <div className={styles.controls}>
        <button type="button" className={styles.back} aria-label="Back" aria-disabled={index === 0} onClick={() => show(index - 1)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="M13 3l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" onClick={() => show(index === LAST ? 0 : index + 1)}>
          {index === LAST ? "Start over" : "Next"}
        </button>
      </div>

      <p aria-live="polite" className="sr-only">{announce}</p>
    </main>
  )
}
