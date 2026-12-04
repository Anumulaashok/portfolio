"use client";

import { motion } from "framer-motion";
import { GlareHover } from "@/components/reactbits/GlareHover";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionViewport } from "@/lib/viewport";

type Project = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  image?: { src: string; alt: string };
  liveUrl?: string;
  repoLabel?: string;
  repoUrl?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "CareDesk: Hospital OS SaaS",
    description:
      "Solo-built multi-tenant SaaS for private hospitals: OP token queue, family-linked patient records, billing with Razorpay, Cashfree, Stripe and UPI, lab workflow with a live waiting-room screen, and Telugu/English WhatsApp alerts. Every hospital gets its own booking website on its own domain that feeds reception's queue live. Owners invite staff by email with role-based access, and staff reset passwords through one-time email links. Shipped with Docker on my own VPS through GitHub Actions CI/CD, with Render as a standby.",
    tags: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase Auth",
      "PostgreSQL RLS",
      "Drizzle ORM",
      "Zod",
      "Razorpay · Cashfree · Stripe",
      "WhatsApp",
      "Resend",
      "Vitest",
      "Playwright",
      "Docker",
      "GitHub Actions",
      "VPS",
      "Render",
      "Netlify",
    ],
    gradient: "from-sky-600/40 via-teal-900/30 to-transparent",
    image: { src: "/projects/caredesk.jpg", alt: "CareDesk marketing page with the OP queue screen" },
    liveUrl: "https://smartaischools.com",
    repoLabel: "Open the app",
    repoUrl: "https://app.smartaischools.com",
  },
  {
    number: "02",
    title: "PropPilot: Buyer-Intent CRM for Real-Estate Agents",
    description:
      "Solo-built SaaS for real-estate agents in India. Agents share one property link on WhatsApp; buyers explore photos, 360° room tours and floor plans and ask an AI assistant questions, while PropPilot scores each buyer Hot, Warm or Cold from what they actually did, explains why, and drafts the next WhatsApp message for the agent to approve. Includes site-visit booking with reminders, a credit wallet with Razorpay, Gemini-powered RAG over property details, Google sign-in (OAuth 2 + PKCE), transactional email with Resend, privacy-first buyer tracking with one-tap data deletion, and an admin console. Deployed with Docker on my VPS behind Caddy through GitHub Actions.",
    tags: [
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Celery",
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Gemini AI",
      "RAG",
      "Google OAuth",
      "Razorpay",
      "Resend",
      "Cloudinary",
      "Supabase",
      "Pytest",
      "Vitest",
      "Playwright",
      "Docker",
      "Caddy",
      "GitHub Actions",
      "VPS",
    ],
    gradient: "from-emerald-600/40 via-teal-950/30 to-transparent",
    image: { src: "/projects/proppilot.jpg", alt: "PropPilot home page with a buyer turning Hot and the suggested next step" },
    liveUrl: "https://proppilot.smartaischools.com",
    repoLabel: "Create a free account",
    repoUrl: "https://proppilot.smartaischools.com/signup",
  },
  {
    number: "03",
    title: "People’s Youth Management System",
    description:
      "Solo-developed and delivered a youth organization management app for real client operations, including admin/member dashboards, payment and loan tracking, charity records, PDF receipts, and reports.",
    tags: ["Next.js", "Prisma", "Redis", "Vercel", "Role-based Access"],
    gradient: "from-amber-600/40 via-orange-900/30 to-transparent",
    image: { src: "/projects/youth-management.jpg", alt: "Youth Management homepage for group savings and loans" },
    liveUrl: "https://www.youthmanagment.com/",
    repoLabel: "Private client repo",
    repoUrl: "https://github.com/Anumulaashok/youth-managment",
  },
  {
    number: "04",
    title: "Chenda Vasool: Digital Collection & Account Book",
    description:
      "Independently built and shipped a collection and account-book platform for community organizations. Field collectors record cash and UPI QR collections on a Flutter Android app, treasurers get a live web dashboard with expenses, a shared logbook and CSV/PDF reports, and every payment gets a numbered PDF receipt. Multi-org data model with owner, admin, collector and accountant roles. Live with real organizations.",
    tags: ["Flutter", "Next.js", "NestJS", "Prisma", "PostgreSQL", "UPI QR", "PDF Receipts", "Multi-tenant RBAC"],
    gradient: "from-rose-700/40 via-red-950/30 to-transparent",
    image: { src: "/projects/chenda-vasool.jpg", alt: "Chenda Vasool Android app dashboard and collect-donation screens" },
    liveUrl: "https://chendavasool.com",
    repoLabel: "Android beta",
    repoUrl: "https://play.google.com/apps/testing/com.chendavasool.chenda_vasool",
  },
  {
    number: "05",
    title: "AI Agent Platform",
    description:
      "Multi-agent orchestration platform with LangChain, enabling autonomous task execution, tool use, and conversational workflows at scale.",
    tags: ["LangChain", "Node.js", "RAG", "AI Agents"],
    gradient: "from-violet-600/40 via-purple-900/30 to-transparent",
  },
  {
    number: "06",
    title: "Analytics Engine",
    description:
      "Real-time analytics pipeline processing high-volume event streams with custom dashboards and actionable business intelligence.",
    tags: ["Java", "Spring Boot", "MongoDB", "React"],
    gradient: "from-cyan-600/40 via-blue-900/30 to-transparent",
  },
  {
    number: "07",
    title: "Workflow Builder",
    description:
      "Visual workflow automation tool allowing teams to design, deploy, and monitor complex business processes without code.",
    tags: ["Node.js", "React", "REST APIs", "Automation"],
    gradient: "from-fuchsia-600/40 via-violet-900/30 to-transparent",
  },
  {
    number: "08",
    title: "Stock Market AI Assistant",
    description:
      "AI-powered financial assistant using RAG and market data APIs to deliver personalized insights and portfolio analysis.",
    tags: ["Python", "LangChain", "RAG", "OpenAI"],
    gradient: "from-emerald-600/40 via-cyan-900/30 to-transparent",
  },
];

