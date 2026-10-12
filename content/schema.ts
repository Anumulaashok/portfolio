import { z } from "zod";

const url = z
  .string()
  .url()
  .refine((u) => u.startsWith("https://"), "Links must use https")
  .refine((u) => !u.includes("anumulaashok.dev"), "anumulaashok.dev is retired; use the Netlify URL");

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM");

const nonEmpty = z.string().trim().min(1);

export const identitySchema = z.object({
  name: nonEmpty,
  legalName: nonEmpty,
  role: nonEmpty,
  headline: nonEmpty,
  heroLine1: nonEmpty,
  heroLine2: nonEmpty,
  location: nonEmpty,
  currentRole: nonEmpty,
  shortIntro: z.tuple([nonEmpty, nonEmpty, nonEmpty]),
  about: z.array(nonEmpty).min(3).max(4),
});

export const contactSchema = z.object({
  email: z.string().email(),
  phone: nonEmpty,
  phoneHref: z.string().regex(/^tel:\+\d{8,15}$/, "Use tel:+<digits>"),
  linkedin: url,
  github: url,
  heading: nonEmpty,
  intro: nonEmpty,
  successMessage: nonEmpty,
  errorMessage: nonEmpty,
});

export const resumeSchema = z.object({
  viewUrl: url,
  downloadUrl: url,
});

export const siteSchema = z.object({
  url: url,
  title: nonEmpty,
  description: nonEmpty.max(200),
  keywords: z.array(nonEmpty),
  ogImage: z.object({
    path: z.string().startsWith("/"),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    alt: nonEmpty,
  }),
  worksFor: nonEmpty,
  knowsAbout: z.array(nonEmpty),
});

export const proofSchema = z.object({
  value: nonEmpty,
  unit: z.string(),
  label: nonEmpty,
});

export const experienceSchema = z
  .object({
    role: nonEmpty,
    company: nonEmpty,
    companyNote: nonEmpty,
    location: nonEmpty,
    start: month,
    end: month.nullable(),
    highlights: z.tuple([nonEmpty, nonEmpty]),
    details: z.array(nonEmpty),
    stack: z.array(nonEmpty).min(1),
  })
  .refine((e) => e.end === null || e.end >= e.start, "end must be after start");

export const skillGroupSchema = z.object({
  group: z.enum(["GenAI", "Backend & Data", "Infra & Cloud", "Mobile / Frontend"]),
  items: z.array(nonEmpty).min(1),
});

export const educationSchema = z.object({
  program: nonEmpty,
  school: nonEmpty,
  period: nonEmpty,
  inProgress: z.boolean(),
});

export const certificateSchema = z.object({
  name: nonEmpty,
  issuer: nonEmpty,
});

export const projectSchema = z.object({
  title: nonEmpty,
  description: nonEmpty,
  stack: z.array(nonEmpty).min(1),
  note: nonEmpty.optional(),
  caseStudySlug: nonEmpty.optional(),
  website: z.object({ url, label: nonEmpty }).optional(),
  beta: z.object({ url, label: nonEmpty, note: nonEmpty }).optional(),
});

export const diagramNodeSchema = z.object({
  id: nonEmpty,
  label: nonEmpty,
  sub: nonEmpty.optional(),
  x: z.number(),
  y: z.number(),
  w: z.number().positive(),
  h: z.number().positive(),
  emphasis: z.boolean().optional(),
});

export const diagramEdgeSchema = z.object({
  from: nonEmpty,
  to: nonEmpty,
  label: nonEmpty.optional(),
  kind: z.enum(["flow", "return"]).default("flow"),
  offset: z.number().default(0),
});

export const diagramSchema = z
  .object({
    title: nonEmpty,
    description: nonEmpty,
    width: z.number().positive(),
    height: z.number().positive(),
    nodes: z.array(diagramNodeSchema).min(2),
    edges: z.array(diagramEdgeSchema).min(1),
  })
  .superRefine((d, ctx) => {
    const ids = new Set(d.nodes.map((n) => n.id));
    for (const e of d.edges) {
      if (!ids.has(e.from) || !ids.has(e.to)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Edge ${e.from}→${e.to} references a missing node` });
      }
    }
  });

export const caseStudySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: nonEmpty,
  shortTitle: nonEmpty,
  company: nonEmpty,
  summary: nonEmpty,
  rowProblem: nonEmpty,
  rowOutcome: nonEmpty,
  context: nonEmpty,
  problem: nonEmpty,
  role: nonEmpty,
  architecture: nonEmpty,
  diagram: diagramSchema,
  decisions: z.array(nonEmpty).min(1),
  results: z.array(nonEmpty).min(1),
  stack: z.array(nonEmpty).min(1),
  next: nonEmpty,
});

export const demoSchema = z.object({
  title: nonEmpty,
  disclaimer: nonEmpty,
  stages: z.object({ embed: nonEmpty, retrieve: nonEmpty, agent: nonEmpty, llm: nonEmpty }),
  questions: z
    .array(
      z.object({
        question: nonEmpty,
        retrieved: z.array(nonEmpty).min(1),
        agentStep: nonEmpty,
        answer: nonEmpty,
        chart: z.object({
          label: nonEmpty,
          bars: z.array(z.object({ label: nonEmpty, value: z.number().nonnegative() })).min(2),
        }),
      })
    )
    .length(3),
});

export const profileSchema = z
  .object({
    identity: identitySchema,
    contact: contactSchema,
    resume: resumeSchema,
    site: siteSchema,
    proof: z.array(proofSchema).min(3).max(4),
    experience: z.array(experienceSchema).min(1),
    skills: z.array(skillGroupSchema).length(4),
    education: z.array(educationSchema).min(1),
    certificates: z.array(certificateSchema),
    projects: z.array(projectSchema),
    caseStudies: z.array(caseStudySchema).min(1),
    demo: demoSchema,
    footer: z.object({ line: nonEmpty }),
  })
  .superRefine((p, ctx) => {
    const slugs = new Set(p.caseStudies.map((c) => c.slug));
    if (slugs.size !== p.caseStudies.length) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Case study slugs must be unique" });
    }
    for (const project of p.projects) {
      if (project.caseStudySlug && !slugs.has(project.caseStudySlug)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Project "${project.title}" links to a missing case study` });
      }
    }
  });

export type ProfileInput = z.input<typeof profileSchema>;
export type Profile = z.output<typeof profileSchema>;
export type Identity = Profile["identity"];
export type Contact = Profile["contact"];
export type Resume = Profile["resume"];
export type ExperienceItem = Profile["experience"][number];
export type SkillGroup = Profile["skills"][number];
export type Project = Profile["projects"][number];
export type CaseStudy = Profile["caseStudies"][number];
export type Diagram = CaseStudy["diagram"];
export type DiagramNode = Diagram["nodes"][number];
export type DiagramEdge = Diagram["edges"][number];
export type Demo = Profile["demo"];

export function parseProfile(input: ProfileInput): Profile {
  const result = profileSchema.safeParse(input);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  • ${i.path.join(".") || "(root)"}: ${i.message}`).join("\n");
    throw new Error(`content/profile.ts failed validation:\n${issues}`);
  }
  return result.data;
}
