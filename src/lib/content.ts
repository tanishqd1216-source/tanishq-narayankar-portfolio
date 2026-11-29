export const profile = {
  name: "Tanishq Narayankar",
  shortName: "Tanishq",
  degree: "B.Tech, Mechanical Engineering",
  school: "IIT Bombay",
  classYear: "Class of 2027",
  location: "IIT Bombay",
  email: "23B2239@iitb.ac.in",
  phone: "+91 9552443385",
  phoneHref: "tel:+919552443385",
  whatsapp: "https://wa.me/919552443385",
  resume: "/Tanishq_1Pg_Product.pdf",
  github: "https://github.com/tanishqd1216-source",
  githubHandle: "tanishqd1216-source",
  linkedin: "https://www.linkedin.com/in/tanishq-narayankar-5a9688338/",
  portraitSrc: "/tanishq-portrait.jpg",
  portraitFaceSrc: "/tanishq-avatar.jpg",
  availability: "Open to Product & Growth roles.",
};

export const nav = [
  { href: "/#work", id: "work", label: "Experience" },
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;

export type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ResultTable = {
  caption: string;
  columns: string[];
  rows: { cells: string[]; emphasis?: boolean }[];
};

export type Writeup = {
  slug: string;
  title: string;
  meta: string;
  summary: string;
  skills: string[];
  href: string;
  back: string;
  links: { label: string; href: string; home?: boolean }[];
  sections: Section[];
  table?: ResultTable;
  note?: string;
};

export const roles: Writeup[] = [
  {
    slug: "vetic",
    title: "Product & Growth Intern",
    meta: "Vetic, June 2026 to August 2026",
    summary:
      "Defined requirements for and shipped clinic CX dashboards, mined 2,000+ transcripts to optimize AI voice agents, and built low-latency calling pipelines.",
    skills: ["LiveKit", "Twilio", "Exotel", "FastAPI", "STT/TTS Pipelines", "Zod", "PostgreSQL"],
    href: "/work/vetic",
    back: "/#work",
    links: [],
    sections: [
      {
        heading: "CX operations & dashboards",
        bullets: [
          "Worked with cross-functional ops and engineering teams across 6 clinics to define requirements for and ship an Experience Manager CX dashboard, replacing manual spreadsheet reviews.",
          "Tracked key operational KPIs (appointment volume, sentiment, SOP compliance, escalations), cutting weekly QA review time by 80%.",
        ],
      },
      {
        heading: "AI voice agent product discovery",
        bullets: [
          "Mined 2,000+ historical call transcripts for Vetic's AI voice agent to build a comprehensive FAQ, call-flow scripts, and a 40+ category escalation taxonomy.",
          "Improved agent resolution accuracy from 75% to 95% through encoded business rules, guardrails, and fallback handling for edge cases.",
        ],
      },
      {
        heading: "Real-time voice engineering",
        bullets: [
          "Built an end-to-end voice-agent calling pipeline (STT → LLM → TTS) with a Twilio-to-LiveKit calling engine achieving ~1.0s average round-trip latency, tested across 300+ live calls and cutting manual review time by 90%.",
          "Developed a real-time transcription bridge connecting Exotel's live call audio streaming API, achieving sub-100ms latency and 99% speaker-labeling accuracy while processing 100+ calls/day in production.",
        ],
      },
    ],
    note: "Public summary of internship deliverables and technical contributions at Vetic.",
  },
  {
    slug: "gradpipe",
    title: "Founder's Office Intern (Product & Growth)",
    meta: "GradPipe, May 2025 to July 2025",
    summary:
      "Ran user research for AST-level code analysis engines, scaled nationwide talent distribution past 1,400+ engineers, and built citation-grounded RAG pipelines.",
    skills: ["Product Strategy", "User Research", "RAG", "Pinecone", "all-mpnet-base-v2", "GTM"],
    href: "/work/gradpipe",
    back: "/#work",
    links: [],
    sections: [
      {
        heading: "User research & product roadmap",
        bullets: [
          "Ran user research with 50+ beta users testing GradPipe's AST-level GitHub-analysis engine.",
          "Synthesized user feedback to prioritize the roadmap and bug fixes ahead of the platform's public launch and onboarding rollout.",
        ],
      },
      {
        heading: "Distribution & growth",
        bullets: [
          "Recruited and managed 30+ student partners nationwide to scale the College Connect Partner Programme, growing the ranked builder network past 1,400+ engineers across partner colleges.",
          "Executed go-to-market and growth strategies informed by 10+ competitor talent platforms, supporting user acquisition as GradPipe scaled toward $50K+ MRR within its first month of going live.",
        ],
      },
      {
        heading: "Retrieval pipeline",
        bullets: [
          "Built a RAG pipeline over 2,100+ YouTube transcripts using Pinecone and all-mpnet-base-v2.",
          "Implemented metadata-aware retrieval, chunk attribution, and source-linked citations for grounded, reliable answers.",
        ],
      },
    ],
  },
];

export const projects: Writeup[] = [
  {
    slug: "voice-agent-dashboard",
    title: "Voice Agent Dashboard & Persistence Layer",
    meta: "Telemetry, timeline analytics, and role-scoped persistence for LiveKit voice agents",
    summary:
      "An Express + Prisma ingestion API capturing live call, turn, and event data without modifying agent logic, paired with an ERP-style role-scoped Next.js analytics dashboard.",
    skills: ["TypeScript", "Express", "Prisma", "Next.js", "PostgreSQL", "LiveKit", "Zod"],
    href: "/projects/voice-agent-dashboard",
    back: "/#projects",
    links: [{ label: "GitHub", href: "https://github.com/tanishqd1216-source/ai-call-agent", home: true }],
    sections: [
      {
        heading: "Architecture & event ingestion",
        bullets: [
          "Built an Express + Prisma ingestion API (/api/events) capturing call, turn, and event data from inbound and outbound LiveKit voice agents without modifying agent logic.",
          "Exposed filterable history, detail, and telemetry stats endpoints validated via strict Zod schemas on every route.",
        ],
      },
      {
        heading: "Dashboard & role-scoped auth",
        bullets: [
          "Shipped a Next.js (App Router) dashboard featuring call-history tables, per-call turn/event timelines, and key performance indicators.",
          "Engineered an ERP-style auth flow (login → company → department → agent), backed by bearer-token sessions and role-scoped Prisma models.",
        ],
      },
    ],
    note: "Built with production-grade validation, connection pooling, and multi-tenant schema isolation.",
  },
  {
    slug: "pending-justices",
    title: "Pending Justices: Judicial Backlog Model",
    meta: "ConsultX Case Competition, Consult Club, IIT Bombay — Top 10 of 400+ Teams",
    summary:
      "Conducted root cause analysis across 50M+ pending court cases, modeling a 3-part operational and procedural reform strategy targeting a 30% reduction in judicial backlog.",
    skills: ["Root Cause Analysis", "Operations", "Policy Design", "KPI Tracking", "Case Strategy"],
    href: "/projects/pending-justices",
    back: "/#projects",
    links: [],
    sections: [
      {
        heading: "Challenge & campus-wide ranking",
        paragraphs: [
          "Ranked in top 10 out of 400+ teams campus-wide at IIT Bombay; presented the strategy to an esteemed panel of industry leaders.",
        ],
      },
      {
        heading: "Root cause analysis",
        bullets: [
          "Analyzed the 50M+ case backlog across the Indian judiciary to identify 3 key systemic drivers of operational delay.",
          "Mapped bottlenecks in court scheduling, procedural documentation, and administrative review.",
        ],
      },
      {
        heading: "Operational solution",
        bullets: [
          "Modeled a targeted 30% backlog reduction over 3 years through a 3-part reform addressing judicial inefficiencies, administrative automation, and structured case triage.",
        ],
      },
    ],
  },
];

export function roleBySlug(slug: string) {
  return roles.find((role) => role.slug === slug);
}

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
