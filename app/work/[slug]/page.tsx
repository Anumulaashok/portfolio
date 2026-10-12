import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { config, content } from "@/core/site";
import { loadTemplate } from "@/core/template/active";
import { caseStudyParams, findCaseStudy } from "@/core/case-studies";
import { caseStudyMetadata } from "@/core/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyParams(content, config);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = findCaseStudy(content, (await params).slug);
  return found ? caseStudyMetadata(content, found.study) : {};
}

export default async function CaseStudyPage({ params }: Params) {
  const found = findCaseStudy(content, (await params).slug);
  if (!found || !config.features.caseStudyPages) notFound();
  const T = await loadTemplate();
  return <T.CaseStudy content={content} config={config} study={found.study} next={found.next} />;
}
