import type { SiteConfig, SectionId } from "../config";
import type { SiteContent } from "../content";

export type Command = {
  id: string;
  label: string;
  group: "Jump to" | "Contact" | "Resume" | "Preferences";
  hint?: string;
} & (
  | { kind: "navigate"; href: string }
  | { kind: "external"; href: string }
  | { kind: "copy"; value: string; toast: string }
  | { kind: "theme" }
);

const JUMP_LABELS: Partial<Record<SectionId, string>> = {
  work: "Selected work",
  experience: "Experience",
  skills: "Skills",
  education: "Education",
  about: "About",
  contact: "Contact",
};

export function buildCommands(content: SiteContent, config: SiteConfig): Command[] {
  if (!config.features.commandPalette) return [];
  const { contact, resume } = content;
  const jumps: Command[] = config.sections.flatMap((id) => {
    const label = JUMP_LABELS[id];
    return label ? [{ id: `jump-${id}`, label, group: "Jump to" as const, kind: "navigate" as const, href: `/#${id}` }] : [];
  });
  return [
    ...jumps,
    { id: "copy-email", label: "Copy email address", hint: contact.email, group: "Contact", kind: "copy", value: contact.email, toast: "Email copied to clipboard" },
    { id: "email", label: "Send an email", hint: contact.email, group: "Contact", kind: "external", href: `mailto:${contact.email}` },
    { id: "call", label: "Call phone", hint: contact.phone, group: "Contact", kind: "external", href: contact.phoneHref },
    { id: "linkedin", label: "Open LinkedIn", group: "Contact", kind: "external", href: contact.linkedin },
    { id: "github", label: "Open GitHub", group: "Contact", kind: "external", href: contact.github },
    { id: "resume-view", label: "Open resume", hint: "Google Drive", group: "Resume", kind: "external", href: resume.viewUrl },
    { id: "resume-download", label: "Download resume (PDF)", group: "Resume", kind: "external", href: resume.downloadUrl },
    ...(config.theme.allowToggle
      ? [{ id: "theme", label: "Toggle light / dark theme", group: "Preferences" as const, kind: "theme" as const }]
      : []),
  ];
}

export function filterCommands(commands: Command[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return commands;
  return commands.filter((c) => `${c.label} ${c.group} ${c.hint ?? ""}`.toLowerCase().includes(q));
}
