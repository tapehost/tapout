export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#features', label: 'Features' },
  { href: '#showcase', label: 'Showcase' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
] as const

export const features = [
  {
    title: 'Release lanes',
    description:
      'Organize work into clear lanes so every asset, copy block, and visual lands in the right place before go-live.',
    icon: 'lanes',
  },
  {
    title: 'Checkpoint reviews',
    description:
      'Structured review steps keep stakeholders aligned without endless threads or last-minute surprises.',
    icon: 'checkpoint',
  },
  {
    title: 'Version clarity',
    description:
      'See what changed between iterations at a glance—no digging through folders or conflicting filenames.',
    icon: 'version',
  },
  {
    title: 'Launch handoff',
    description:
      'Export-ready packages and checklists so the final cut reaches production without friction.',
    icon: 'handoff',
  },
] as const

export const faqItems = [
  {
    id: 'what-is-tapout',
    question: 'What is Tapout?',
    answer:
      'Tapout is a conceptual brand experience built to demonstrate a polished static product site. It represents a workflow mindset: refine, review, and ship with intention.',
  },
  {
    id: 'who-is-it-for',
    question: 'Who is it for?',
    answer:
      'Creative teams, product marketers, and engineering leads who care about presentation quality and want a repeatable path from draft to live.',
  },
  {
    id: 'need-backend',
    question: 'Does this site use a backend?',
    answer:
      'No. Tapout is a fully static front-end. There are no APIs, databases, or server-side rendering—only HTML, CSS, and client-side React after build.',
  },
  {
    id: 'get-started',
    question: 'How do I get started?',
    answer:
      'Browse the sections on this page, then reach out via the contact link if you want to discuss your own release workflow.',
  },
] as const

export const steps = [
  {
    step: '01',
    title: 'Frame the release',
    body: 'Define scope, audience, and the single message your experience must land.',
  },
  {
    step: '02',
    title: 'Shape the surface',
    body: 'Typography, spacing, and motion come together in a cohesive visual system.',
  },
  {
    step: '03',
    title: 'Run checkpoints',
    body: 'Review at fixed gates so feedback stays focused and actionable.',
  },
  {
    step: '04',
    title: 'Tap out',
    body: 'Ship the build, archive the checklist, and move on with confidence.',
  },
] as const