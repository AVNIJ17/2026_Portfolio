import { FiGithub, FiLinkedin, FiArrowUp, FiMail, FiMapPin } from 'react-icons/fi'
import { SiBehance, SiDribbble } from 'react-icons/si'
import { profile, navLinks } from '@/constants/data'

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  behance: SiBehance,
  // dribbble: SiDribbble,
}

const socialLinks = [
  { label: 'GitHub', url: profile.github, icon: 'github' },
  { label: 'LinkedIn', url: profile.linkedin, icon: 'linkedin' },
  { label: 'Behance', url: profile.behance, icon: 'behance' },
  // { label: 'Dribbble', url: profile.dribbble, icon: 'dribbble' },
]

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border/60 mt-32">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-12">
          <div className="flex flex-col gap-4">
            <a href="#top" className="font-bold text-xl tracking-tight w-fit">
              Avni<span className="text-gradient">.</span>
            </a>
          <p className="text-muted text-sm leading-relaxed max-w-xs">
  Designing meaningful digital products and engineering responsive, accessible interfaces that deliver exceptional user experiences.
</p>
            <div className="flex items-center gap-3 mt-2">
              {socialLinks.map((s) => {
                const Icon = iconMap[s.icon]
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="h-10 w-10 flex items-center justify-center rounded-tight glass text-muted hover:text-primary-soft hover:border-primary-soft/40 transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-muted">Navigate</span>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-muted hover:text-text transition-colors w-fit">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-muted">Get in touch</span>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 text-sm text-muted hover:text-text transition-colors w-fit"
            >
              <FiMail size={15} /> {profile.email}
            </a>
            <span className="flex items-center gap-2 text-sm text-muted">
              <FiMapPin size={15} /> {profile.location}
            </span>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border/60 flex flex-col-reverse md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">© {year} Avni Jain.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-medium text-muted hover:text-primary-soft transition-colors"
            aria-label="Back to top"
          >
            Back to top <FiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
