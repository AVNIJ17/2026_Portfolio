import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import TiltCard from './TiltCard'
import { fadeUp } from '@/animations/variants'

export default function ProjectCard({ project }) {
  return (
    <motion.div variants={fadeUp}>
      <TiltCard className="group">
        <Link
          to={`/work/${project.slug}`}
          className="block rounded-card overflow-hidden glass hover:border-primary-soft/40 transition-colors duration-300"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={project.cover}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
            <div className="absolute top-4 right-4 h-9 w-9 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <FiArrowUpRight size={16} />
            </div>
          </div>
          <div className="p-6">
            <h3 className="font-semibold text-lg mb-1.5 group-hover:text-primary-soft transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed mb-4">{project.tagline}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.slice(0, 3).map((t) => (
                <span key={t} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 text-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  )
}
