import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { FiArrowLeft, FiExternalLink, FiGithub, FiFigma } from 'react-icons/fi'
import { projects } from '@/constants/data'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'

const detailBlocks = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ['goal', 'Goal'],
  ['solution', 'Solution'],
  ['challenges', 'Challenges'],
  ['outcome', 'Outcome'],
  ['lessons', 'Lessons Learned'],
]

function isRealLink(url) {
  return Boolean(url) && !url.startsWith('PLACEHOLDER')
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) return <Navigate to="/404" replace />

  return (
    <article className="pt-32 pb-28">
      <Helmet>
        <title>{project.title} — Avni Jain</title>
        <meta name="description" content={project.tagline} />
      </Helmet>

      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary-soft transition-colors mb-8">
            <FiArrowLeft size={15} /> Back to work
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{project.title}</h1>
          <p className="text-lg text-muted leading-relaxed max-w-2xl">{project.tagline}</p>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-wrap gap-3 mt-6">
          {project.tech.map((t) => (
            <span key={t} className="text-xs font-medium px-3 py-1.5 rounded-full glass text-muted">
              {t}
            </span>
          ))}
        </Reveal>

        <Reveal delay={0.15} className="flex flex-wrap gap-3 mt-8">
          {isRealLink(project.links.demo) ? (
            <Button href={project.links.demo} variant="primary">
              Live Demo <FiExternalLink size={15} />
            </Button>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-tight px-6 py-3.5 text-sm font-semibold glass text-muted cursor-not-allowed">
              Live Demo <span className="text-xs">(placeholder)</span>
            </span>
          )}
          {isRealLink(project.links.github) ? (
            <Button href={project.links.github} variant="secondary">
              <FiGithub size={15} /> GitHub
            </Button>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-tight px-6 py-3.5 text-sm font-semibold glass text-muted cursor-not-allowed">
              <FiGithub size={15} /> GitHub (placeholder)
            </span>
          )}
          {project.links.figma && isRealLink(project.links.figma) && (
            <Button href={project.links.figma} variant="secondary">
              <FiFigma size={15} /> Figma
            </Button>
          )}
        </Reveal>
      </div>

      <Reveal delay={0.2} className="mx-auto max-w-5xl px-6 mt-14">
        <div className="rounded-hero overflow-hidden glass">
          <img src={project.cover} alt="" className="w-full h-full object-cover max-h-[520px]" />
        </div>
      </Reveal>

      <div className="mx-auto max-w-3xl px-6 mt-16 flex flex-col gap-12">
        {detailBlocks.map(([key, label]) => (
          <Reveal key={key}>
            <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-primary-soft mb-4">{label}</h2>
            <p className="text-muted leading-relaxed text-base md:text-lg">{project[key]}</p>
          </Reveal>
        ))}

        <Reveal>
          <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-primary-soft mb-4">Key Features</h2>
          <ul className="flex flex-col gap-3">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-muted leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mx-auto max-w-3xl px-6 mt-20 pt-10 border-t border-border/60 flex justify-between items-center">
        <Link to="/#work" className="text-sm text-muted hover:text-primary-soft transition-colors flex items-center gap-2">
          <FiArrowLeft size={15} /> All projects
        </Link>
        <Button to="/#contact" variant="ghost">Let's talk</Button>
      </div>
    </article>
  )
}
