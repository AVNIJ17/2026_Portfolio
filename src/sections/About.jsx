import { motion } from 'framer-motion'
import { FiUser } from 'react-icons/fi'
import { aboutContent } from '@/constants/data'
import Reveal from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants'

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
       <SectionHeading
  eyebrow="About"
  title="Crafting digital experiences from concept to code."
/>
        <div className="mt-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
          <Reveal delay={0.1} className="flex justify-center lg:justify-start">
            <div className="relative aspect-[4/5] rounded-card overflow-hidden glass max-w-sm w-full">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                <FiUser size={64} className="text-muted/50" />
              </div>
              {/* <div className="absolute bottom-4 left-4 right-4 glass rounded-tight px-4 py-3 text-xs text-muted">
                Professional photo placeholder — swap in{' '}
                <code className="text-primary-soft">public/avni-photo-placeholder.jpg</code>
              </div> */}
              <div className="relative aspect-[4/5] rounded-card overflow-hidden glass max-w-sm w-full">
  <img
    src="/avni-photo-placeholder.jpg"
    alt="Avni Jain"
    className="h-full w-full object-cover"
  />
</div>
            </div>
          </Reveal>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.1)}
            className="flex flex-col gap-5"
          >
            {aboutContent.story.map((para, i) => (
              <motion.p key={i} variants={fadeUp} className="text-muted leading-relaxed text-base md:text-lg">
                {para}
              </motion.p>
            ))}
          </motion.div>
        </div>

        <div className="mt-14">
          <Reveal className="text-sm font-semibold tracking-[0.2em] uppercase text-muted mb-6">
            Education
          </Reveal>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.1)}
            className="grid sm:grid-cols-2 gap-4 max-w-2xl"
          >
            {aboutContent.education.map((edu) => (
              <motion.div key={edu.degree} variants={fadeUp} className="glass rounded-card p-5">
                <p className="text-xs font-semibold text-primary-soft mb-1">{edu.degree}</p>
                <p className="text-sm font-medium leading-snug">{edu.institution}</p>
                <p className="text-xs text-muted mt-2">{edu.location}</p>
                <p className="text-xs text-secondary mt-1">{edu.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// import { motion } from 'framer-motion'
// import { FiUser } from 'react-icons/fi'
// import { aboutContent } from '@/constants/data'
// import Reveal from '@/components/ui/Reveal'
// import SectionHeading from '@/components/ui/SectionHeading'
// import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants'

// export default function About() {
//   return (
//     <section id="about" className="relative py-28 md:py-36">
//       <div className="mx-auto max-w-6xl px-6">
//         <SectionHeading
//           eyebrow="About"
//           title="An engineer's eye for feasibility, a designer's eye for detail."
//         />

//         <div className="mt-14 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
//           <Reveal delay={0.1} className="flex flex-col gap-6">
//             <div className="relative aspect-[4/5] rounded-card overflow-hidden glass max-w-sm">
//               <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
//                 <FiUser size={64} className="text-muted/50" />
//               </div>
//               <div className="absolute bottom-4 left-4 right-4 glass rounded-tight px-4 py-3 text-xs text-muted">
//                 Professional photo placeholder — swap in{' '}
//                 <code className="text-primary-soft">public/avni-photo-placeholder.jpg</code>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-4 max-w-sm">
//               {aboutContent.education.map((edu) => (
//                 <div key={edu.degree} className="glass rounded-card p-5">
//                   <p className="text-xs font-semibold text-primary-soft mb-1">{edu.degree}</p>
//                   <p className="text-sm font-medium leading-snug">{edu.institution}</p>
//                   <p className="text-xs text-muted mt-2">{edu.location}</p>
//                   <p className="text-xs text-secondary mt-1">{edu.detail}</p>
//                 </div>
//               ))}
//             </div>
//           </Reveal>

//           <div className="flex flex-col gap-14">
//             <motion.div
//               initial="hidden"
//               whileInView="show"
//               viewport={viewportOnce}
//               variants={staggerContainer(0.1)}
//               className="flex flex-col gap-5"
//             >
//               {aboutContent.story.map((para, i) => (
//                 <motion.p key={i} variants={fadeUp} className="text-muted leading-relaxed text-base md:text-lg">
//                   {para}
//                 </motion.p>
//               ))}
//             </motion.div>

//             <div>
//               <Reveal className="text-sm font-semibold tracking-[0.2em] uppercase text-muted mb-6">
//                 Design philosophy
//               </Reveal>
//               <motion.div
//                 initial="hidden"
//                 whileInView="show"
//                 viewport={viewportOnce}
//                 variants={staggerContainer(0.1)}
//                 className="grid sm:grid-cols-3 gap-5"
//               >
//                 {aboutContent.philosophy.map((p) => (
//                   <motion.div key={p.title} variants={fadeUp} className="glass rounded-card p-6 hover:-translate-y-1 transition-transform duration-300">
//                     <h3 className="font-semibold text-sm mb-2">{p.title}</h3>
//                     <p className="text-sm text-muted leading-relaxed">{p.text}</p>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             </div>

//             <div>
//               <Reveal className="text-sm font-semibold tracking-[0.2em] uppercase text-muted mb-6">
//                 Fun facts
//               </Reveal>
//               <motion.ul
//                 initial="hidden"
//                 whileInView="show"
//                 viewport={viewportOnce}
//                 variants={staggerContainer(0.08)}
//                 className="grid sm:grid-cols-2 gap-3"
//               >
//                 {aboutContent.funFacts.map((fact) => (
//                   <motion.li
//                     key={fact}
//                     variants={fadeUp}
//                     className="flex items-start gap-3 text-sm text-muted"
//                   >
//                     <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
//                     {fact}
//                   </motion.li>
//                 ))}
//               </motion.ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }
