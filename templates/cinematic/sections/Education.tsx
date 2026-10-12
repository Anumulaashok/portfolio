import type { SectionProps } from "../../_contract";

export function Education({ content }: SectionProps) {
  return (
    <section id="education" tabIndex={-1} aria-labelledby="education-title" className="section-y gutter border-t border-line focus:outline-none">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <h2 id="education-title" data-reveal className="display-lg text-ink">
          Education
        </h2>
        <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
          <ul data-reveal className="divide-y divide-line border-y border-line">
            {content.education.map((item) => (
              <li key={item.program} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <div>
                  <p className="text-[16px] font-medium text-ink">{item.program}</p>
                  <p className="text-[14px] text-muted">{item.school}</p>
                </div>
                <p className="text-[14px] text-muted">
                  {item.period}
                  {item.inProgress && <span className="ml-2 text-accent">· In progress</span>}
                </p>
              </li>
            ))}
          </ul>
          {content.certificates.length > 0 && (
            <div data-reveal>
              <h3 className="eyebrow">Certification</h3>
              <ul className="mt-4 border-t border-line">
                {content.certificates.map((cert) => (
                  <li key={cert.name} className="py-4">
                    <p className="text-[16px] font-medium text-ink">{cert.name}</p>
                    <p className="text-[14px] text-muted">{cert.issuer}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
