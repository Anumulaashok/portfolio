import type { SectionProps } from "../../_contract";

export function Proof({ content }: SectionProps) {
  return (
    <section id="proof" aria-label="Highlights" className="sg-container pt-12 md:pt-16">
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {content.proof.map((item) => (
          <li key={item.label} className="sg-card p-5">
            <p className="font-display text-[clamp(30px,3.6vw,44px)] font-bold leading-none tracking-tight text-ink">
              {item.value}
              {item.unit && <span className="ml-1 text-[0.5em] font-semibold text-accent">{item.unit}</span>}
            </p>
            <p className="mt-2 text-[14px] leading-snug text-muted">{item.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
