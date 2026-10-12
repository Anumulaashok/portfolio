// The only file to edit for site content. Every fact is sourced from
// Anumula_Ashok_Resume_GenAI_Engineer.pdf; do not add numbers, claims or links that aren't on it.
import { parseProfile } from "./schema";

const resume = {
  // TODO(ashok): the Drive file is the older "Backend & Distributed Systems" resume; upload the GenAI version as a new version of this same file so both links stay valid.
  viewUrl: "https://drive.google.com/file/d/1ZbHbBSdUzaft32zxKalK__ixA7t-nDsB/view?usp=sharing",
  downloadUrl: "https://drive.google.com/uc?export=download&id=1ZbHbBSdUzaft32zxKalK__ixA7t-nDsB",
};

export const profile = parseProfile({
  identity: {
    name: "Ashok Anumula",
    legalName: "Anumula Ashok",
    role: "Generative AI Engineer",
    headline: "Generative AI Engineer · LLM Agents & Distributed Systems",
    heroLine1: "LLM Agents, RAG",
    heroLine2: "& Distributed Systems",
    location: "Bengaluru, India",
    currentRole: "Software Development Engineer at RagaAI",
    shortIntro: [
      "Generative AI engineer in Bengaluru.",
      "I build production LLM agents with LangChain and RAG, and the fault-tolerant backends they run on.",
      "Currently Software Development Engineer at RagaAI.",
    ],
    about: [
      "I'm a software engineer in Bengaluru with 3.9 years of building production systems in Java, Spring Boot, Node.js and TypeScript.",
      "I came to engineering from a commerce degree through Masai School's full-stack programme in 2022, and I'm now studying for an MCA alongside work.",
      "At RagaAI I own a healthcare collections platform end-to-end and lead a team of 3; before that I built a LangChain agent with RAG over Pinecone at Revlitix.",
      "Outside the day job I build and support two products used by real community groups, and I use Claude Code and Cursor every day.",
    ],
  },

  contact: {
    email: "anumulaashok85@gmail.com",
    phone: "+91 81794 63267",
    phoneHref: "tel:+918179463267",
    linkedin: "https://www.linkedin.com/in/ashoksmart143",
    github: "https://github.com/Anumulaashok",
    heading: "Let's talk",
    intro: "Hiring for a Generative AI or AI-focused backend role? Send a note or reach me directly.",
    successMessage: "Thanks — I'll reply within 24 hours.",
    errorMessage: "Something went wrong sending your message. It's still here — try again, or email me directly.",
  },

  resume,

  site: {
    url: "https://anumulaashokportfolio.netlify.app",
    title: "Ashok Anumula — Generative AI Engineer",
    description:
      "Generative AI Engineer building production LLM agents (LangChain, RAG, Pinecone) and the fault-tolerant distributed systems (Temporal, Kubernetes) they run on.",
    keywords: [
      "Ashok Anumula",
      "Anumula Ashok",
      "Generative AI Engineer",
      "LLM Agents",
      "LangChain",
      "RAG",
      "Pinecone",
      "Temporal",
      "AI Backend Engineer",
    ],
    ogImage: {
      path: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "Ashok Anumula — Generative AI Engineer building LLM agents, RAG and distributed systems",
    },
    worksFor: "RagaAI",
    knowsAbout: ["LangChain", "Retrieval-Augmented Generation", "Pinecone", "Temporal", "Kubernetes", "PostgreSQL", "Node.js", "Java"],
  },

  proof: [
    { value: "3.9", unit: "yrs", label: "building production systems" },
    { value: "~10×", unit: "", label: "faster analytics after the ClickHouse move" },
    { value: "~99%", unit: "", label: "faster batch processing" },
    { value: "3", unit: "", label: "engineers led at RagaAI" },
  ],

  experience: [
    {
      role: "Software Development Engineer",
      company: "RagaAI",
      companyNote: "Healthcare AI",
      location: "Bengaluru",
      start: "2025-12",
      end: null,
      highlights: [
        "Own the Collections platform end-to-end: payment workflows, patient reminders, analytics and eClinicalWorks (EHR) sync, from feature design through production support.",
        "Lead a team of 3 engineers: break down features, guide implementation and review every change before merge; collaborate with product and platform teams.",
      ],
      details: [
        "Integrate enterprise systems and external APIs (Stripe, Stedi EDI, EHR, RPA) through fault-tolerant Temporal workflows with retries, concurrency control and idempotency; the same orchestration patterns apply to agentic, long-running AI workflows.",
        "Built configuration-driven, multi-tenant services on PostgreSQL, replacing tenant-specific code paths so new client behaviour ships without code changes or redeploys.",
        "Debug and resolve production issues across microservices on Kubernetes/GKE on GCP; built internal tooling for DB migrations, audit logging and ops automation, supporting governance and traceability in a regulated domain.",
      ],
      stack: ["Temporal", "PostgreSQL", "Kubernetes (GKE)", "GCP", "Stripe", "Stedi EDI", "eClinicalWorks"],
    },
    {
      role: "Software Engineer",
      company: "Revlitix India Pvt. Ltd.",
      companyNote: "Marketing Analytics SaaS",
      location: "Bengaluru",
      start: "2023-12",
      end: "2025-12",
      highlights: [
        "Owned the full lifecycle of a LangChain-based AI agent framework that turns natural-language questions into charts and analysis over customer marketing data, with real-time SSE streaming to the UI.",
        "Built retrieval and semantic search over platform data using embeddings and a Pinecone vector store to ground agent responses.",
      ],
      details: [
        "Refactored and migrated Java microservices to Node.js and moved reporting to ClickHouse, delivering ~10× faster analytics at lower infra cost.",
        "Designed fault-tolerant data pipelines handling 100K+ daily inserts/updates with RabbitMQ, MongoDB and Redis caching.",
        "Owned backend code review as a quality gate, raising release reliability ~20%; led design reviews (+15% architectural compliance) and mentored junior engineers.",
      ],
      stack: ["LangChain", "Pinecone", "Embeddings", "SSE", "Node.js", "Java", "ClickHouse", "RabbitMQ", "MongoDB", "Redis"],
    },
    {
      role: "Associate Software Engineer",
      company: "Revlitix India Pvt. Ltd.",
      companyNote: "Marketing Analytics SaaS",
      location: "Bengaluru",
      start: "2022-12",
      end: "2023-12",
      highlights: [
        "Cut batch processing time ~99% (10 minutes to seconds) through batch inserts, query optimization and indexing on hot fields.",
        "Built ETL pipelines integrating 12+ external platforms (Google Ads, Meta Ads, LinkedIn, Salesforce, HubSpot, GA4, GSC), the data-ingestion foundation later used by the AI agent.",
      ],
      details: ["Built a reporting engine with 15+ custom chart types and scheduled email insights that lifted platform traffic ~10%."],
      stack: ["ETL pipelines", "Batch processing", "Query tuning", "Indexing"],
    },
  ],

  skills: [
    {
      group: "GenAI",
      items: ["LangChain agents", "RAG", "Embeddings", "Pinecone", "NL-to-chart agents", "SSE streaming", "Claude Code / Cursor"],
    },
    {
      group: "Backend & Data",
      items: ["Java", "Spring Boot", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "MongoDB", "ClickHouse", "MySQL", "REST APIs", "Microservices"],
    },
    {
      group: "Infra & Cloud",
      items: ["Temporal", "Kafka", "RabbitMQ", "Redis", "Hazelcast", "GCP", "Kubernetes (GKE)", "CI/CD", "Vercel", "Grafana", "Kibana"],
    },
    { group: "Mobile / Frontend", items: ["Flutter", "React", "Next.js", "NestJS", "JavaScript"] },
  ],

  education: [
    { program: "Master of Computer Applications (Online)", school: "Manipal University Jaipur", period: "2025 — 2027", inProgress: true },
    { program: "Full Stack Web Development", school: "Masai School", period: "2022", inProgress: false },
    { program: "Bachelor of Commerce", school: "Government Degree College, Hyderabad", period: "2017 — 2021", inProgress: false },
  ],

  certificates: [{ name: "Prompt Design in Vertex AI Skill Badge", issuer: "Google Cloud" }],

  projects: [
    {
      title: "Chenda Vasool",
      description:
        "Digital collection and account book for community organisations: cash and UPI QR collections, numbered PDF receipts, expenses, shared logbook, live dashboard and CSV/PDF reports.",
      stack: ["Flutter", "Next.js", "NestJS", "Prisma", "PostgreSQL"],
      caseStudySlug: "chenda-vasool",
      website: { url: "https://chendavasool.com", label: "Visit chendavasool.com" },
      beta: {
        url: "https://play.google.com/apps/testing/com.chendavasool.chenda_vasool",
        label: "Join Android beta (Google Play testing)",
        note: "Opt in with your Google account, then install from Play Store.",
      },
    },
    {
      title: "People's Youth Management",
      description:
        "Multi-tenant SaaS for youth associations and self-help groups to manage contributions, pooled funds and group loans. Rule-driven dues and penalty engine, loan approval and repayment, PDF receipts, audit trail, Excel export, and automated WhatsApp/email reminders via scheduled cron jobs.",
      stack: ["Next.js", "NextAuth", "Prisma", "PostgreSQL", "Upstash Redis"],
      note: "Used by live groups — 350+ payments and 20 loans tracked.",
      website: { url: "https://youthmanagment.com", label: "Visit youthmanagment.com" },
    },
  ],

  caseStudies: [
    {
      slug: "llm-analytics-agent",
      title: "LLM analytics agent with RAG",
      shortTitle: "LLM analytics agent",
      company: "Revlitix",
      summary:
        "A LangChain agent that turns natural-language questions into charts over customer marketing data, grounded with RAG over a Pinecone vector store.",
      rowProblem: "Marketers needed answers from data spread across 12+ ad and CRM platforms without waiting on an analyst.",
      rowOutcome: "~10× faster analytics on the ClickHouse layer it reads from",
      context:
        "Revlitix is a marketing analytics SaaS platform. Customers had raw campaign data from 12+ ad and CRM platforms but no fast way to ask questions of it without waiting on a dashboard or an analyst.",
      problem:
        "Build a conversational interface where a marketer could type a plain-language question and get back the right chart, grounded in that customer's actual data — not a hallucinated answer.",
      role: "Owned the full lifecycle of the agent framework: design, implementation, and production operation.",
      architecture:
        "A LangChain-based agent sits between the UI and the data layer. User questions are embedded and matched against a Pinecone vector store holding indexed platform data, so the agent retrieves only the relevant slice of a customer's data before reasoning over it. The agent's response streams back to the UI over Server-Sent Events, so chart data renders incrementally instead of waiting on a single blocking response. The retrieval layer sits on top of the same data pipelines built during the ETL/ClickHouse work, so the agent reasons over already fast, already-indexed data rather than re-querying raw sources.",
      diagram: {
        title: "LLM analytics agent architecture",
        description:
          "A user question flows from the UI to a LangChain agent. The agent retrieves relevant embedded data from a Pinecone vector store, queries indexed data in ClickHouse, and streams its answer back to the UI over Server-Sent Events.",
        width: 640,
        height: 220,
        nodes: [
          { id: "ui", label: "UI", sub: "chart request", x: 10, y: 80, w: 120, h: 60 },
          { id: "agent", label: "LangChain agent", sub: "reasoning", x: 210, y: 80, w: 160, h: 60, emphasis: true },
          { id: "pinecone", label: "Pinecone", sub: "vector store", x: 460, y: 10, w: 170, h: 60 },
          { id: "clickhouse", label: "ClickHouse", sub: "indexed data", x: 460, y: 150, w: 170, h: 60 },
        ],
        edges: [
          { from: "ui", to: "agent", label: "question", offset: -12 },
          { from: "agent", to: "ui", label: "SSE stream", kind: "return", offset: -12 },
          { from: "agent", to: "pinecone", label: "retrieve" },
          { from: "agent", to: "clickhouse", label: "query" },
        ],
      },
      decisions: [
        "Chose RAG over fine-tuning: customer data changes constantly, so retrieval over a vector store kept answers current without retraining.",
        "Streamed responses over SSE instead of waiting for a complete answer, since chart-building queries could take several seconds end-to-end and a blank screen reads as broken.",
        "Grounded retrieval in per-customer data boundaries so one tenant's agent session could never surface another tenant's data.",
      ],
      results: [
        "Reporting workloads this agent reads from moved to ClickHouse, delivering ~10× faster analytics at lower infra cost.",
        "Shipped and operated in production as part of Revlitix's analytics product.",
      ],
      stack: ["LangChain", "Pinecone", "Embeddings", "SSE", "Node.js", "ClickHouse"],
      next: "TODO(ashok): add anything you'd do differently now — e.g. evaluation/observability for agent responses, or a second retrieval index — if there's a concrete next step you want recorded here.",
    },
    {
      slug: "temporal-workflow-platform",
      title: "Fault-tolerant workflow platform on Temporal",
      shortTitle: "Temporal workflow platform",
      company: "RagaAI",
      summary:
        "A Temporal-orchestrated Collections platform integrating payments, EHR sync and EDI claims processing with retries, concurrency control and idempotency.",
      rowProblem: "Healthcare billing workflows span Stripe, EDI, EHR and RPA — and must never silently fail or double-charge a patient.",
      rowOutcome: "New tenant behaviour ships without code changes or redeploys",
      context:
        "RagaAI's Collections platform handles healthcare billing workflows: patient payment collection, reminders, and syncing with eClinicalWorks (EHR). These workflows touch external systems (Stripe, Stedi EDI, EHR, RPA) that can fail, rate-limit, or respond slowly — and in a regulated healthcare domain, workflows can't silently fail or double-charge a patient.",
      problem:
        "Build an orchestration layer where a multi-step billing workflow — spanning several third-party systems — either completes correctly or fails safely, with every step auditable and no duplicate side effects on retry.",
      role: "Own the Collections platform end-to-end — architecture, feature design, and production support — and lead a team of 3 engineers on it.",
      architecture:
        "Temporal workflows coordinate multi-step processes (payment collection, reminders, EHR sync) across external systems, with built-in retries, concurrency control and idempotency so a failed step can be safely retried without re-triggering side effects like a duplicate charge. Tenant-specific behavior is config-driven on top of multi-tenant PostgreSQL, so new client behavior ships without code changes or redeploys. The whole system runs on Kubernetes (GKE), with internal tooling for DB migrations and audit logging to support traceability in a regulated domain.",
      diagram: {
        title: "Temporal workflow platform architecture",
        description:
          "A Temporal workflow orchestrates calls to Stripe, Stedi EDI, an EHR system and RPA, with retries and idempotency on each step, reading tenant configuration from multi-tenant PostgreSQL, running on Kubernetes.",
        width: 640,
        height: 250,
        nodes: [
          { id: "temporal", label: "Temporal workflow", sub: "retries · idempotency · concurrency", x: 200, y: 12, w: 240, h: 62, emphasis: true },
          { id: "stripe", label: "Stripe", x: 10, y: 128, w: 130, h: 46 },
          { id: "stedi", label: "Stedi EDI", x: 160, y: 128, w: 130, h: 46 },
          { id: "ehr", label: "EHR sync", x: 350, y: 128, w: 130, h: 46 },
          { id: "rpa", label: "RPA", x: 500, y: 128, w: 130, h: 46 },
          { id: "db", label: "Multi-tenant PostgreSQL · GKE", x: 150, y: 206, w: 340, h: 36 },
        ],
        edges: [
          { from: "temporal", to: "stripe" },
          { from: "temporal", to: "stedi" },
          { from: "temporal", to: "ehr" },
          { from: "temporal", to: "rpa" },
          { from: "temporal", to: "db" },
        ],
      },
      decisions: [
        "Used Temporal instead of hand-rolled retry/queue logic, since workflows needed durable state across steps that could take minutes to hours (e.g. waiting on an EHR sync).",
        "Made tenant behavior config-driven rather than branching in code, so onboarding a new client's payment/reminder rules doesn't require a deploy.",
        "Built idempotency into each workflow step deliberately, since a retried step touching Stripe or an EDI clearinghouse must never double-execute.",
      ],
      results: [
        "Replaced tenant-specific code paths with configuration, so new client behavior ships without code changes or redeploys.",
        "Currently in production, under active ownership and support.",
      ],
      stack: ["Temporal", "PostgreSQL", "Kubernetes (GKE)", "Stripe", "Stedi EDI", "GCP"],
      next: "TODO(ashok): add anything you'd do differently now, or a planned next step for this platform, if you want it recorded here.",
    },
    {
      slug: "chenda-vasool",
      title: "Chenda Vasool — digital collection platform",
      shortTitle: "Chenda Vasool",
      company: "Independent — live product",
      summary:
        "A Flutter + Next.js collection and account-book app for community organisations, with UPI QR collections, numbered PDF receipts, and a multi-org RBAC model.",
      rowProblem: "Community organisations tracked cash and UPI collections in paper receipt books with no shared record.",
      rowOutcome: "Live with real organisations — web app plus Android beta",
      context:
        "Community organisations collect cash and UPI payments from members by hand, with paper receipt books and no shared record of who paid what.",
      problem:
        "Give field collectors a mobile app to record collections on the spot, and give treasurers a web dashboard with a single source of truth — without either side re-entering data.",
      role: "Independently designed, built and shipped the full product — mobile app, web app, and backend — and support live organisations using it.",
      architecture:
        "A Flutter Android app (currently in Google Play's testing track) lets field collectors record cash and UPI QR collections on the spot. A Next.js web app, deployed on Vercel, gives treasurers a live dashboard, expense tracking, and CSV/PDF reports. Both clients share one NestJS + Prisma + PostgreSQL backend, with a multi-org data model and role-based access control (owner, admin, collector, accountant) so each organisation's data stays isolated.",
      diagram: {
        title: "Chenda Vasool architecture",
        description:
          "A Flutter mobile app and a Next.js web app both call one NestJS and Prisma backend, backed by PostgreSQL, with role-based access per organisation.",
        width: 640,
        height: 200,
        nodes: [
          { id: "flutter", label: "Flutter app", sub: "collectors · Android", x: 10, y: 20, w: 180, h: 56 },
          { id: "web", label: "Next.js web", sub: "treasurers · Vercel", x: 10, y: 124, w: 180, h: 56 },
          { id: "api", label: "NestJS + Prisma", sub: "RBAC per org", x: 260, y: 72, w: 190, h: 56, emphasis: true },
          { id: "db", label: "PostgreSQL", x: 510, y: 72, w: 120, h: 56 },
        ],
        edges: [
          { from: "flutter", to: "api" },
          { from: "web", to: "api" },
          { from: "api", to: "db" },
        ],
      },
      decisions: [
        "Shared one backend across the Flutter and Next.js clients instead of building separate APIs, to keep collection records and receipts consistent across both surfaces.",
        "Modeled organisations as first-class tenants with RBAC from the start, since the product needed to onboard multiple independent organisations, not just one.",
        "Generated numbered PDF receipts server-side so a receipt number can never be reused or skipped across devices.",
      ],
      results: [
        "Live and in use by real organisations, with ongoing onboarding and support.",
        "Web app live at chendavasool.com; Android app in Google Play's testing track.",
      ],
      stack: ["Flutter", "Next.js", "NestJS", "Prisma", "PostgreSQL"],
      next: "TODO(ashok): add anything you'd do differently now, or a planned next feature, if you want it recorded here.",
    },
  ],

  // Pre-scripted replay for the "signal" hero; no model is called and the chart values are sample data.
  demo: {
    title: "How my analytics agent worked",
    disclaimer: "A pre-scripted replay of the pipeline shape. No live model calls; chart values are illustrative sample data, not customer data.",
    stages: { embed: "Embeddings", retrieve: "Pinecone", agent: "LangChain agent", llm: "LLM · SSE stream" },
    questions: [
      {
        question: "Which ad channel drove the most leads last month?",
        retrieved: ["Google Ads campaigns", "Meta Ads campaigns", "LinkedIn campaigns"],
        agentStep: "Group leads by channel for last month",
        answer: "Google Ads led on volume, ahead of Meta Ads and LinkedIn.",
        chart: {
          label: "Leads by channel (illustrative)",
          bars: [
            { label: "Google Ads", value: 42 },
            { label: "Meta Ads", value: 31 },
            { label: "LinkedIn", value: 18 },
          ],
        },
      },
      {
        question: "How did weekly sessions trend this month?",
        retrieved: ["GA4 sessions", "GA4 traffic sources"],
        agentStep: "Sum sessions per week, order by date",
        answer: "Sessions climbed steadily, with the largest jump in week 3.",
        chart: {
          label: "Sessions per week (illustrative)",
          bars: [
            { label: "W1", value: 20 },
            { label: "W2", value: 24 },
            { label: "W3", value: 33 },
            { label: "W4", value: 36 },
          ],
        },
      },
      {
        question: "Which search queries bring the most clicks?",
        retrieved: ["GSC queries", "GSC pages"],
        agentStep: "Rank queries by clicks, keep the top three",
        answer: "Branded queries dominate, followed by two product terms.",
        chart: {
          label: "Clicks by query (illustrative)",
          bars: [
            { label: "Brand", value: 48 },
            { label: "Product A", value: 22 },
            { label: "Product B", value: 15 },
          ],
        },
      },
    ],
  },

  footer: { line: "Let's build something" },
});
