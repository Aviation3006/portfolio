export interface ProjectSpec {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  metric: string;
  deliveryRole: string;
  timeline: string;
  architecture: string[];
  motionCraft: string[];
  stack: string[];
  liveUrl: string;
  liveLabel: string;
  githubUrl: string;
  imageSrc: string;
  imageAlt: string;
}

export interface CapabilityCell {
  index: string;
  title: string;
  specLabel: string;
  description: string;
  detail: string;
}

export interface EngagementModel {
  id: string;
  index: string;
  title: string;
  cadence: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  isPrimary?: boolean;
}

export const SITE_CONFIG = {
  brandName: 'AVI NARAIN',
  brandMarkLabel: 'Avi Narain — White-Label Engineering & Motion Partner',
  statusLabel: 'Available for Q1 overflow',
  email: 'avinarain3006@gmail.com',
  githubUrl: 'https://github.com/Aviation3006',
  linkedinUrl: 'https://www.linkedin.com/in/avi-narain-39ba36441/',
};

export const PROJECTS: ProjectSpec[] = [
  {
    id: 'flagship-microsite',
    index: '01',
    title: 'Atelier Krono',
    subtitle: 'Flagship Interactive Brand Microsite',
    summary:
      'Editorial brand showcase engineered from Figma motion specs into a 60fps GSAP & Motion build with sub-200ms route transitions.',
    tags: ['Motion', 'GSAP', 'Brand-to-Code'],
    metric: '60fps · <180KB JS',
    deliveryRole: 'White-Label Motion & Frontend Lead',
    timeline: '10-Day Sprint',
    architecture: [
      'Modular React + Vite composition decoupling visual chapters from Lenis scroll state so ScrollTrigger timelines never trigger layout thrash.',
      'Figma token pipeline translating grid gutters, type scales, and Bezier easing curves directly into CSS variables and reusable GSAP primitives.',
      'Zero-WebGL kinetic vector backdrop powered by hardware-clipped 2D Canvas, auto-suspending outside the viewport via IntersectionObserver.',
    ],
    motionCraft: [
      'Staggered architectural text masks paired with scrub-linked section pacing and ScrollTrigger.matchMedia() breakpoints for touch devices.',
      'Motion shared-layout transitions (layoutId) across index previews and slide-over specs with instant reduced-motion parity.',
    ],
    stack: ['React', 'TypeScript', 'GSAP ScrollTrigger', 'Motion', 'Lenis', 'Tailwind CSS'],
    liveUrl: 'https://atelier-krono.vercel.app',
    liveLabel: 'Live Site',
    githubUrl: 'https://github.com/Aviation3006/atelier-krono',
    imageSrc: '/images/atelier-krono.png',
    imageAlt: 'Atelier Krono Ref. K-01 interactive chronograph brand microsite hero',
  },
  {
    id: 'swasthyasync',
    index: '02',
    title: 'SwasthyaSync',
    subtitle: 'Multi-Portal Full-Stack Healthcare Platform',
    summary:
      'Three synchronized role portals, 23-language runtime localization, and real-time OPD queue routing built for high-throughput clinic intake.',
    tags: ['3 Role Portals', '23 Languages', 'Real-Time OPD Routing'],
    metric: '3 Portals · 23 Locales',
    deliveryRole: 'Full-Stack Systems Architect',
    timeline: '6-Week Build',
    architecture: [
      'Isolated Patient, Clinician, and Admin/Triage portals backed by strict role-based access control and a shared typed API contract.',
      'Runtime 23-language localization engine with lazy-loaded dictionary chunks and script-safe typography switching without dropping active queue state.',
      'Real-time OPD routing engine recalculating doctor load balancing, triage priority overrides, and live slot updates under concurrent clinic traffic.',
    ],
    motionCraft: [
      'Optimistic queue row reordering via Motion layout transitions so intake staff track live priority shifts without visual disorientation.',
      'High-contrast diagnostic hierarchy and full keyboard focus flow engineered for desktop triage stations and low-bandwidth mobile devices.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL', 'i18n Engine'],
    liveUrl: 'https://swasthyasync-dusky.vercel.app/login',
    liveLabel: 'Live Portal',
    githubUrl: 'https://github.com/Aviation3006/swasthyasync',
    imageSrc: '/images/swasthyasync.png',
    imageAlt: 'SwasthyaSync multi-portal healthcare platform login screen',
  },
  {
    id: 'logicguard',
    index: '03',
    title: 'LogicGuard',
    subtitle: 'Two-Stage AI & AST Security Pipeline',
    summary:
      'Deterministic Tree-sitter AST scanning paired with bounded-context LLM triage, packaged as an automated GitHub Action PR gate.',
    tags: ['Tree-sitter', 'LLM Triage', 'GitHub Action'],
    metric: '2-Stage Filter · SARIF Gate',
    deliveryRole: 'Security Tooling & Pipeline Engineer',
    timeline: '3-Week Build',
    architecture: [
      'Stage 1 deterministic Tree-sitter AST traversal isolates sinks, auth boundaries, and untrusted input paths across multi-file diffs in milliseconds.',
      'Stage 2 bounded-context LLM triage verifies reachability and business-logic flaws using extracted AST slices rather than noisy raw repo dumps.',
      'Packaged as a drop-in GitHub Action emitting line-accurate PR review annotations and SARIF output for automated CI merge policies.',
    ],
    motionCraft: [
      'Zero-noise diagnostic UI mapping raw AST node paths directly to verified remediation patches without wall-of-text alert fatigue.',
      'Deterministic severity taxonomy with instant keyboard triage across flagged pull request hunks.',
    ],
    stack: ['TypeScript', 'Tree-sitter', 'LLM Triage', 'GitHub Actions', 'SARIF', 'Node.js'],
    liveUrl: 'https://logicguard.me',
    liveLabel: 'Live Platform',
    githubUrl: 'https://github.com/Aviation3006/logicguard.me',
    imageSrc: '/images/logicguard.png',
    imageAlt: 'LogicGuard two-stage Tree-sitter AST and LLM security pipeline hero',
  },
];

