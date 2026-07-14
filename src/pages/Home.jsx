import { Helmet } from 'react-helmet-async'
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Skills from '@/sections/Skills'
import Projects from '@/sections/Projects'
import CaseStudyTeaser from '@/sections/CaseStudyTeaser'
import Process from '@/sections/Process'
import Experience from '@/sections/Experience'
import Contact from '@/sections/Contact'
import { profile } from '@/constants/data'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Avni Jain — Frontend Developer & Product Designer</title>
        <meta
          name="description"
          content="Avni Jain is a Frontend Developer transitioning into Product Design, based in Bangalore, India — combining engineering with user-centered design."
        />
        <link rel="canonical" href="https://avnijain.dev/" />
        <meta property="og:title" content="Avni Jain — Frontend Developer & Product Designer" />
        <meta
          property="og:description"
          content="Frontend Developer transitioning into Product Designer. Explore case studies, projects, and get in touch."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://avnijain.dev/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Avni Jain — Frontend Developer & Product Designer" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: profile.name,
            jobTitle: 'Frontend Developer & Product Designer',
            email: profile.email,
            address: profile.location,
            sameAs: [profile.linkedin, profile.github, profile.behance, profile.dribbble],
          })}
        </script>
      </Helmet>

      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      {/* <CaseStudyTeaser /> */}
      <Process />
    
      <Contact />
    </>
  )
}
