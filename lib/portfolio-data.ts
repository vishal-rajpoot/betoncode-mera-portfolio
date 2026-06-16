export const profile = {
  name: 'Vishal Rajput',
  role: 'Senior Full-Stack Engineer',
  location: 'Dubai, UAE',
  email: 'vishalrajpoot540@gmail.com',
  phone: '+971 582032958',
  github: 'https://github.com/vishal-rajpoot',
  linkedin: 'https://linkedin.com/in/vishal-rajput-275408160',
  headline: ['Building Scalable Systems', 'for FinTech, iGaming & AI'],
  intro:
    'Senior Full-Stack Engineer architecting high-throughput payment platforms, real-time iGaming and trading systems, and AI-driven automation — deployed on cloud-native infrastructure at scale.',
}

export const metrics = [
  { value: 5, suffix: 'K+', label: 'Requests / sec at peak', sub: 'Concurrent transaction load' },
  { value: 10, suffix: 'K+', label: 'Concurrent users', sub: 'Real-time iGaming & trading' },
  { value: 99.9, suffix: '%', label: 'Uptime sustained', sub: 'AWS · Kubernetes · Docker', decimals: 1 },
  { value: 50, suffix: '%', label: 'Lower API latency', sub: 'Query & endpoint refactors' },
]

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  points: string[]
  tags: string[]
}

export const experiences: Experience[] = [
  {
    company: 'Servio TS',
    role: 'Senior Full-Stack Engineer',
    period: 'Oct 2024 — Present',
    location: 'Dubai, UAE',
    points: [
      'Engineered a payment gateway from scratch, cutting merchant settlement from T+1/T+2 to near real-time T+0 and improving cash flow.',
      'Architected high-throughput transaction-processing and wallet services in Node.js, PostgreSQL & Redis, peaking at ~5K requests/sec.',
      'Built real-time features with WebSockets / Socket.IO for live iGaming and trading, supporting ~10K concurrent users.',
      'Deployed on AWS (EC2, EKS, RDS, Route 53, CloudWatch) with Docker & Kubernetes, sustaining 99.9% uptime.',
      'Implemented event-driven workflows with RabbitMQ / Kafka and reduced backend API latency by ~50%.',
    ],
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'Kafka', 'AWS', 'Kubernetes'],
  },
  {
    company: 'Nstack Softech LLP',
    role: 'Software Developer',
    period: 'Nov 2022 — Oct 2024',
    location: 'Ahmedabad, India',
    points: [
      'Improved API performance by ~75% by redesigning REST endpoints and adding Redis caching.',
      'Automated business workflows, reducing manual intervention by ~40%.',
      'Delivered full-stack features (React, Material UI) and mentored a team of 8 developers on code reviews and Agile delivery.',
      'Built a reusable component library that cut delivery time ~30% on later projects.',
    ],
    tags: ['React', 'Node.js', 'Redis', 'Material UI', 'REST'],
  },
  {
    company: 'Maitretech Solutions',
    role: 'Frontend / Full-Stack Developer',
    period: 'Jul 2022 — Nov 2022',
    location: 'Indore, India',
    points: [
      'Built a healthcare admin panel spanning five modules — Orders, Appointments, Staff, Patients — integrating REST APIs with React for a ~30% dashboard-efficiency gain.',
    ],
    tags: ['React', 'REST APIs', 'Dashboards'],
  },
  {
    company: 'Newton School',
    role: 'Full-Stack Developer (Intern)',
    period: 'Oct 2021 — Jul 2022',
    location: 'Remote, India',
    points: [
      'Built full-stack web apps (HTML, CSS, JavaScript, React) and shipped projects including an e-commerce store and a Breaking Bad Cast Explorer.',
    ],
    tags: ['JavaScript', 'React', 'HTML', 'CSS'],
  },
]

export type SkillGroup = { title: string; items: string[] }

export const skillGroups: SkillGroup[] = [
  { title: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Redux Toolkit + Saga', 'Tailwind CSS', 'Material UI', 'Shadcn'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'WebSockets', 'Microservices', 'JWT / OAuth'] },
  { title: 'Databases & ORMs', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma', 'Sequelize'] },
  { title: 'Cloud & DevOps', items: ['AWS (EC2 · EKS · RDS · S3)', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Nginx', 'Linux'] },
  { title: 'Messaging & Streaming', items: ['RabbitMQ', 'Apache Kafka', 'Socket.IO', 'Event-Driven Architecture'] },
  { title: 'Automation & AI', items: ['n8n', 'LLM Integrations', 'AI Agents', 'Workflow Automation', 'Chatbots'] },
]

export type Project = {
  title: string
  category: string
  description: string
  highlights: string[]
  stack: string[]
  url?: string
  domain?: string
}

export const projects: Project[] = [
  {
    title: 'Quitex Alpha',
    category: 'Trading Platform',
    description:
      'A live trading platform with real-time market data, order execution workflows and sub-second price updates built for high-frequency interactions.',
    highlights: ['Live price streaming via WebSockets', 'Resilient order execution engine', 'Optimized React rendering pipeline'],
    stack: ['Next.js', 'TypeScript', 'WebSockets', 'Redis', 'PostgreSQL'],
    url: 'https://www.quitexalpha.com/',
    domain: 'quitexalpha.com',
  },
  {
    title: 'Mitravarta',
    category: 'Real-Time Chat',
    description:
      'A real-time messaging application with live presence, typing indicators and horizontally scalable message delivery.',
    highlights: ['Socket.IO presence + rooms', 'Redis pub/sub fan-out', 'Delivery & read receipts'],
    stack: ['Node.js', 'Socket.IO', 'Redis', 'MongoDB', 'React'],
    url: 'https://mitravarta.com/',
    domain: 'mitravarta.com',
  },
  {
    title: 'Khel Guru',
    category: 'iGaming Platform',
    description:
      'A real-time iGaming platform handling concurrent players, live game state and fast, reliable wallet settlement under load.',
    highlights: ['Real-time game state via WebSockets', 'Concurrent wallet & settlement service', 'Scalable event-driven backend'],
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'Kafka', 'AWS'],
    url: 'https://www.khel-guru.com/',
    domain: 'khel-guru.com',
  },
  {
    title: 'Payment Gateway & Wallet',
    category: 'FinTech',
    description:
      'A payment gateway built from scratch with near real-time T+0 merchant settlement and high-throughput transaction and wallet services.',
    highlights: ['T+0 merchant settlement', 'Peaked at ~5K requests/sec', 'Event-driven processing with Kafka'],
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Kubernetes'],
  },
]

export const navItems = [
  { label: 'Impact', href: '#impact' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#work' },
  { label: 'Domains', href: '#fintech' },
  { label: 'Infra', href: '#infrastructure' },
]
