# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight:

- **Clients:** pymes and companies in Mexico and, remotely, other countries evaluating whether to hire Joaquín (freelance or through Nuluvo, his studio) for a website, custom software, or automation. They need to understand what he builds, see real projects, and contact him.
- **Recruiters and technical teams:** people screening him for a full-stack role or contract. They need stack, experience, depth of past work, and the CV.

## Product Purpose

Personal portfolio of Joaquín León Quero, full-stack developer and IT management engineer based in Querétaro who works remotely for Mexico and other countries. It shows projects with enough technical context to judge them, offers services, and converts visits into contact (form, email, phone) or a CV download. Success: a visitor knows what he builds and how to hire him within the first viewport, finds a relevant case (challenge, solution, outcomes, support) within seconds, and contacts him (form, WhatsApp) or downloads the CV.

## Positioning

Full-stack developer who combines product delivery (web, backend, deployment) with banking-grade rigor (COBOL/Mainframe at BBVA, QA certification of Base24 EPS and PCI) and AI-assisted automation with human review. Cofounder of Nuluvo, the studio that owns Prizmma (HR SaaS, https://prizmma.app/).

## Operating Context

- Visitors arrive from the CV, LinkedIn, GitHub, or direct outreach; many on mobile.
- `/proyectos` lists every project with a type filter. Project pages (`/proyectos/[slug]`) carry the depth: a short visual story first, then full texts, technical sheet, gallery and confidentiality notes folded under "A detalle".
- Several client projects are confidential: no screenshots of internal apps (NCS portal, L&G System, Zyra core).

## Capabilities and Constraints

- Astro 7 + Tailwind 4 + TypeScript, deployed on Cloudflare Workers; only `/api/contact` is on-demand.
- Projects live in `src/data/projects.ts` (single source). Contact form posts to `/api/contact` (Resend).
- Copy is in Spanish. The CV (`public/CV_Joaquin_Leon_2026_ES.pdf`, Dec 2026) is the source of truth for profile, experience, skills and featured work.
- Must support light and dark themes (user request, Oct 2026). Sulem live URL is `https://sulem-rodriguez-psicoterapia.netlify.app/`. NCS next module (Excel → Word evidence batches) is specified and not yet built.

## Brand Commitments

- Name and mark: "Joaquín León" in the header; the personal JL logo (`public/favicon.svg`) as favicon and share image. The studio is Nuluvo: the same company founded in 2023 as Tridot México, renamed in 2026 for branding reasons.
- Palette (redesign, Dec 2026): white, black and grays, with blue as the single, sparing accent. Dots are the site's signature.
- Typeface currently in use: Onest Variable.
- Real portrait photo (`src/assets/JoaquinPerfil.jpg`).

## Evidence on Hand

- Projects with real data, client logos and screenshots in `src/assets/projects/` and `public/projects/`.
- CV PDF: `public/CV_Joaquin_Leon_2026_ES.pdf`.
- Bank Core technical documentation PDF.
- No testimonials or business metrics are approved for the site; do not invent them. Counts taken from the repos (commits) are allowed when stated as such.

## Product Principles

1. Projects are the proof: put real work ahead of claims.
2. Honest status: mark work in development or confidential plainly.
3. One clear next step for each audience: contact for clients, CV and project depth for recruiters.
4. Readable in both themes and on mobile first.

## Accessibility & Inclusion

WCAG AA contrast in both themes, full keyboard navigation with visible focus, respect for `prefers-reduced-motion` and `prefers-color-scheme`.
