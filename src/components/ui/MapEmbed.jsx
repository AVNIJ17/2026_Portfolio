import Reveal from './Reveal'

export default function MapEmbed() {
  return (
    <Reveal delay={0.15} className="rounded-card overflow-hidden glass h-full min-h-[320px]">
      <iframe
        title="Bangalore, Karnataka, India map"
        src="https://www.google.com/maps?q=Bangalore,Karnataka,India&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: 320, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-full w-full"
      />
    </Reveal>
  )
}
