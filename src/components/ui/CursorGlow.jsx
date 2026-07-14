import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(hover: none)').matches
    if (prefersReducedMotion || isTouch) return

    const el = ref.current
    let raf
    function handleMove(e) {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (el) el.style.transform = `translate3d(${e.clientX - 200}px, ${e.clientY - 200}px, 0)`
      })
    }
    window.addEventListener('pointermove', handleMove)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hidden md:block fixed top-0 left-0 h-[400px] w-[400px] rounded-full pointer-events-none z-10 will-change-transform"
      style={{
        background: 'radial-gradient(circle, color-mix(in srgb, var(--color-primary) 14%, transparent) 0%, transparent 70%)',
      }}
    />
  )
}
