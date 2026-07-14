import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { FiArrowLeft } from 'react-icons/fi'
import { caseStudy } from '@/constants/data'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'

function Block({ eyebrow, title, children }) {
  return (
    <Reveal className="flex flex-col gap-5">
      {eyebrow && <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary-soft">{eyebrow}</span>}
      {title && <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>}
      {children}
    </Reveal>
  )
}

export default function CaseStudy() {
  const cs = caseStudy

  return (
    <article className="pt-32 pb-28">
      <Helmet>
        <title>{cs.title} — Case Study — Avni Jain</title>
        <meta name="description" content={cs.subtitle} />
      </Helmet>

      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <Link to="/#case-study" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary-soft transition-colors mb-8">
            <FiArrowLeft size={15} /> Back to portfolio
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">Product Design Case Study</span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mt-4 mb-4">{cs.title}</h1>
          <p className="text-lg text-muted leading-relaxed max-w-2xl">{cs.subtitle}</p>
        </Reveal>

        <Reveal delay={0.1} className="grid sm:grid-cols-3 gap-4 mt-10">
          {[
            ['Role', cs.role],
            ['Timeline', cs.timeline],
            ['Tools', cs.tools.join(', ')],
          ].map(([label, value]) => (
            <div key={label} className="glass rounded-card p-5">
              <p className="text-xs text-muted mb-1.5">{label}</p>
              <p className="text-sm font-medium leading-snug">{value}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal delay={0.15} className="mx-auto max-w-5xl px-6 mt-14">
        <div className="rounded-hero overflow-hidden glass">
          <img src={cs.cover} alt="" className="w-full max-h-[520px] object-cover" />
        </div>
      </Reveal>

      <div className="mx-auto max-w-3xl px-6 mt-20 flex flex-col gap-20">
        <Block eyebrow="01 · Overview" title="Project overview">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.overview}</p>
        </Block>

        <Block eyebrow="02 · Problem" title="Problem statement">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.problemStatement}</p>
        </Block>

        <Block eyebrow="03 · Business Goals" title="What success looks like">
          <ul className="flex flex-col gap-3">
            {cs.businessGoals.map((g) => (
              <li key={g} className="flex items-start gap-3 text-muted leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /> {g}
              </li>
            ))}
          </ul>
        </Block>

        <Block eyebrow="04 · Research" title="Research & insights">
          <p className="text-muted leading-relaxed mb-4">{cs.research.method}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {cs.research.insights.map((insight) => (
              <div key={insight} className="glass rounded-card p-5 text-sm text-muted leading-relaxed">
                {insight}
              </div>
            ))}
          </div>
        </Block>

        <Block eyebrow="05 · Competitive Analysis" title="Where the market falls short">
          <div className="flex flex-col gap-3">
            {cs.competitiveAnalysis.map((c) => (
              <div key={c.competitor} className="glass rounded-card p-5 grid sm:grid-cols-3 gap-3 items-center">
                <p className="font-semibold text-sm">{c.competitor}</p>
                <p className="text-xs text-success">Strength: {c.strength}</p>
                <p className="text-xs text-accent">Gap: {c.gap}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block eyebrow="06 · User Persona" title={cs.persona.name}>
          <p className="text-sm text-primary-soft mb-4">{cs.persona.role}</p>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-muted mb-3">Goals</p>
              <ul className="flex flex-col gap-2">
                {cs.persona.goals.map((g) => (
                  <li key={g} className="text-sm text-muted leading-relaxed">— {g}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide uppercase text-muted mb-3">Frustrations</p>
              <ul className="flex flex-col gap-2">
                {cs.persona.frustrations.map((f) => (
                  <li key={f} className="text-sm text-muted leading-relaxed">— {f}</li>
                ))}
              </ul>
            </div>
          </div>
        </Block>

        <Block eyebrow="07 · Empathy Map" title="Getting inside the user's head">
          <div className="grid sm:grid-cols-2 gap-4">
            {Object.entries(cs.empathyMap).map(([key, value]) => (
              <div key={key} className="glass rounded-card p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-secondary mb-2">{key}</p>
                <p className="text-sm text-muted leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block eyebrow="08 · Journey Map" title="From trigger to disappointment">
          <div className="flex flex-col gap-3">
            {cs.journeyMap.map((stage, i) => (
              <div key={stage.stage} className="glass rounded-card p-5 flex items-center gap-5">
                <span className="text-xs font-mono text-muted shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{stage.stage}</p>
                  <p className="text-sm text-muted mt-1">{stage.detail}</p>
                </div>
                <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 text-accent shrink-0">
                  {stage.emotion}
                </span>
              </div>
            ))}
          </div>
        </Block>

        <Block eyebrow="09 · Information Architecture" title="Restructuring the app around one task">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.informationArchitecture}</p>
        </Block>

        <Block eyebrow="10 · User Flow" title="From open to checkout">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.userFlow}</p>
        </Block>

        <Block eyebrow="11 · Low-Fidelity Wireframes" title="Testing structure before style">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.wireframes.description}</p>
        </Block>

        <Block eyebrow="12 · High-Fidelity UI" title="From wireframe to interface">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.hiFi.description}</p>
        </Block>

        <Block eyebrow="13 · Component Library" title="Built for reuse across the app">
          <div className="flex flex-wrap gap-3">
            {cs.componentLibrary.map((c) => (
              <span key={c} className="text-xs font-medium px-3 py-1.5 rounded-full glass text-muted">{c}</span>
            ))}
          </div>
        </Block>

        <Block eyebrow="14 · Design System" title="One coherent product, not three features">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.designSystemNotes}</p>
        </Block>

        <Block eyebrow="15 · Accessibility" title="Designed to be usable by everyone">
          <ul className="flex flex-col gap-3">
            {cs.accessibility.map((a) => (
              <li key={a} className="flex items-start gap-3 text-muted leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-success shrink-0" /> {a}
              </li>
            ))}
          </ul>
        </Block>

        <Block eyebrow="16 · Usability Testing" title="Validating the design with real users">
          <p className="text-muted leading-relaxed mb-4">{cs.usabilityTesting.method}</p>
          <ul className="flex flex-col gap-3">
            {cs.usabilityTesting.findings.map((f) => (
              <li key={f} className="flex items-start gap-3 text-muted leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary shrink-0" /> {f}
              </li>
            ))}
          </ul>
        </Block>

        <Block eyebrow="17 · Iterations" title="What changed, and why">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.iterations}</p>
        </Block>

        <Block eyebrow="18 · Final Screens" title="The shipped experience">
          <div className="grid sm:grid-cols-3 gap-4">
            {cs.finalScreens.map((src) => (
              <div key={src} className="rounded-card overflow-hidden glass aspect-[9/16]">
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </Block>

        <Block eyebrow="19 · Reflection" title="What I'd do differently">
          <p className="text-muted leading-relaxed text-base md:text-lg">{cs.reflection}</p>
        </Block>
      </div>

      <div className="mx-auto max-w-3xl px-6 mt-20 pt-10 border-t border-border/60 flex justify-between items-center">
        <Link to="/#case-study" className="text-sm text-muted hover:text-primary-soft transition-colors flex items-center gap-2">
          <FiArrowLeft size={15} /> Back to portfolio
        </Link>
        <Button to="/#contact" variant="ghost">Let's talk</Button>
      </div>
    </article>
  )
}
