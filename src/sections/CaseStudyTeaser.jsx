import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { caseStudy } from '@/constants/data'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants'

export default function CaseStudyTeaser() {
  return (
    <section id="case-study" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Product Design Case Study" title="One problem, taken all the way from research to shipped UI." />

        <Reveal delay={0.15} className="mt-14 relative rounded-hero overflow-hidden glass group">
          <div className="grid lg:grid-cols-2">
            <div className="relative aspect-[16/11] lg:aspect-auto overflow-hidden">
              <img
                src={caseStudy.cover}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent lg:bg-gradient-to-r" />
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center gap-6">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">Behance-style deep dive</span>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{caseStudy.title}</h3>
              <p className="text-muted leading-relaxed">{caseStudy.subtitle}</p>

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                variants={staggerContainer(0.06)}
                className="grid grid-cols-2 gap-4 text-sm"
              >
                {[
                  ['Role', caseStudy.role],
                  ['Timeline', caseStudy.timeline],
                ].map(([label, value]) => (
                  <motion.div key={label} variants={fadeUp}>
                    <p className="text-xs text-muted mb-1">{label}</p>
                    <p className="font-medium">{value}</p>
                  </motion.div>
                ))}
              </motion.div>

              <Button to="/case-study/ai-grocery-app" variant="primary" className="w-fit mt-2">
                Read the full case study <FiArrowUpRight size={15} />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
