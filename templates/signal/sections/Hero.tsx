import type { SectionProps } from "../../_contract";
import { RagDemo } from "../ui/RagDemo";
import { Chips } from "../ui/Chips";

export function Hero({ content }: SectionProps) {
  const { identity, resume, demo, skills, contact } = content;
  const genai = skills.find((s) => s.group === "GenAI")?.items.slice(0, 4) ?? [];
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line">
      <div className="sg-container grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:py-20">
        <div>
          <p className="sg-kicker">
            {identity.name} · {identity.role}
          </p>
          <h1 id="hero-title" className="sg-h1 mt-4 text-ink">
            {identity.heroLine1} <span className="text-accent">{identity.heroLine2}</span>
          </h1>
          <div className="mt-6 max-w-[52ch] space-y-1.5 text-[17px] text-muted">
            {identity.shortIntro.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-[10px] bg-accent px-5 py-2.5 text-[15px] font-semibold text-accent-ink hover:opacity-90">
              {contact.heading} <span aria-hidden="true">↗</span>
            </a>
            <a
              href={resume.viewUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center rounded-[10px] border border-line bg-surface px-5 py-2.5 text-[15px] font-semibold text-ink hover:border-accent"
            >
              View resume<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <Chips items={genai} className="mt-8" />
        </div>
        <RagDemo demo={demo} />
      </div>
    </section>
  );
}
