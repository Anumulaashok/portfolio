import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseStudyProps, SectionProps } from "../../_contract";
import { ContactForm } from "../ui/ContactForm";
import { CopyEmail } from "../ui/CopyEmail";
import { Diagram } from "../ui/Diagram";

const newTab = { target: "_blank", rel: "noopener" } as const;
const display = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="m-section">
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

export function Hero({ content }: SectionProps) {
  const { identity, contact, resume } = content;
  return (
    <header id="top" className="m-hero">
      <h1>{identity.name}</h1>
      <p className="m-headline">{identity.headline}</p>
      <p className="m-intro">{identity.shortIntro.join(" ")}</p>
      <ul className="m-links">
        <li>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        <li>
          <a href={contact.phoneHref}>{contact.phone}</a>
        </li>
        <li data-print-href={display(contact.linkedin)}>
          <a href={contact.linkedin} {...newTab}>
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li data-print-href={display(contact.github)}>
          <a href={contact.github} {...newTab}>
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li className="m-screen-only">
          <a href={resume.viewUrl} {...newTab}>
            Resume (PDF)<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </header>
  );
}

export function Proof({ content }: SectionProps) {
  return (
    <section id="proof" aria-label="Highlights" className="m-section">
      <ul className="m-proof">
        {content.proof.map((item) => (
          <li key={item.label}>
            <strong>
              {item.value}
              {item.unit && ` ${item.unit}`}
            </strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Work({ content }: SectionProps) {
  return (
    <Section id="work" title="Selected work">
      <ul className="m-entries">
        {content.caseStudies.map((study) => (
          <li key={study.slug} className="m-entry">
            <div className="m-entry-head">
              <h3>{study.href ? <Link href={study.href}>{study.shortTitle}</Link> : study.shortTitle}</h3>
              <span className="m-meta">{study.company}</span>
            </div>
            <p>{study.summary}</p>
            <p className="m-meta">Outcome: {study.rowOutcome}</p>
            <p className="m-stack">{study.stack.join(" · ")}</p>
          </li>
        ))}
        {content.standaloneProjects.map((project) => (
          <li key={project.title} className="m-entry">
            <div className="m-entry-head">
              <h3>
                {project.website ? (
                  <a href={project.website.url} {...newTab}>
                    {project.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <span className="m-meta">Independent</span>
            </div>
            <p>{project.description}</p>
            {project.note && <p className="m-meta">{project.note}</p>}
            <p className="m-stack">{project.stack.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Experience({ content }: SectionProps) {
  return (
    <Section id="experience" title="Experience">
      <ol className="m-entries">
        {content.experience.map((item) => (
          <li key={item.id} className="m-entry">
            <div className="m-entry-head">
              <h3>
                {item.role}, {item.company}
              </h3>
              <span className="m-meta">
                <time>{item.period}</time>
              </span>
            </div>
            <p className="m-meta">
              {item.companyNote} · {item.location}
            </p>
            <ul>
              {item.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {item.details.length > 0 && (
              <>
                <details className="m-details">
                  <summary>Show details ({item.details.length} more)</summary>
                  <ul>
                    {item.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </details>
                <ul className="m-print-only">
                  {item.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills({ content }: SectionProps) {
  return (
    <Section id="skills" title="Skills">
      <dl className="m-skills">
        {content.skills.map((group) => (
          <div key={group.group} style={{ display: "contents" }}>
            <dt>{group.group}</dt>
            <dd>{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Education({ content }: SectionProps) {
  return (
    <Section id="education" title="Education">
      <ul className="m-entries">
        {content.education.map((item) => (
          <li key={item.program} className="m-entry">
            <div className="m-entry-head">
              <h3>{item.program}</h3>
              <span className="m-meta">
                {item.period}
                {item.inProgress && " (in progress)"}
              </span>
            </div>
            <p className="m-meta">{item.school}</p>
          </li>
        ))}
        {content.certificates.map((cert) => (
          <li key={cert.name} className="m-entry">
            <div className="m-entry-head">
              <h3>{cert.name}</h3>
              <span className="m-meta">Certification</span>
            </div>
            <p className="m-meta">{cert.issuer}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function About({ content }: SectionProps) {
  return (
    <Section id="about" title="About">
      <div className="m-prose">
        {content.identity.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}

export function Contact({ content, config }: SectionProps) {
  const { contact, resume } = content;
  return (
    <Section id="contact" title={contact.heading}>
      <p>{contact.intro}</p>
      <ul className="m-links">
        <li>
          <a href={`mailto:${contact.email}`}>{contact.email}</a> <CopyEmail email={contact.email} />
        </li>
        <li>
          <a href={contact.phoneHref}>{contact.phone}</a>
        </li>
        <li className="m-screen-only">
          <a href={resume.viewUrl} {...newTab}>
            View resume<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li className="m-screen-only">
          <a href={resume.downloadUrl} rel="noopener">
            Download resume
          </a>
        </li>
      </ul>
      {config.features.contactForm && (
        <ContactForm formName={config.contactFormName} email={contact.email} successMessage={contact.successMessage} errorMessage={contact.errorMessage} />
      )}
    </Section>
  );
}

export function Footer({ content }: SectionProps) {
  return (
    <footer className="m-footer">
      <strong>{content.footer.line}.</strong>
      <p>
        © {new Date().getFullYear()} {content.identity.name} · {content.identity.location}
      </p>
    </footer>
  );
}

export function CaseStudy({ study, next }: CaseStudyProps) {
  const project = study.project;
  const blocks: [string, ReactNode][] = [
    ["Context", <p key="c">{study.context}</p>],
    ["Problem", <p key="p">{study.problem}</p>],
    ["My role", <p key="r">{study.role}</p>],
    [
      "Architecture",
      <figure key="a">
        <figcaption>{study.architecture}</figcaption>
        <div className="m-diagram">
          <Diagram diagram={study.diagram} idPrefix={`cs-${study.slug}`} />
        </div>
      </figure>,
    ],
    ["Key decisions & trade-offs", <ul key="d" style={{ paddingLeft: 20 }}>{study.decisions.map((d) => <li key={d}>{d}</li>)}</ul>],
    ["Results", <ul key="res" style={{ paddingLeft: 20 }}>{study.results.map((r) => <li key={r}>{r}</li>)}</ul>],
    ["Stack", <p key="s" className="m-stack">{study.stack.join(" · ")}</p>],
    ["What I'd do next", <p key="n">{study.next}</p>],
  ];
  return (
    <article>
      <header className="m-hero">
        <p className="m-meta">
          <Link href="/#work">← All work</Link> · {study.company}
        </p>
        <h1>{study.title}</h1>
        <p className="m-intro">{study.summary}</p>
        {(project?.website || project?.beta) && (
          <ul className="m-links">
            {project.website && (
              <li>
                <a href={project.website.url} {...newTab}>
                  {project.website.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {project.beta && (
              <li>
                <a href={project.beta.url} {...newTab}>
                  {project.beta.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                <span className="m-meta">— {project.beta.note}</span>
              </li>
            )}
          </ul>
        )}
      </header>
      {blocks.map(([title, body]) => (
        <section key={title} className="m-section" aria-label={title}>
          <h2>{title}</h2>
          {body}
        </section>
      ))}
      {next.href && next.slug !== study.slug && (
        <nav aria-label="Next case study" className="m-section">
          <h2>Next case study</h2>
          <Link href={next.href}>{next.shortTitle} →</Link>
        </nav>
      )}
    </article>
  );
}
