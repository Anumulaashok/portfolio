import type { SectionProps } from "../../_contract";
import { SectionHeader } from "./SectionHeader";

export function Education({ content }: SectionProps) {
  return (
    <section id="education" tabIndex={-1} aria-labelledby="education-title" className="sg-section border-t border-line focus:outline-none">
      <div className="sg-container">
        <SectionHeader id="education-title" kicker="learning" title="Education" />
        <ul className="grid gap-4 md:grid-cols-3">
          {content.education.map((item) => (
            <li key={item.program} className="sg-card p-5">
              <p className="font-mono text-[12px] text-muted">
                {item.period}
                {item.inProgress && <span className="ml-2 rounded bg-accent-soft px-1.5 py-0.5 text-accent">in progress</span>}
              </p>
              <h3 className="sg-h3 mt-2 text-ink">{item.program}</h3>
              <p className="mt-1 text-[15px] text-muted">{item.school}</p>
            </li>
          ))}
        </ul>
        {content.certificates.length > 0 && (
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {content.certificates.map((cert) => (
              <li key={cert.name} className="sg-card p-5">
                <p className="font-mono text-[12px] text-muted">certification</p>
                <h3 className="sg-h3 mt-2 text-ink">{cert.name}</h3>
                <p className="mt-1 text-[15px] text-muted">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
