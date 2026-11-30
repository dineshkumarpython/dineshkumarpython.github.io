// ============================================================
// PORTFOLIO DATA — Edit this file to update all site content
// ============================================================

export const personal = {
  name: 'Dinesh Kumar',
  firstName: 'Dinesh',
  title: 'Senior Full-Stack Developer',
  tagline: 'Node.js · NestJS · TypeScript · React',
  positioning: 'Senior Web Application Developer · 5+ Years Building Scalable Full-Stack & Frontend Systems',
  headline: 'Architecting fast, resilient web applications from zero to scale.',
  subheadline:
    'Specialised in React, Next.js, Node.js, NestJS & TypeScript — delivering 76% bundle reductions, sub-second LCP, and AI-powered interfaces at production scale.',
  availability: 'Based in Gurugram, India · Open to Remote Senior Roles & Technical Consulting',
  email: 'd.kumar.frontenddev@gmail.com',
  phone: '+91 8168204177',
  github: 'https://github.com/dineshkumarpython',
  linkedin: 'https://linkedin.com/in/dinesh-kumar-vce',
  twitter: '',
  resumeUrl: '/Dinesh_Kumar_Resume.pdf',
  location: 'Gurugram, Haryana, India',
  summary:
    'Senior Full-Stack Developer with 4+ years of experience engineering high-performance web applications, scalable backend microservices, and AI-powered interfaces. Proven track record in frontend architecture, Core Web Vitals optimisation, REST/GraphQL services, LLM API integration with RAG pipelines, and containerised Docker deployments.',
} as const;

export const metrics = [
  { value: '5+',   label: 'Years Production Engineering', mono: true },
  { value: '20+',  label: 'Web Apps & Systems Shipped',   mono: true },
  { value: '93+',  label: 'Lighthouse Scores Achieved',   mono: true },
  { value: '76%',  label: 'Bundle Size Reduction (Max)',  mono: true },
] as const;

export type Pillar = {
  icon: string;
  title: string;
  description: string;
  tags: string[];
};

