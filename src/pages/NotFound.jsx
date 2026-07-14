import { Helmet } from 'react-helmet-async'
import { FiArrowLeft } from 'react-icons/fi'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import AmbientBackground from '@/components/ui/AmbientBackground'

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-32">
      <Helmet>
        <title>Page not found — Avni Jain</title>
      </Helmet>
      <AmbientBackground />
      <Reveal className="relative text-center flex flex-col items-center gap-6 px-6">
        <span className="text-sm font-mono text-primary-soft">404</span>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">This page took a wrong turn.</h1>
        <p className="text-muted max-w-md">
          The page you're looking for doesn't exist, or it moved. Let's get you back to the work that does.
        </p>
        <Button to="/" variant="primary" className="mt-2">
          <FiArrowLeft size={15} /> Back to home
        </Button>
      </Reveal>
    </section>
  )
}
