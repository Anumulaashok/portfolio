import type { SectionProps } from "../../_contract";
import { SectionHeader } from "./SectionHeader";

export function About({ content }: SectionProps) {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="sg-section border-t border-line focus:outline-none">
      <div className="sg-container">
        <SectionHeader id="about-title" kicker="background" title="About" />
        <div className="sg-card max-w-[820px] space-y-4 p-6 text-[17px] text-ink md:p-8">
          {content.identity.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
