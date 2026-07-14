import { motion } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'
import { heroContent, profile } from '@/constants/data'
import Button from '@/components/ui/Button'
import AmbientBackground from '@/components/ui/AmbientBackground'
import { fadeUp, staggerContainer } from '@/animations/variants'

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      <AmbientBackground />
      <div className="relative mx-auto max-w-3xl px-6">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer(0.12, 0.1)}
          className="flex flex-col gap-6 text-center items-center"
        >
          {/* <motion.span
            variants={fadeUp}
            className="text-xs font-semibold tracking-[0.2em] uppercase text-primary-soft glass px-4 py-2 rounded-full"
          >
            {heroContent.eyebrow}
          </motion.span> */}

          <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.08]">
            {heroContent.greeting}
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-gradient font-semibold max-w-xl">
            {heroContent.subheadline}
          </motion.p>

          <motion.p variants={fadeUp} className="text-muted text-base md:text-lg leading-relaxed max-w-lg">
            {heroContent.description}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center pt-2">
            <Button href="#work" variant="primary">View Work</Button>
            <Button href={profile.resumeUrl} variant="secondary">Download Resume</Button>
            <Button href="#contact" variant="ghost">Contact Me</Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-primary-soft transition-colors"
      >
        <FiArrowDown size={20} />
      </motion.a>
    </section>
  )
}