import { motion } from 'framer-motion'
import { process } from '@/constants/data'
import SectionHeading from '@/components/ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants'

export default function Process() {
  return (
    <section id="process" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Process"
title="Turning ideas into exceptional digital products."
description="I combine product design principles with modern development practices to create intuitive, scalable, and user-focused digital experiences."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer(0.08)}
          className="mt-16 relative"
        >
          <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-primary/40 via-secondary/40 to-accent/40" />
          <div className="grid md:grid-cols-6 gap-8 md:gap-4">
            {process.map((p, i) => (
              <motion.div key={p.step} variants={fadeUp} className="flex flex-col gap-4">
                <div className="relative z-10 h-12 w-12 rounded-full glass flex items-center justify-center text-sm font-bold text-primary-soft">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-semibold text-sm">{p.step}</h3>
                <p className="text-xs text-muted leading-relaxed">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