export const AGENCY_CAPABILITIES: CapabilityCell[] = [
  {
    index: '01',
    title: 'White-Label & NDA',
    specLabel: 'SILENT PARTNER',
    description:
      'Plug straight into your agency Slack, Linear, or Notion under a mutual NDA and your studio domain.',
    detail: 'Unbranded repos / Client-ready commits / Zero ego',
  },
  {
    index: '02',
    title: '1:1 Figma-to-Code Motion',
    specLabel: 'PIXEL + TIMING',
    description:
      'Custom GSAP ScrollTrigger timelines, Motion layout physics, and Lenis pacing engineered to match your exact motion direction.',
    detail: '60fps mobile / Reduced-motion safe / Zero layout shift',
  },
  {
    index: '03',
    title: 'Full-Stack & AI Overflow',
    specLabel: 'BEYOND NO-CODE',
    description:
      'Multi-role portals, real-time queues, custom auth, and production LLM pipelines when Webflow hits its ceiling.',
    detail: 'TypeScript end-to-end / APIs / AST & LLM systems',
  },
  {
    index: '04',
    title: '48-Hour Vercel Staging Loops',
    specLabel: 'ASYNC CADENCE',
    description:
      'First live Vercel preview link within 48 hours of kickoff, followed by tight daily staging iterations for art directors.',
    detail: 'Live browser QA / Zero guesswork / Fast sign-off',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'single-project',
    index: 'OPTION 01',
    title: 'Single Project Build',
    cadence: 'One-Time Project',
    summary:
      'Send over your Figma file or idea. I build the website, web app, or AI feature and hand it over ready to launch.',
    deliverables: [
      'Built cleanly from your Figma design or brief',
      'Smooth animations that run fast on phones and desktop',
      'Live preview link within 48 hours to track progress',
      'Full source code and live deployment handled for you',
    ],
    ctaLabel: 'Start a Project',
    isPrimary: true,
  },
  {
    id: 'ongoing-partner',
    index: 'OPTION 02',
    title: 'Ongoing Build Partner',
    cadence: 'For Agencies & Studios',
    summary:
      "Need reliable dev help across multiple client projects? Bring me in whenever your studio's workload picks up.",
    deliverables: [
      '100% white-label work behind your brand (NDA friendly)',
      'Direct, async updates via Slack, WhatsApp, or email',
      'Landing pages, custom web apps, and AI tools on demand',
      'Full mobile and desktop checks before every launch',
    ],
    ctaLabel: 'Work Together',
    isPrimary: false,
  },
];