export const pillars: Pillar[] = [
  {
    icon: 'layers',
    title: 'Full-Stack Web Applications',
    description:
      'End-to-end architecture using React, Next.js, TypeScript, Node.js, NestJS, and modern SQL/NoSQL databases — from greenfield systems to scalable microservices.',
    tags: ['React', 'Next.js', 'Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'MongoDB'],
  },
  {
    icon: 'component',
    title: 'Frontend Architecture & Design Systems',
    description:
      'Component libraries, micro-frontends, state management with Redux Toolkit & Zustand, and accessible UI engineering with WCAG compliance.',
    tags: ['Redux Toolkit', 'Zustand', 'Tailwind CSS', 'WCAG', 'Design Tokens'],
  },
  {
    icon: 'zap',
    title: 'Performance & Core Web Vitals',
    description:
      'Bundle splitting, caching strategies, RSC rendering optimisation, and runtime profiling — cutting LCP by 28% and bundle sizes by 76% in production.',
    tags: ['LCP', 'INP', 'CLS', 'RSC', 'Code Splitting', 'CDN Caching'],
  },
  {
    icon: 'cloud',
    title: 'AI, API Design & CI/CD',
    description:
      'REST/GraphQL APIs with SSR caching, LLM streaming pipelines with RAG architecture, and automated Docker + GitHub Actions deployment workflows.',
    tags: ['GraphQL', 'RAG', 'OpenAI API', 'Docker', 'GitHub Actions', 'SSE'],
  },
];

export type StackCategory = {
  category: string;
  skills: { name: string; level: number }[];  // level 1-5
};

export const techStack: StackCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js',         level: 5 },
      { name: 'Next.js',          level: 5 },
      { name: 'TypeScript',       level: 5 },
      { name: 'JavaScript ES6+',  level: 5 },
      { name: 'Tailwind CSS',     level: 5 },
      { name: 'Redux Toolkit',    level: 4 },
      { name: 'Zustand',          level: 4 },
      { name: 'HTML5 / CSS3',     level: 5 },
    ],
  },
  {
    category: 'Backend & APIs',
    skills: [
      { name: 'Node.js',          level: 5 },
      { name: 'NestJS',           level: 4 },
      { name: 'Python / Django',  level: 4 },
      { name: 'REST APIs',        level: 5 },
      { name: 'GraphQL',          level: 4 },
      { name: 'WebSockets / SSE', level: 4 },
      { name: 'DRF',              level: 4 },
    ],
  },
  {
    category: 'Data & Infrastructure',
    skills: [
      { name: 'PostgreSQL',       level: 4 },
      { name: 'MongoDB',          level: 4 },
      { name: 'Redis',            level: 4 },
      { name: 'MySQL',            level: 4 },
      { name: 'Docker',           level: 4 },
      { name: 'Vector Search',    level: 3 },
      { name: 'RAG Pipelines',    level: 3 },
    ],
  },
  {
    category: 'AI, Testing & Tooling',
    skills: [
      { name: 'OpenAI API',       level: 4 },
      { name: 'LLM Streaming',    level: 4 },
      { name: 'Prompt Eng.',      level: 3 },
      { name: 'Jest',             level: 4 },
      { name: 'Sentry',           level: 4 },
      { name: 'GitHub Actions',   level: 4 },
      { name: 'Git / Linux',      level: 5 },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  role: string;
  domain: 'Full-Stack' | 'Frontend Systems' | 'Performance/Cloud' | 'AI/ML';
  stack: string[];
  problem: string;
  solution: string;
  outcome: string;
  metrics: string[];
  demoUrl: string;
  repoUrl: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: 'video-interview-platform',
    title: 'Real-Time Video Interview & Collaboration Platform',
    role: 'Full-Stack Engineer',
    domain: 'Full-Stack',
    stack: ['React', 'TypeScript', 'Node.js', 'WebRTC', 'WebSockets', 'Docker'],
    problem:
      'Engineering teams needed a low-latency, browser-native interview platform capable of handling 1,000+ concurrent peer sessions without dedicated media servers at scale.',
    solution:
      'Engineered a WebSocket signalling server orchestrating WebRTC mesh topologies for peer-to-peer streams. Containerised the full stack with Docker Compose and implemented ICE candidate optimisation to minimise NAT traversal overhead.',
    outcome:
      'Achieved sub-200 ms average connection handshake latency, supporting 1,000+ concurrent peer sessions with zero media-server infrastructure.',
    metrics: ['1,000+ concurrent sessions', '35% faster handshake', '<200ms p99 latency'],
    demoUrl: 'https://github.com/dinesh-kumar-vce',
    repoUrl: 'https://github.com/dinesh-kumar-vce',
    featured: true,
  },
  {
    id: 'enterprise-ai-dashboard',
    title: 'Enterprise Asset Management & AI Analytics Dashboard',
    role: 'Full-Stack & AI Engineer',
    domain: 'AI/ML',
    stack: ['React', 'Next.js', 'Python', 'Django REST Framework', 'OpenAI API', 'PostgreSQL', 'Redis'],
    problem:
      'An enterprise client needed to query 10,000+ inventory records with natural-language questions and receive context-aware reports — traditional SQL dashboards were too slow and inaccessible to non-technical staff.',
    solution:
      'Built a RAG retrieval pipeline with vector indexing over PostgreSQL. Integrated OpenAI API with streaming SSE responses to the Next.js front end. Redis-cached hot query results to collapse repeated reporting latency.',
    outcome:
      'Reduced reporting query execution time by 60%, enabling non-technical stakeholders to self-serve complex inventory insights in seconds.',
    metrics: ['60% faster queries', '10,000+ records indexed', 'RAG + Vector Search'],
    demoUrl: 'https://github.com/dinesh-kumar-vce',
    repoUrl: 'https://github.com/dinesh-kumar-vce',
    featured: true,
  },
  {
    id: 'insurance-conversion-app',
    title: 'Insurance Checkout & OTP Conversion Application',
    role: 'Senior Frontend Engineer',
    domain: 'Frontend Systems',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'REST APIs', 'JWT', 'CDN'],
    problem:
      'RenewBuy\'s mobile checkout funnel had high drop-off rates due to slow page loads and friction in the OTP authentication step across diverse mobile networks in India.',
    solution:
      'Implemented secure OTP + JWT authentication flows with client-side validation. Applied route-based code splitting, asset compression, and CDN caching to eliminate render-blocking resources. Enforced WCAG accessibility on all multi-step forms.',
    outcome:
      'Drove a 30% increase in targeted checkout conversion and 81% improvement in onboarding completion rates, with 40% faster page load on mobile.',
    metrics: ['+30% checkout conversion', '+81% onboarding completion', '40% faster page load'],
    demoUrl: 'https://renewbuy.com',
    repoUrl: 'https://github.com/dinesh-kumar-vce',
    featured: true,
  },
  {
    id: 'nextjs-rsc-platform',
    title: 'Next.js App Router Platform with RSC Architecture',
    role: 'Senior Software Engineer',
    domain: 'Performance/Cloud',
    stack: ['Next.js App Router', 'React Server Components', 'Redux Toolkit', 'Zustand', 'Tailwind CSS', 'GraphQL'],
    problem:
      'A large-scale Next.js application was shipping excessive client-side JavaScript, causing Largest Contentful Paint failures and poor INP scores, hurting SEO and user retention.',
    solution:
      'Migrated to Next.js App Router with React Server Components, moving static and data-fetching logic server-side. Restructured global state with Redux Toolkit + Zustand to eliminate 40% of redundant renders. Integrated GraphQL with SSR caching and authenticated endpoints.',
    outcome:
      'Cut client JS bundle by 76%, accelerated LCP by 28%, elevated Lighthouse scores to 93+, and reduced end-to-end GraphQL query latency by 70%.',
    metrics: ['76% bundle reduction', '28% LCP improvement', '70% latency reduction', '93+ Lighthouse'],
    demoUrl: 'https://github.com/dinesh-kumar-vce',
    repoUrl: 'https://github.com/dinesh-kumar-vce',
    featured: true,
  },
  {
    id: 'react-data-platform',
    title: 'React Data Processing & Search Platform',
    role: 'Frontend Engineer',
    domain: 'Frontend Systems',
    stack: ['React', 'REST APIs', 'Sentry', 'JavaScript ES6+'],
    problem:
      'A client-side data platform at BluePi Consulting was suffering from slow REST data consumption, sluggish search-to-render flows, and duplicated utility code across a large React codebase.',
    solution:
      'Overhauled REST data consumption patterns with custom hooks and optimistic UI. Restructured async search-to-render state flows and JSON transformations. Refactored shared UI component library, eliminating 45% of duplicate code. Added Sentry observability with performance profiling.',
    outcome:
      'Elevated frontend data-processing efficiency by 75%, shortened response handling time by 80%, and reduced code duplication by 45%.',
    metrics: ['75% efficiency gain', '80% faster search-to-render', '45% less duplicate code'],
    demoUrl: 'https://github.com/dinesh-kumar-vce',
    repoUrl: 'https://github.com/dinesh-kumar-vce',
    featured: false,
  },
];

