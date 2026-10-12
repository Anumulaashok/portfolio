import type { ReactNode } from "react";
import type { SectionProps } from "../../_contract";
import { ContactForm } from "../ui/ContactForm";
import { CopyButton } from "../ui/CopyButton";
import { SectionHeader } from "./SectionHeader";

const newTab = { target: "_blank", rel: "noopener" } as const;

export function Contact({ content, config }: SectionProps) {
  const { contact, resume } = content;
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="sg-section border-t border-line focus:outline-none">
      <div className="sg-container grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          <SectionHeader id="contact-title" kicker="contact" title={contact.heading} intro={contact.intro} />
          <dl className="sg-card divide-y divide-line text-[15px]">
            <Row label="Email">
              <a href={`mailto:${contact.email}`} className="break-all font-medium text-ink hover:text-accent">
                {contact.email}
              </a>
              <CopyButton value={contact.email} label="Email" />
            </Row>
            <Row label="Phone">
              <a href={contact.phoneHref} className="font-medium text-ink hover:text-accent">
                {contact.phone}
              </a>
            </Row>
            <Row label="Profiles">
              <a href={contact.linkedin} {...newTab} className="font-medium text-ink hover:text-accent">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={contact.github} {...newTab} className="font-medium text-ink hover:text-accent">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Row>
            <Row label="Resume">
              <a href={resume.viewUrl} {...newTab} className="font-medium text-accent hover:underline">
                View ↗<span className="sr-only"> resume (opens in a new tab)</span>
              </a>
              <a href={resume.downloadUrl} rel="noopener" className="font-medium text-accent hover:underline">
                Download PDF
              </a>
            </Row>
          </dl>
        </div>
        {config.features.contactForm && (
          <div className="lg:pt-[92px]">
            <ContactForm
              formName={config.contactFormName}
              email={contact.email}
              successMessage={contact.successMessage}
              errorMessage={contact.errorMessage}
            />
          </div>
        )}
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5">
      <dt className="w-20 shrink-0 text-[13px] text-muted">{label}</dt>
      <dd className="flex flex-wrap items-center gap-3">{children}</dd>
    </div>
  );
}
