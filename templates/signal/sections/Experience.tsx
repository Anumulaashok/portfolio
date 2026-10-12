import type { SectionProps } from "../../_contract";
import { Chips } from "../ui/Chips";
import { Disclosure } from "../ui/Disclosure";
import { SectionHeader } from "./SectionHeader";

export function Experience({ content }: SectionProps) {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-title" className="sg-section border-t border-line focus:outline-none">
      <div className="sg-container">
        <SectionHeader id="experience-title" kicker="timeline" title="Experience" />
        <ol className="relative ml-1.5 border-l border-line">
          {content.experience.map((item) => (
            <li key={item.id} className="relative pb-10 pl-7 last:pb-0 md:pl-10">
              <span
                aria-hidden="true"
                className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-bg ${item.current ? "bg-accent" : "bg-muted"}`}
              />
              <div className="sg-card p-5 md:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="sg-h3 text-ink">
                    {item.role} <span className="text-muted">· {item.company}</span>
                  </h3>
                  <p className="font-mono text-[12px] text-muted">
                    <time>{item.period}</time>
                    {item.current && <span className="ml-2 rounded bg-accent-soft px-1.5 py-0.5 text-accent">current</span>}
                  </p>
                </div>
                <p className="mt-1 text-[14px] text-muted">
                  {item.companyNote} · {item.location}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] text-ink marker:text-accent">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <Disclosure items={item.details} />
                <Chips items={item.stack} className="mt-4" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
