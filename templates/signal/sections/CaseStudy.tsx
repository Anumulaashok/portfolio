import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseStudyProps } from "../../_contract";
import { Chips } from "../ui/Chips";
import { Diagram } from "../ui/Diagram";

export function CaseStudy({ study, next }: CaseStudyProps) {
  const project = study.project;
  return (
    <article className="sg-container py-10 md:py-14">
      <Link href="/#work" className="text-[14px] font-medium text-accent hover:underline">
        ← All work
      </Link>
      <header className="mt-6 max-w-[820px]">
        <p className="sg-kicker">{study.company}</p>
        <h1 className="sg-h1 mt-3 text-ink">{study.title}</h1>
        <p className="mt-4 text-[18px] text-muted">{study.summary}</p>
        {(project?.website || project?.beta) && (
          <div className="mt-6">
            <div className="flex flex-wrap gap-3">
              {project.website && (
                <a href={project.website.url} target="_blank" rel="noopener" className="rounded-[10px] bg-accent px-4 py-2 text-[15px] font-semibold text-accent-ink hover:opacity-90">
                  {project.website.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {project.beta && (
                <a href={project.beta.url} target="_blank" rel="noopener" className="rounded-[10px] border border-line bg-surface px-4 py-2 text-[15px] font-semibold text-ink hover:border-accent">
                  {project.beta.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
            {project.beta && <p className="mt-2 text-[14px] text-muted">{project.beta.note}</p>}
          </div>
        )}
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="grid min-w-0 gap-5">
          <Block title="Context">{study.context}</Block>
          <Block title="Problem">{study.problem}</Block>
          <Block title="My role">{study.role}</Block>
          <section className="sg-card p-5 md:p-6">
            <h2 className="sg-h3 text-ink">Architecture</h2>
            <figure className="mt-4">
              <div className="overflow-x-auto rounded-[10px] border border-line bg-bg p-4">
                <div className="min-w-[560px]">
                  <Diagram diagram={study.diagram} idPrefix={`cs-${study.slug}`} />
                </div>
              </div>
              <figcaption className="mt-4 text-[16px] text-muted">{study.architecture}</figcaption>
            </figure>
          </section>
          <Block title="Key decisions & trade-offs">
            <ul className="list-disc space-y-2 pl-5 marker:text-accent">
              {study.decisions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Block>
          <Block title="Results">
            <ul className="list-disc space-y-2 pl-5 text-ink marker:text-accent">
              {study.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Block>
          <Block title="What I'd do next">{study.next}</Block>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="sg-card p-5">
            <h2 className="font-mono text-[12px] text-muted">stack</h2>
            <Chips items={study.stack} className="mt-3" />
          </div>
          {next.href && next.slug !== study.slug && (
            <nav aria-label="Next case study" className="sg-card mt-4 p-5">
              <p className="font-mono text-[12px] text-muted">next case study</p>
              <Link href={next.href} className="mt-1 block font-display text-[17px] font-semibold text-ink hover:text-accent">
                {next.shortTitle} →
              </Link>
            </nav>
          )}
        </aside>
      </div>
    </article>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="sg-card p-5 md:p-6">
      <h2 className="sg-h3 text-ink">{title}</h2>
      <div className="mt-3 text-[16px] text-muted">{children}</div>
    </section>
  );
}
