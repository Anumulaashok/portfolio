import type { SectionProps } from "../../_contract";

export function About({ content }: SectionProps) {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="section-y gutter border-t border-line focus:outline-none">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <h2 id="about-title" data-reveal className="display-lg text-ink">
          About
        </h2>
        <div data-reveal className="prose-measure space-y-5 text-[clamp(18px,1.6vw,21px)] leading-relaxed text-ink">
          {content.identity.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
