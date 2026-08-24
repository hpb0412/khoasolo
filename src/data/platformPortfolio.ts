export const navItems = [
  { label: 'Spawn', href: '#spawn' },
  { label: 'Loadout', href: '#skills' },
  { label: 'Quests', href: '#projects' },
  // { label: 'Campaign', href: '#experience' },
  // { label: 'Logs', href: '#writing' },
  { label: 'Contact', href: '#contact' },
] as const

export const stats = [
  { value: '13+', label: 'years shipping software' },
  { value: 'Full-stack', label: 'frontend, backend, cloud' },
  { value: 'Modernization', label: 'legacy systems, safer migrations' },
  { value: 'Mentorship', label: 'technical decisions and practices' },
] as const

export const values = [
  {
    title: 'Performance is a feature',
    body: 'From bundle budgets to response payload, I treat speed as user experience and engineering quality.',
  },
  {
    title: 'Respect the legacy',
    body: 'Old systems contain business knowledge. I modernize with care, migration paths, and production safety.',
  },
  {
    title: 'Own the platform path',
    body: 'Frontend, backend, CI/CD, cloud, internal libraries, and AI tooling are all part of the same delivery loop.',
  },
] as const

export const skillGroups = [
  {
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Odin'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Vue', 'Solid', 'TanStack', 'Next.js', 'Astro', 'Tailwind', 'CSS Modules'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Fastify', 'Express', 'Hono', 'Drizzle', 'RPCs', 'REST APIs', 'Better-Auth'],
  },
  {
    title: 'Data & Cloud',
    items: ['PostgreSQL', 'NeonDB', 'Docker', 'AWS', 'Linode', 'GitLab CI', 'ArgoCD'],
  },
  {
    title: 'AI-assisted',
    items: ['Codex', 'Pi', 'Cursor', 'Ollama', 'AI SDK'],
  },
] as const

export const projects = [
  {
    title: 'EPD Comparison',
    period: 'May 2026',
    url: 'https://carbon-epd.vercel.app',
    zone: 'AI analysis lab',
    summary:
      'An AI-powered platform that parses Environmental Product Declarations, extracts provenance-backed structured data, and compares products through an interactive interface.',
    stack: ['TypeScript', 'Next.js', 'Python', 'Tailwind', 'Shadcn UI', 'LiteParse', 'LlmParse'],
  },
  {
    title: 'Cost Ctl',
    period: 'Aug 2025',
    url: 'https://costctl.khoasolo.com',
    zone: 'Finance control room',
    summary:
      'A full-stack expense management platform with schema design, Better-Auth flows, RPC APIs, dashboards, Chart.js visualization, and serverless deployment.',
    stack: ['SolidJS', 'TanStack Start', 'Nitro', 'NeonDB', 'Drizzle', 'Chart.js'],
  },
  {
    title: 'Party Scout',
    period: 'Oct 2024',
    url: 'https://party-scout.khoasolo.com',
    zone: 'IndexedDB field map',
    summary:
      'An experimental project exploring local-first browser storage and monorepo workflow with IndexedDB, Nx, React, TanStack Router, and Drizzle ORM.',
    stack: ['React', 'TanStack Router', 'IndexedDB', 'Nx', 'Drizzle'],
  },
] as const

export const experiments = [
  {
    title: 'Chỉ Thuỷ',
    period: 'Mar 2026',
    url: 'https://github.com/hpb0412/chi-thuy',
    zone: 'AI agent workshop',
    summary:
      'An AI coding agent built from scratch using LLM orchestration, workflow automation, tool execution, and a performance-oriented architecture.',
    stack: ['LLM orchestration', 'Tool execution', 'Workflow automation'],
  },
  {
    title: 'Tiny Neural Network',
    period: 'Jul 2024',
    url: 'https://github.com/hpb0412/tnn',
    zone: 'Training chamber',
    summary:
      'A neural network built from scratch to recognize hand-written digits and trained with the MNIST dataset.',
    stack: ['Neural network', 'MNIST', 'From scratch'],
  },
  {
    title: 'Odin-MPC',
    period: 'Jul 2024',
    url: 'https://github.com/hpb0412/odin-mpc',
    zone: 'Parser forge',
    summary:
      'An Odin language binding to orangeduck/mpc, a micro parser combinator library written in C.',
    stack: ['Odin', 'C', 'Parser combinators'],
  },
] as const

export const experience = [
  {
    level: 'Level 03',
    company: 'Tamara Pay',
    role: 'Senior Software Engineer',
    period: 'Jul 2021 — present',
    theme: 'Modern fintech platform',
    stack: ['TypeScript', 'React', 'Next.js', 'Vue', 'Node.js', 'Docker', 'AWS', 'GCP', 'ArgoCD', 'AI SDK'],
    highlights: [
      'Built customer-facing applications optimized for desktop and mobile experiences.',
      'Led modernization initiatives across design systems, rebranding, and tech migration.',
      'Designed campaign management, backend services, APIs, Docker deployment, and modern interfaces.',
      'Created reusable internal libraries for credit input processing, UI components, and IBAN normalization.',
      'Mentored engineers and established engineering best practices.',
    ],
  },
  {
    level: 'Level 02',
    company: 'Zalora',
    role: 'Web Technical Lead',
    period: 'Aug 2017 — Jul 2021',
    theme: 'Scale and performance campaign',
    stack: ['TypeScript', 'React', 'Redux', 'Node.js', 'Elm', 'React Native', 'Docker', 'AWS', 'CircleCI'],
    highlights: [
      'Supported millions of Southeast Asia customers while modernizing architecture and platform stability.',
      'Reduced compile time from 15 to 8 minutes and deployment time from 62 to 36 minutes.',
      'Redesigned catalog architecture, reducing bundle size by 36.7%, requests by 26%, DOM complexity by 25%, and API dependencies by 60%.',
      'Delivered a React Native infinite-feed experience with smooth 60fps performance on iOS and Android.',
      'Partnered with UX to rebuild checkout, reducing bundle size by 40% and contributing to a 40% revenue increase.',
    ],
  },
  {
    level: 'Level 01',
    company: 'LogiGear',
    role: 'Software Developer',
    period: 'Oct 2013 — Apr 2017',
    theme: 'Automation engine foundation',
    stack: ['C/C++', 'C#', 'Java', 'HTML/CSS', 'JavaScript', 'Bash'],
    highlights: [
      'Developed and maintained enterprise test automation frameworks across multiple platforms.',
      'Implemented browser automation, mobile automation, UI recognition, image comparison, and runtime matching features.',
      'Improved framework architecture, platform integrations, Android/iOS automation support, and internal tooling.',
    ],
  },
] as const

export const contacts = [
  { label: 'Email', href: 'mailto:mrkhoadodang@gmail.com', value: 'mrkhoadodang@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/hpb0412', value: 'github.com/hpb0412' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/khoadodang/', value: 'linkedin.com/in/khoadodang' },
] as const
