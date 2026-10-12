import { profile } from "@/content/profile";
import type { CaseStudy, ExperienceItem, Profile, Project } from "@/content/schema";
import type { SiteConfig, SectionId } from "../config";

export type ExperienceView = ExperienceItem & { id: string; period: string; current: boolean };
export type CaseStudyView = CaseStudy & { href: string | null; project: Project | null };
export type NavItem = { label: string; href: string; external: boolean };

export type SiteContent = Omit<Profile, "experience" | "caseStudies"> & {
  experience: ExperienceView[];
  caseStudies: CaseStudyView[];
  standaloneProjects: Project[];
  nav: NavItem[];
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonth(value: string) {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

export function formatPeriod(start: string, end: string | null) {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;
}

const NAV_SECTIONS: { id: SectionId; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

export function buildContent(source: Profile, config: SiteConfig): SiteContent {
  const enabled = new Set(config.sections);
  const caseStudies: CaseStudyView[] = source.caseStudies.map((study) => ({
    ...study,
    href: config.features.caseStudyPages ? `/work/${study.slug}` : null,
    project: source.projects.find((p) => p.caseStudySlug === study.slug) ?? null,
  }));
  const nav: NavItem[] = [
    ...NAV_SECTIONS.filter((s) => enabled.has(s.id)).map((s) => ({ label: s.label, href: `/#${s.id}`, external: false })),
    { label: "Resume", href: source.resume.viewUrl, external: true },
    ...(enabled.has("contact") ? [{ label: "Contact", href: "/#contact", external: false }] : []),
  ];
  return {
    ...source,
    experience: source.experience.map((item) => ({
      ...item,
      id: `${item.company}-${item.role}-${item.start}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      period: formatPeriod(item.start, item.end),
      current: item.end === null,
    })),
    caseStudies,
    standaloneProjects: source.projects.filter((p) => !p.caseStudySlug),
    nav,
  };
}

export function getContent(config: SiteConfig): SiteContent {
  return buildContent(profile, config);
}
