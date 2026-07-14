import { motion } from 'framer-motion'
import { experience } from '@/constants/data'
import SectionHeading from '@/components/ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Experience" title="Where the work has happened so far." />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer(0.12)}
          className="mt-14 relative pl-8 md:pl-10"
        >
          <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-border" />
          <div className="flex flex-col gap-12">
            {experience.map((job) => (
              <motion.div key={job.company + job.role} variants={fadeUp} className="relative">
                <span className="absolute -left-8 md:-left-10 top-1.5 h-3.5 w-3.5 rounded-full bg-primary ring-4 ring-bg" />
                <div className="glass rounded-card p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <h3 className="font-semibold text-lg">{job.role}</h3>
                    <span className="text-xs font-mono text-secondary">{job.duration}</span>
                  </div>
                  <p className="text-sm text-primary-soft mb-4">
                    {job.company} · {job.location}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {job.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
