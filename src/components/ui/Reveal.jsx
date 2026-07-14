import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '@/animations/variants'

export default function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  )
}
