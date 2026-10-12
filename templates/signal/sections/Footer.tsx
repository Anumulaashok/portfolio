import type { SectionProps } from "../../_contract";

export function Footer({ content }: SectionProps) {
  const { identity, contact, resume, footer } = content;
  const links = [
    { label: "Email", href: `mailto:${contact.email}`, external: false },
    { label: "LinkedIn", href: contact.linkedin, external: true },
    { label: "GitHub", href: contact.github, external: true },
    { label: "Resume", href: resume.viewUrl, external: true },
  ];
  return (
    <footer className="border-t border-line bg-surface">
      <div className="sg-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-[22px] font-bold text-ink">{footer.line}.</p>
          <p className="mt-1 text-[14px] text-muted">
            © {new Date().getFullYear()} {identity.name} · {identity.location}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})} className="font-medium text-ink hover:text-accent">
                {l.label}
                {l.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
