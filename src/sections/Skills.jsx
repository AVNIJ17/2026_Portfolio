import { motion } from 'framer-motion'
import { skills } from '@/constants/data'
import SectionHeading from '@/components/ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants'

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
  eyebrow="Skills"
  title="Building products through design and development."
  description="From research and interface design to development and deployment, I use a diverse toolkit to create user-focused digital experiences."
/>

        <div className="mt-14 glass rounded-card p-8 md:p-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.05)}
            className="grid sm:grid-cols-2 gap-x-10 gap-y-6"
          >
            {skills.map((skill) => (
              <motion.div key={skill.name} variants={fadeUp}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{skill.name}</span>
                  <span className="text-xs text-muted font-mono">{skill.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}