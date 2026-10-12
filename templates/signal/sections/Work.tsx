import Link from "next/link";
import type { SectionProps } from "../../_contract";
import { Chips } from "../ui/Chips";
import { Diagram } from "../ui/Diagram";
import { SectionHeader } from "./SectionHeader";

export function Work({ content }: SectionProps) {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="sg-section sg-container focus:outline-none">
      <SectionHeader
        id="work-title"
        kicker="case studies"
        title="Selected work"
        intro="Architecture-level write-ups. Company work is described without proprietary code or client names."
      />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {content.caseStudies.map((study) => (
          <li key={study.slug} className="sg-card group relative flex flex-col overflow-hidden transition-shadow hover:border-accent">
            <div aria-hidden="true" className="border-b border-line bg-bg p-4">
              <Diagram diagram={study.diagram} idPrefix={`card-${study.slug}`} />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-[12px] text-muted">{study.company}</p>
              <h3 className="sg-h3 mt-1 text-ink">
                {study.href ? (
                  <Link href={study.href} className="after:absolute after:inset-0 after:content-[''] focus:outline-none">
                    {study.shortTitle}
                  </Link>
                ) : (
                  study.shortTitle
                )}
              </h3>
              <p className="mt-2 text-[15px] text-muted">{study.rowProblem}</p>
              <p className="mt-3 text-[15px] font-semibold text-ink">→ {study.rowOutcome}</p>
              <Chips items={study.stack} className="mt-4" />
              {study.href && (
                <p aria-hidden="true" className="mt-auto pt-5 text-[14px] font-medium text-accent">
                  Read case study →
                </p>
              )}
            </div>
            <span className="pointer-events-none absolute inset-0 rounded-block ring-accent group-has-[:focus-visible]:ring-2" />
          </li>
        ))}
      </ul>

      {content.standaloneProjects.length > 0 && (
        <div className="mt-12">
          <h3 className="sg-h3 text-ink">Other projects</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {content.standaloneProjects.map((project) => (
              <li key={project.title} className="sg-card p-5">
                <h4 className="font-display text-[17px] font-semibold text-ink">
                  {project.website ? (
                    <a href={project.website.url} target="_blank" rel="noopener" className="hover:text-accent">
                      {project.title} ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    project.title
                  )}
                </h4>
                <p className="mt-2 text-[15px] text-muted">{project.description}</p>
                {project.note && <p className="mt-2 text-[14px] font-medium text-ink">{project.note}</p>}
                <Chips items={project.stack} className="mt-3" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