function ProjectHeader({ project }: { project: Project }) {
  return (
    <div>
      <span className="font-display text-sm text-[var(--accent-violet)]">{project.number}</span>
      <h3 className="mt-2 font-display text-h2 font-bold transition-transform duration-500 group-hover:translate-x-2">
        {project.title}
      </h3>
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <p className="text-[var(--text-secondary)]">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text-primary)]"
          >
            {tag}
          </li>
        ))}
      </ul>
      {(project.liveUrl || project.repoUrl) && (
        <div className="mt-5 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--accent-violet)] px-4 py-2 text-sm font-medium text-[var(--accent-violet)] transition hover:bg-[var(--accent-violet)] hover:text-white"
            >
              Live demo
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-primary)] transition hover:border-[var(--accent-violet)] hover:text-[var(--accent-violet)]"
            >
              {project.repoLabel ?? "View code"}
            </a>
          )}
        </div>
      )}
    </>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Projects" title="Featured Work" />

        <div className="space-y-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={sectionViewport}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
            <GlareHover className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <article className="relative min-h-[280px] md:min-h-[320px]">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                aria-hidden
              />
              {project.image ? (
                <div className="relative grid gap-8 p-8 md:grid-cols-2 md:items-center md:p-12">
                  <div>
                    <ProjectHeader project={project} />
                    <div className="mt-6">
                      <ProjectDetails project={project} />
                    </div>
                  </div>
                  <a
                    href={project.liveUrl ?? project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block overflow-hidden rounded-xl border border-[var(--border)] shadow-2xl shadow-black/40"
                  >
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </a>
                </div>
              ) : (
                <div className="relative flex flex-col justify-between p-8 md:flex-row md:items-end md:p-12">
                  <ProjectHeader project={project} />
                  <div className="mt-6 max-w-md md:mt-0 md:translate-y-8 md:opacity-0 md:transition-all md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    <ProjectDetails project={project} />
                  </div>
                </div>
              )}
            </article>
            </GlareHover>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
