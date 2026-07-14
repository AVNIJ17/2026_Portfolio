import emailjs from '@emailjs/browser'

// All EmailJS identifiers are read from environment variables.
// Copy .env.example to .env and fill in your own EmailJS credentials.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID_OWNER = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_OWNER // sends the message to your inbox
const TEMPLATE_ID_AUTOREPLY = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_AUTOREPLY // confirmation email to the recruiter
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

/**
 * Sends the contact form to the site owner's inbox, then fires an
 * automatic confirmation email back to the sender.
 * Requires two EmailJS templates — see README for setup.
 */
export async function sendContactMessage({ name, email, company, subject, message }) {
  if (!SERVICE_ID || !PUBLIC_KEY || !TEMPLATE_ID_OWNER) {
    throw new Error(
      'EmailJS is not configured yet. Add your VITE_EMAILJS_* values to a .env file — see .env.example.'
    )
  }

  const templateParams = {
    from_name: name,
    from_email: email,
    company: company || 'Not provided',
    subject,
    message,
    to_email: email,
  }

  // 1) Deliver the message to the owner's inbox.
  await emailjs.send(SERVICE_ID, TEMPLATE_ID_OWNER, templateParams, { publicKey: PUBLIC_KEY })

  // 2) Send an automatic confirmation back to the recruiter, if a
  //    second template has been configured.
  if (TEMPLATE_ID_AUTOREPLY) {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID_AUTOREPLY,
      {
        to_name: name,
        to_email: email,
        reply_message:
          'Thank you for reaching out. I have received your message and will get back to you soon.',
      },
      { publicKey: PUBLIC_KEY }
    )
  }
}