export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  current: boolean;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    period: 'Sep 2025 – Present',
    role: 'Senior Software Engineer',
    company: 'To The New',
    location: 'Noida, India',
    current: true,
    highlights: [
      'Architected Next.js App Router applications with React Server Components, cutting client JS bundle size by 76% and accelerating LCP by 28%.',
      'Restructured global state flows using Redux Toolkit and Zustand, eliminating 40% of redundant component renders and improving UI responsiveness by 25%.',
      'Engineered Generative AI interfaces with LLM streaming pipelines and context-aware RAG workflows using Python, Django REST Framework, and Server-Sent Events.',
      'Standardised shared Tailwind CSS design tokens across cross-functional teams, boosting feature delivery velocity by 35% and elevating Lighthouse scores to 93+.',
      'Integrated GraphQL services with SSR caching and authenticated API endpoints, reducing end-to-end query latency by 70%.',
    ],
  },
  {
    period: 'Sep 2024 – Sep 2025',
    role: 'Senior Software Engineer',
    company: 'RenewBuy',
    location: 'Gurgaon, India',
    current: false,
    highlights: [
      'Developed mobile-first insurance conversion applications with React, TypeScript, Redux, and REST API integrations, driving a 30% increase in targeted checkout conversion.',
      'Implemented secure OTP and JWT authentication flows, mitigating onboarding friction and increasing completion rates by 81%.',
      'Streamlined mobile page delivery through asset compression, route-based code splitting, and CDN caching, accelerating page load performance by 40%.',
      'Applied WCAG accessibility practices across complex multi-step forms, achieving 90+ Lighthouse accessibility scores.',
    ],
  },
  {
    period: 'May 2023 – Jul 2024',
    role: 'Frontend Engineer',
    company: 'BluePi Consulting',
    location: 'Gurgaon, India',
    current: false,
    highlights: [
      'Overhauled client-side REST data consumption in React applications, elevating frontend data-processing efficiency by 75%.',
      'Restructured asynchronous search-to-render state flows and JSON transformations, shortening response handling time by 80%.',
      'Refactored reusable UI component libraries and core utility modules, eliminating 45% of duplicate code.',
      'Implemented Sentry observability and real-time performance profiling across client applications, improving MTTR.',
    ],
  },
  {
    period: 'Dec 2021 – Apr 2023',
    role: 'Assistant Consultant (Frontend)',
    company: 'Oodles Technologies',
    location: 'Gurgaon, India',
    current: false,
    highlights: [
      'Built scalable single-page web applications using React.js, JavaScript ES6+, Redux Toolkit, HTML5, and CSS3 integrated with RESTful microservices.',
      'Introduced webpack bundle splitting and on-demand feature loading strategies, cutting initial application load time by 50%.',
      'Established peer code review guidelines, automated linting, and formatting standards, lowering production defects by 25%.',
    ],
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  title: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'Dinesh brought a rare combination of deep React expertise and systems thinking. His migration to Next.js App Router cut our bundle by 76% and the LCP improvements were immediately visible in our RUM data — results that most teams only aspire to.',
    author: 'Engineering Lead',
    title: 'Engineering Lead',
    company: 'To The New',
  },
  {
    quote:
      'The checkout conversion lift was remarkable. Dinesh identified the bottlenecks in our authentication funnel and rebuilt the mobile flow from the ground up. Seeing an 81% improvement in onboarding completion in the first sprint was exceptional.',
    author: 'Product Manager',
    title: 'Product Manager',
    company: 'RenewBuy',
  },
  {
    quote:
      'Dinesh does not just write code — he thinks in systems. His observability work with Sentry and the async data flow refactoring transformed our debugging workflow and significantly reduced production incidents.',
    author: 'Technical Architect',
    title: 'Technical Architect',
    company: 'BluePi Consulting',
  },
];

