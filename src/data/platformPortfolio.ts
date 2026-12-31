export const profile = {
  role: 'Senior Frontend Engineer',
  title: 'Khoa Do — Senior Frontend Engineer | Node.js Full-Stack Development',
  description:
    'Senior Frontend Engineer with 13+ years in software engineering, specializing in frontend architecture, platform modernization, and technical leadership in fintech and e-commerce. React, TypeScript, and Node.js full-stack delivery.',
  introduction:
    'I build React and TypeScript frontends, modernize platforms, and guide technical decisions in fintech and e-commerce—with Node.js for full-stack delivery.',
  yearsExperience: '13+',
} as const

export const navItems = [
  { label: 'Approach', href: '#about' },
  { label: 'Toolkit', href: '#skills' },
  { label: 'Work', href: '#experience', aliases: ['projects'] },
  { label: 'Contact', href: '#contact' },
] as const

export const stats = [
  { value: '13+', label: 'years shipping software' },
  { value: 'Frontend', label: 'React, TypeScript, Node.js delivery' },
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
    body: 'Frontend architecture, shared components, APIs, CI/CD, and production support all shape the same user experience.',
  },
] as const

export const skillGroups = [
  {
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Vue.js', 'TanStack Query', 'Redux', 'Zustand', 'Tailwind CSS'],
  },
  {
    title: 'Backend & data',
    items: ['Node.js', 'NestJS', 'REST APIs', 'GraphQL', 'oRPC', 'PostgreSQL', 'Drizzle ORM'],
  },
  {
    title: 'Testing & delivery',
    items: ['Vitest', 'Vite', 'Docker', 'CI/CD', 'CircleCI', 'GitLab CI', 'Argo CD'],
  },
  {
    title: 'Cloud',
    items: ['AWS', 'GCP'],
  },
] as const

export const experimentTools = ['Odin', 'Codex', 'Pi', 'Cursor', 'Ollama', 'AI SDK'] as const

export const projects = [
  {
    title: 'EPD Comparison',
    status: 'active',
    url: 'https://carbon-epd.vercel.app',
    category: 'Environmental data / AI',
    summary:
      'Making environmental product data comparable. Parse EPDs, trace the source of each value, and compare embodied carbon across the full lifecycle.',
    stack: ['TypeScript', 'Next.js', 'Python', 'Tailwind', 'Shadcn UI', 'LiteParse', 'LlmParse'],
  },
  {
    title: 'Cost Ctl',
    status: 'archived',
    summary:
      'Finance tracking for small businesses, with expense management and dashboards. Built end to end, from database schema and authentication to RPC APIs.',
    stack: ['SolidJS', 'TanStack Start', 'Nitro', 'NeonDB', 'Drizzle', 'Better-Auth', 'Chart.js'],
  },
  {
    title: 'Party Scout',
    status: 'archived',
    summary:
      'A venue-scouting experiment focused on local-first browser storage with IndexedDB and a TypeScript monorepo.',
    stack: ['React', 'TanStack Router', 'IndexedDB', 'Nx', 'Drizzle'],
  },
] as const

export const experiments = [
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
  {
    title: 'Chỉ Thuỷ',
    period: 'Mar 2026',
    url: 'https://github.com/hpb0412/chi-thuy',
    zone: 'AI agent workshop',
    summary:
      'An AI coding agent built from scratch using LLM orchestration, workflow automation, tool execution, and a performance-oriented architecture.',
    stack: ['LLM orchestration', 'Tool execution', 'Workflow automation'],
  },
] as const

export const experience = [
  {
    company: 'Tamara Pay',
    role: 'Senior Software Engineer',
    period: 'Jul 2021 — Jun 2026',
    summary:
      'Frontend architecture and platform modernization in fintech. Onboarded and mentored 4 to 5 engineers, collaborating with teams across Europe, the Middle East, and Asia.',
    highlights: [
      {
        title: 'Rebranding across three products',
        body: 'Led frontend rebranding for user profile, checkout, and partner portal. Reusing components and lessons from earlier rollouts shortened delivery from 6 to 4, then 3 months.',
      },
      {
        title: 'Admin migration and architecture evaluation',
        body: 'Independently planned, delivered, and documented the Vue 2 to Vue 3 admin migration in 4 months. Evaluated 6 micro-frontend prototypes and validated a build-time alternative adopted across Checkout, Admin, and Partner.',
      },
      {
        title: 'A campaign platform in two weeks',
        body: 'Designed and delivered a subvention campaign platform with a backend engineer, an external integration engineer, and a designer. Built with Next.js, oRPC, and TanStack Query; deployed to Google Cloud.',
      },
    ],
    details: [
      'Identified compatibility and maintenance risks with Next.js Module Federation. Designed Admin as domain-specific applications with separate repositories and deployments, behind a single path-routed entry point.',
      'Built shared UI components and libraries for credit input processing and IBAN normalization across 4+ fintech applications.',
      'Proposed engineering standards through RFCs and technical design documents, and contributed to architecture reviews.',
    ],
  },
  {
    company: 'Zalora',
    role: 'Web Technical Lead',
    period: 'Aug 2017 — Jul 2021',
    summary:
      'Led 7 mid-level and senior engineers supporting an e-commerce platform across 6 Asian markets, including production support during the 11.11 and 12.12 shopping campaigns.',
    highlights: [
      {
        title: 'Catalog redesign',
        body: 'Replaced legacy rendering with a client-side application and separate backend services. Reduced bundle size by 36.7%, requests by 26%, DOM complexity by 25%, and API dependencies by 60%.',
      },
      {
        title: 'CI/CD and production delivery',
        body: 'Modernized CI/CD with Docker and CircleCI. Compile time fell from 15 to 8 minutes, deployment from 62 to 36, and rollback from 21 to 15. Infrastructure resource use dropped by up to 40%.',
      },
      {
        title: 'Checkout redesign with UX',
        body: 'Partnered with UX to rebuild checkout, reducing bundle size by 40% and contributing to a 40% increase in revenue.',
      },
    ],
    details: [
      'Delivered a React Native infinite feed for iOS and Android from concept to production in 6 months, achieving 60 frames per second.',
    ],
  },
  {
    company: 'LogiGear',
    role: 'Software Developer',
    period: 'Oct 2013 — Apr 2017',
    summary:
      'Developed enterprise test automation features for TestArchitect and TestArchitect for Visual Studio across desktop, web, and mobile.',
    highlights: [
      {
        title: 'Test automation across platforms',
        body: 'Built browser automation, XPath-based element identification, UI recognition, and image comparison. Contributed to framework architecture, Android automation support, and iOS coordinate mapping.',
      },
    ],
    details: [],
  },
] as const

export const contacts = [
  { label: 'Email', href: 'mailto:mrkhoadodang@gmail.com', value: 'mrkhoadodang@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/hpb0412', value: 'github.com/hpb0412' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/khoadodang/', value: 'linkedin.com/in/khoadodang' },
] as const
