export interface StackItem {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  stackSummary: string;
  period: string;
  isCurrent: boolean;
  bullets: string[];
}

export type ProjectCategory = 'all' | 'fintech' | 'ecommerce' | 'saas';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  badgeColor: 'lime' | 'mint' | 'yellow';
  scopeLabel: string;
  title: string;
  shortDescription: string;
  stackSummary: string;
  modalTag: string;
  modalDescription: string;
  highlights: string[];
  modalStack: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  isLatest: boolean;
}

export const NAV_LINKS = [
  { href: '#stack', label: 'STACK' },
  { href: '#experience', label: 'EXPERIENCE' },
  { href: '#work', label: 'WORK' },
  { href: '#education', label: 'EDUCATION' },
] as const;

export const STACK_ITEMS: StackItem[] = [
  {
    index: '01',
    title: 'BACKEND & APIS',
    description:
      'Multi-tenant architectures, secure REST APIs, real-time WebSockets, webhooks, and MVC systems.',
    skills: [
      'PHP',
      'LARAVEL',
      'NODE.JS',
      'PYTHON',
      'REST APIS',
      'WEBSOCKETS',
      'WEBHOOKS',
    ],
  },
  {
    index: '02',
    title: 'FRONTEND & UI',
    description:
      'SEO-ready storefronts, role-based dashboards, Inertia.js apps, and responsive TailwindCSS interfaces.',
    skills: [
      'REACT.JS',
      'NEXT.JS',
      'INERTIA.JS',
      'TAILWINDCSS',
      'JAVASCRIPT',
      'REACT NATIVE',
    ],
  },
  {
    index: '03',
    title: 'DATABASES & SERVER OPS',
    description:
      'Schema design, query optimization under heavy traffic, Linux administration, and AI-assisted workflows.',
    skills: [
      'MYSQL',
      'MARIADB',
      'LINUX / UBUNTU',
      'NGINX / APACHE',
      'CLOUDFLARE',
      'GIT',
    ],
  },
  {
    index: '04',
    title: 'PAYMENTS & INTEGRATIONS',
    description:
      'End-to-end checkout gateways, logistics webhooks, OAuth/SSO, and on-page SEO.',
    skills: [
      'RAZORPAY',
      'STRIPE',
      'PAYPAL',
      'PAYTM / PHONEPE',
      'SHIPROCKET',
      'OAUTH / SSO',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'hpyallgo',
    role: 'Lead Software Developer',
    company: 'HpyAllGo, Bikaner',
    stackSummary: 'Laravel · PHP · React.js · Inertia.js · TailwindCSS · MySQL',
    period: 'AUG 2025 — PRESENT',
    isCurrent: true,
    bullets: [
      'Built a multi-tenant SaaS platform helping banks manage loan recovery and HR in one unified workspace.',
      'Authored full SRS requirements and engineered an isolated, high-speed multi-client database architecture.',
      'Automated lead assignment, field agent tracking, and official document generation with Hindi font support.',
      'Collaborated directly with client management and stakeholders to align technical architecture with business goals.',
    ],
  },
  {
    id: 'dunesfactory',
    role: 'Project Lead & Software Developer',
    company: 'DunesFactory Pvt. Ltd.',
    stackSummary: 'Laravel · REST APIs · WebSockets · Payment Gateways · MySQL',
    period: 'MAY 2022 — AUG 2025',
    isCurrent: false,
    bullets: [
      'Led a technical team to engineer and ship large-scale Laravel web applications on schedule.',
      'Designed a multi-tenant unified codebase powering multiple websites, cutting maintenance overhead.',
      'Built secure REST APIs syncing web apps, mobile apps, and admin portals; optimized queries for heavy traffic.',
      'Integrated Paytm, PayPal, Stripe, and Razorpay checkouts; built WebSocket real-time chat, file sharing, and cross-device image annotation.',
    ],
  },
  {
    id: 'neologics',
    role: 'Software Developer',
    company: 'Neologics Resources Pvt. Ltd.',
    stackSummary: 'Full-Stack UI · Backend · MySQL · Click-to-Call',
    period: 'JAN 2022 — APR 2022',
    isCurrent: false,
    bullets: [
      'Built an end-to-end loan management system covering customer onboarding, approval workflows, EMI tracking, and payment histories.',
      'Developed role-based dashboards and integrated in-app click-to-call communication across UI, backend, and MySQL.',
    ],
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'ALL (6)' },
  { id: 'fintech', label: 'FINTECH & CRM' },
  { id: 'ecommerce', label: 'E-COMMERCE' },
  { id: 'saas', label: 'ENTERPRISE SAAS' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bank-lead',
    category: 'fintech',
    categoryLabel: 'FINTECH & CRM',
    badgeColor: 'lime',
    scopeLabel: 'MULTI-BRANCH',
    title: 'Bank Lead Management System',
    shortDescription:
      'Multi-branch platform for bank teams to track, assign, and manage customer leads with granular role-based access (Bank & Regional Managers), REST APIs, and webhook lead synchronization.',
    stackSummary: 'Laravel · React.js · MySQL · Webhooks',
    modalTag: 'FINTECH & CRM · MULTI-BRANCH',
    modalDescription:
      'Multi-branch platform for bank teams to track, assign, and manage customer leads with granular role-based access.',
    highlights: [
      'Role-based access controls for Bank Managers and Regional Managers.',
      'REST APIs and webhook integrations for lead synchronization and visitor source tracking.',
      'Branch-level performance analytics dashboards.',
    ],
    modalStack: 'STACK: LARAVEL · PHP · REACT.JS · MYSQL · REST APIS · WEBHOOKS',
  },
  {
    id: 'loan-app',
    category: 'fintech',
    categoryLabel: 'FINTECH & CRM',
    badgeColor: 'mint',
    scopeLabel: 'REAL-TIME',
    title: 'Loan Management Application',
    shortDescription:
      'End-to-end system for customer onboarding, loan approval, and monthly EMI tracking with real-time WebSocket updates, role-specific dashboards, and in-app click-to-call.',
    stackSummary: 'Laravel · React.js · WebSockets · MySQL',
    modalTag: 'FINTECH & CRM · REAL-TIME',
    modalDescription:
      'End-to-end loan lifecycle platform covering onboarding, approval workflows, and monthly EMI tracking.',
    highlights: [
      'Real-time WebSocket updates across approval stages and payment histories.',
      'Role-specific dashboards for admins, agents, and customers.',
      'Integrated in-app click-to-call communication.',
    ],
    modalStack: 'STACK: LARAVEL · REACT.JS · MYSQL · WEBSOCKETS · REST APIS',
  },
  {
    id: 'bitebasket',
    category: 'ecommerce',
    categoryLabel: 'E-COMMERCE',
    badgeColor: 'yellow',
    scopeLabel: 'INDEPENDENT',
    title: 'biteBasket (Online Store)',
    shortDescription:
      'Engineered and maintained a food e-commerce store featuring an SEO-friendly Next.js storefront, integrated online checkout, and automated Shiprocket shipping & tracking webhooks.',
    stackSummary: 'Next.js · React · Laravel · Shiprocket',
    modalTag: 'E-COMMERCE · INDEPENDENT PROJECT',
    modalDescription:
      'Full-stack e-commerce store for food products built for high organic search visibility and automated fulfillment.',
    highlights: [
      'SEO-friendly Next.js storefront with fast product discovery and checkout.',
      'Automated Shiprocket shipping and real-time tracking webhooks.',
      'Integrated payment gateway flows.',
    ],
    modalStack: 'STACK: NEXT.JS · REACT.JS · LARAVEL · MYSQL · SHIPROCKET API · SEO',
  },
  {
    id: 'loan-recovery',
    category: 'fintech',
    categoryLabel: 'FINTECH & CRM',
    badgeColor: 'lime',
    scopeLabel: 'MULTI-CLIENT',
    title: 'Loan Recovery Platform',
    shortDescription:
      'Designed isolated multi-client database schemas, user management workflows, and real-time field tracking APIs for a specialized bank loan recovery platform.',
    stackSummary: 'Laravel · React.js · MySQL · REST APIs',
    modalTag: 'FINTECH & CRM · MULTI-CLIENT',
    modalDescription:
      'Specialized multi-tenant loan recovery platform with strict client data isolation and field operations tracking.',
    highlights: [
      'Multi-client database schemas keeping each bank client isolated and fast.',
      'Automated lead assignment and field agent tracking APIs.',
      'Official document generation with Hindi font support.',
    ],
    modalStack: 'STACK: LARAVEL · REACT.JS · MYSQL · REST APIS',
  },
  {
    id: 'multi-website',
    category: 'ecommerce',
    categoryLabel: 'E-COMMERCE',
    badgeColor: 'yellow',
    scopeLabel: 'UNIFIED CODEBASE',
    title: 'Multi-Website Storefront Engine',
    shortDescription:
      'Architected a multi-tenant system managing multiple e-commerce storefronts from a single codebase, integrating online payment gateways and real-time WebSocket chat.',
    stackSummary: 'Laravel · React.js · WebSockets · Payments',
    modalTag: 'E-COMMERCE · UNIFIED CODEBASE',
    modalDescription:
      'Multi-tenant architecture powering multiple e-commerce storefronts from one unified Laravel + React codebase.',
    highlights: [
      'Reduced maintenance overhead by consolidating multiple stores into one codebase.',
      'Integrated Paytm, PayPal, Stripe, and Razorpay checkouts.',
      'Real-time WebSocket customer chat and file sharing.',
    ],
    modalStack: 'STACK: LARAVEL · REACT.JS · MYSQL · WEBSOCKETS · PAYMENT GATEWAYS',
  },
  {
    id: 'hrm-system',
    category: 'saas',
    categoryLabel: 'ENTERPRISE SAAS',
    badgeColor: 'mint',
    scopeLabel: 'WEB + MOBILE',
    title: 'HRM & Geofenced Attendance System',
    shortDescription:
      'Full HRM suite featuring geo-location boundary attendance, offline & background employee visitor tracking, automated salary calculation, payslip generation, and leave regularization.',
    stackSummary: 'Laravel · React.js · React Native · MySQL',
    modalTag: 'ENTERPRISE SAAS · WEB + MOBILE',
    modalDescription:
      'Comprehensive Human Resource Management system supporting web portals and React Native mobile field apps.',
    highlights: [
      'Geo-location boundary (geofenced) attendance and offline/background visitor tracking.',
      'Automated salary calculation, payslip generation, and leave regularization.',
      'Synchronized across web and mobile via REST APIs.',
    ],
    modalStack: 'STACK: LARAVEL · REACT.JS · REACT NATIVE · MYSQL · REST APIS',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'msc',
    degree: 'M.Sc. Computer Science',
    institution: 'NSP College, MGSU, Bikaner',
    year: '2022',
    isLatest: true,
  },
  {
    id: 'bcom',
    degree: 'Bachelor of Commerce',
    institution: 'NSP College, MGSU, Bikaner',
    year: '2020',
    isLatest: false,
  },
];

export const CONTACT_INFO = {
  email: 'sourabhjingar.sd@gmail.com',
  phone: '+91 7073 751663',
  phoneHref: 'tel:+917073751663',
  linkedin: 'https://www.linkedin.com/in/sourabh-jingar/',
  github: 'https://github.com/sourabhjeengar',
} as const;
