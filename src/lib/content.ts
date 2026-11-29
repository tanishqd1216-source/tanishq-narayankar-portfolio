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
      "Defined requirements for and shipped clinic CX dashboards, mined 2,000+ transcripts to optimize AI voice agents, and built a pilot AI voice agent with automated call grading.",
    skills: ["LiveKit", "Sarvam", "OpenAI", "Twilio", "Exotel", "LangSmith", "Python"],
    href: "/work/vetic",
    back: "/#work",
    links: [],
    sections: [
      {
        heading: "Experience Manager: CX dashboard",
        paragraphs: [
          "What it is: A live, click-through dashboard that summarizes CX quality across Vetic's 6 clinics, replacing manual spreadsheet reviews.",
        ],
        bullets: [
          "At-a-glance snapshot: Shows appointment volume, manager workload, sentiment split, SOP compliance, and escalation resolution on one screen.",
          "One-click drill-down: Clicking any stat, chart, or bar opens the exact interaction records behind it.",
          "Summary and detail in one tool: Works as a quick-read overview and a record-level view, without switching tools, cutting weekly QA review time by 80%.",
        ],
      },
      {
        heading: "Real-time call transcription",
        paragraphs: [
          "What it is: A transcription bridge that turns live Vetic calls into transcripts ready for call analysis.",
        ],
        bullets: [
          "Live streaming: Streams Exotel's live call audio into real-time transcription with sub-100ms latency.",
          "Structured transcripts: Produces role-labeled, timestamped transcripts for each call leg, with 99% speaker-labeling accuracy.",
          "Built for phone audio: Uses speech-to-text settings tuned for telephony, with safeguards against orphaned sessions. Processes 100+ calls/day in production.",
          "Call analysis: Mined 2,000+ historical call transcripts into an FAQ, call-flow scripts, and a 40+ category escalation taxonomy. Encoded them as business rules and guardrails, reaching 95% resolution accuracy.",
        ],
      },
      {
        heading: "AI voice agent",
        paragraphs: [
          "What it is: A voice agent that calls pet owners after a bad grooming appointment and answers inbound support calls. It apologizes, logs the complaint, routes it to the right team, and promises a follow-up.",
        ],
        bullets: [
          "How it works: Real-time calls run on LiveKit, with Sarvam and OpenAI's gpt-4o-mini handling speech and responses. Business rules stop it from offering unauthorized refunds, skipping ETAs, or mishandling emergencies.",
          "Prototype to rebuild: Started with a Twilio + Claude prototype on free trial credits, where every test was a billed phone call. Moved to browser-based calls on LiveKit so testing was free, then cut latency from ~5.3s per turn to ~1.0s average round-trip, tested across 300+ live calls.",
          "Model chosen on data: Picked gpt-4o-mini over a cheaper-listed model after a timed 100-query test showed the alternative was slower and cost more per output token. Reached a 96.7% prompt-cache hit rate.",
          "Automated call grading: Built an eval harness that grades every call against 12+ business rules with a separate gpt-5 judge in LangSmith, cutting manual review time by 90%. Passed 30/30 on the golden test set, with 71–72% routing accuracy across 100 calls.",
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