export type FAQ = {
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  {
    question: 'What is your preferred technical stack for new projects?',
    answer:
      'For full-stack projects I reach for Next.js (App Router) + TypeScript on the frontend with NestJS or Django REST Framework on the backend, PostgreSQL/Redis for data, and Docker + GitHub Actions for deployment. For pure frontend work I prefer React + TypeScript + Tailwind CSS with either Redux Toolkit or Zustand depending on state complexity.',
  },
  {
    question: 'How do you approach system design and architectural decisions?',
    answer:
      'I start by understanding traffic patterns, data access patterns, and team constraints before proposing solutions. I favour incremental delivery — shipping a working baseline fast, instrumenting it with observability (Sentry, structured logs), then iterating. I document key trade-offs and ADRs so future engineers understand why decisions were made.',
  },
  {
    question: 'Are you open to fully remote positions?',
    answer:
      'Yes — I am actively seeking senior remote roles. I have experience collaborating async across time zones using Slack, Linear, Notion, and GitHub. I am comfortable with async-first communication and proactively document my work to keep distributed teams aligned.',
  },
  {
    question: 'What is your experience with AI and LLM integrations?',
    answer:
      'I have production experience integrating OpenAI APIs with streaming LLM responses via Server-Sent Events, building RAG pipelines with vector indexing over PostgreSQL, and engineering context-aware retrieval workflows using Django REST Framework and Python. I am well-versed in prompt engineering and cost-optimisation for LLM workloads.',
  },
  {
    question: 'What is your availability and engagement model?',
    answer:
      'I am available immediately for senior full-time remote roles or technical consulting engagements. For consulting I offer sprint-based or retainer models. The best way to reach me is via email at d.kumar.frontenddev@gmail.com or LinkedIn — I typically respond within a few hours.',
  },
];

export const certifications = [
  'Python & Django Full-Stack Web Engineering',
  'Advanced SQL Data Models',
  'Google Foundations of UX Design',
];
