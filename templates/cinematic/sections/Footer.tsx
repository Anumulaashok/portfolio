import type { SectionProps } from "../../_contract";

const external = { target: "_blank", rel: "noopener" } as const;

export function Footer({ content }: SectionProps) {
  const { contact, resume, identity, footer } = content;
  const links = [
    { label: contact.email, href: `mailto:${contact.email}` },
    { label: contact.phone, href: contact.phoneHref },
    { label: "Resume", href: resume.viewUrl, ...external },
    { label: "LinkedIn", href: contact.linkedin, ...external },
    { label: "GitHub", href: contact.github, ...external },
  ];

  return (
    <footer className="gutter border-t border-line pb-10 pt-24 md:pt-32">
      <p data-reveal className="display-xl max-w-[14ch] text-ink">
        {footer.line}
        <span className="text-accent">.</span>
      </p>
      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
        {links.map(({ label, ...rest }) => (
          <li key={label}>
            <a
              {...rest}
              className="text-ink underline decoration-line underline-offset-[6px] transition-colors duration-200 ease-out hover:text-accent hover:decoration-accent"
            >
              {label}
              {"target" in rest && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-16 text-[13px] text-muted">
        © {new Date().getFullYear()} {identity.name} · {identity.location}
      </p>
    </footer>
  );
}
