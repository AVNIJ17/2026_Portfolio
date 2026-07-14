import { Link } from 'react-router-dom'
import MagneticButton from './MagneticButton'

const base =
  'inline-flex items-center justify-center gap-2 rounded-tight px-6 py-3.5 text-sm font-semibold transition-transform duration-300 will-change-transform focus-visible:outline-2'

const variants = {
  primary: 'bg-primary text-white hover:brightness-110 shadow-[0_0_0_1px_rgba(139,92,246,0.4),0_8px_30px_-8px_rgba(139,92,246,0.6)]',
  secondary: 'glass text-text hover:border-primary-soft/50',
  ghost: 'text-text hover:text-primary-soft',
}

export default function Button({ children, variant = 'primary', to, href, magnetic = true, className = '', ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`
  const Comp = magnetic ? MagneticButton : 'button'

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={classes}>
        {children}
      </a>
    )
  }
  return (
    <Comp className={classes} {...props}>
      {children}
    </Comp>
  )
}
