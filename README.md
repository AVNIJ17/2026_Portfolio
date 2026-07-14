# Avni Jain — Portfolio

A premium, production-quality portfolio for Product Designer / Frontend React Developer roles. Built with React, Vite, Tailwind CSS v4, Framer Motion, GSAP, Lenis smooth scroll, and React Router.

## Quick start

```bash
npm install
npm run dev
```

Open the printed local URL. That's it — the site works immediately with placeholder content already filled in from `src/constants/data.js`.

## Editing content

Everything text-based — name, bio, skills, experience, projects, the featured case study, testimonials — lives in **one file**:

```
src/constants/data.js
```

Change it there and every page updates. Anything still reading "Placeholder" (GitHub URL, live demo links, resume file, professional photo) is safe to replace at any time.

## Contact form (EmailJS) setup

The contact form sends email with [EmailJS](https://www.emailjs.com) — no backend required.

1. Create a free EmailJS account and connect your Gmail account as an Email Service.
2. Create **two** email templates:
   - **Owner template** — delivers the recruiter's message to your inbox. Use variables `{{from_name}}`, `{{from_email}}`, `{{company}}`, `{{subject}}`, `{{message}}`.
   - **Auto-reply template** — sends the confirmation back to the recruiter. Use variables `{{to_name}}`, `{{to_email}}`, `{{reply_message}}`, with the reply-to address set to `{{to_email}}` in the template's "To email" field.
3. Copy `.env.example` to `.env` and fill in:
   ```
   VITE_EMAILJS_SERVICE_ID=...
   VITE_EMAILJS_TEMPLATE_ID_OWNER=...
   VITE_EMAILJS_TEMPLATE_ID_AUTOREPLY=...
   VITE_EMAILJS_PUBLIC_KEY=...
   ```
4. Restart `npm run dev` after adding the `.env` file (Vite only reads env vars on startup).

The form already handles required-field validation, email format validation, a loading spinner, success/error states, a disabled submit button while sending, duplicate-submission prevention, and a form reset on success.

## Replacing placeholders

| Placeholder | Where |
|---|---|
| GitHub / Behance / Dribbble URLs | `src/constants/data.js` → `profile` |
| Resume PDF | `public/resume-placeholder.pdf` (swap the file, keep the name or update `profile.resumeUrl`) |
| Professional photo | `public/avni-photo-placeholder.jpg`, then swap the placeholder block in `src/sections/About.jsx` for an `<img>` |
| Project live demo / GitHub / Figma links | `src/constants/data.js` → `projects[].links` |
| Canonical domain in SEO tags | `index.html`, `src/pages/Home.jsx`, `public/sitemap.xml` (currently `https://avnijain.dev`) |

## Deploying to Firebase Hosting

```bash
npm run build
npm install -g firebase-tools   # if not already installed
firebase login
firebase init hosting           # choose "Use an existing project", public dir: dist, single-page app: Yes
firebase deploy
```

A `firebase.json` is already included (public dir `dist`, SPA rewrites, long-lived cache headers for static assets). Update the project ID in `.firebaserc` before deploying.

## Tech stack

React 19 · Vite · Tailwind CSS v4 · Framer Motion · GSAP · Lenis · React Router · React Icons · EmailJS · React Helmet Async

## Project structure

```
src/
  assets/        static images/icons bundled by Vite
  components/
    layout/       Navbar, Footer
    ui/           Button, Reveal, TiltCard, ProjectCard, MapEmbed, etc.
  sections/        one component per homepage section (Hero, About, Skills, ...)
  pages/           route-level pages (Home, ProjectDetail, CaseStudy, NotFound)
  layouts/         MainLayout (nav + footer + page transitions, via <Outlet />)
  hooks/           useLenis, useReducedMotion
  animations/      shared Framer Motion variants
  constants/       data.js — the single content source of truth
  services/        emailjs.js — EmailJS integration
```

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (Lenis smooth scroll and CSS transitions both disable).
- Visible focus states on every interactive element.
- Semantic headings and landmarks; form fields use associated labels and `aria-invalid` / `aria-describedby` on error.
- Images use `loading="lazy"`; routes are naturally code-split per page by Vite/Rollup.
