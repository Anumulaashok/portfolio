import type { SiteConfig } from "../config";
import type { CaseStudyView, SiteContent } from "../content";

export function caseStudyParams(content: SiteContent, config: SiteConfig) {
  return config.features.caseStudyPages ? content.caseStudies.map((study) => ({ slug: study.slug })) : [];
}

export function findCaseStudy(content: SiteContent, slug: string): { study: CaseStudyView; next: CaseStudyView } | null {
  const index = content.caseStudies.findIndex((s) => s.slug === slug);
  if (index === -1) return null;
  return { study: content.caseStudies[index], next: content.caseStudies[(index + 1) % content.caseStudies.length] };
}
