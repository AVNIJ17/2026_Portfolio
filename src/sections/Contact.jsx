import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSend, FiCheck, FiAlertCircle, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import SectionHeading from '@/components/ui/SectionHeading'
import MapEmbed from '@/components/ui/MapEmbed'
import Reveal from '@/components/ui/Reveal'
import { profile } from '@/constants/data'
import { sendContactMessage } from '@/services/emailjs'

const initialValues = { name: '', email: '', company: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required.'
  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Subject is required.'
  if (!values.message.trim()) errors.message = 'Message is required.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('')
  const submittingRef = useRef(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (submittingRef.current) return // prevent duplicate submissions

    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    submittingRef.current = true
    setStatus('sending')
    setErrorMessage('')

    try {
      await sendContactMessage(values)
      setStatus('success')
      setValues(initialValues)
    } catch (err) {
      setStatus('error')
      setErrorMessage(err?.message || 'Something went wrong. Please try again in a moment.')
    } finally {
      submittingRef.current = false
    }
  }

  const fieldClass = (name) =>
    `w-full rounded-tight bg-surface border px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-muted/60 ${
      errors[name] ? 'border-[#f87171] focus:border-[#f87171]' : 'border-border focus:border-primary-soft'
    }`

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
  <SectionHeading
    eyebrow="Contact"
    title="Let's build products people love."
    description="I'm always excited to collaborate on product design, software development, and innovative digital experiences that create real impact."
  />
        <div className="mt-14 grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="glass rounded-card p-7 md:p-9 flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-muted mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={fieldClass('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-xs text-[#f87171] mt-1.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-muted mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={fieldClass('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-xs text-[#f87171] mt-1.5">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-xs font-medium text-muted mb-2">
                  Company <span className="text-muted/60">(optional)</span>
                </label>
                <input
                  id="company"
                  name="company"
                  value={values.company}
                  onChange={handleChange}
                  placeholder="Where you work"
                  className={fieldClass('company')}
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-muted mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className={fieldClass('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" className="text-xs text-[#f87171] mt-1.5">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-muted mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about the role or project..."
                  className={`${fieldClass('message')} resize-none`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="text-xs text-[#f87171] mt-1.5">{errors.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileTap={{ scale: 0.98 }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-tight bg-primary text-white px-6 py-3.5 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === 'sending' ? (
                    <motion.span
                      key="sending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                      />
                      Sending...
                    </motion.span>
                  ) : (
                    <motion.span
                      key="send"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <FiSend size={15} /> Send Message
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 text-sm text-success bg-success/10 rounded-tight px-4 py-3"
                  >
                    <FiCheck size={16} /> Message sent — I'll get back to you soon.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 text-sm text-[#f87171] bg-[#f87171]/10 rounded-tight px-4 py-3"
                  >
                    <FiAlertCircle size={16} /> {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.2} className="glass rounded-card p-7 flex flex-col gap-5">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm hover:text-primary-soft transition-colors">
                <FiMail size={16} className="text-primary-soft shrink-0" /> {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 text-sm hover:text-primary-soft transition-colors">
                <FiPhone size={16} className="text-primary-soft shrink-0" /> {profile.phone}
              </a>
              <span className="flex items-center gap-3 text-sm text-muted">
                <FiMapPin size={16} className="text-primary-soft shrink-0" /> {profile.location}
              </span>
            </Reveal>

            <MapEmbed />
          </div>
        </div>
      </div>
    </section>
  )
}
