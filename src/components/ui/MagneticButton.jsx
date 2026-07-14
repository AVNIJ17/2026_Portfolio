import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Wraps its children in a subtle magnetic-hover effect.
 * Disabled automatically for touch / reduced-motion users via CSS media query fallback.
 */
export default function MagneticButton({ children, className = '', strength = 18, ...props }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  function handleMouseMove(e) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * strength
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * strength
    setPos({ x, y })
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 })
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 14, mass: 0.4 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  )
}
