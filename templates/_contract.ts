import type { ReactNode } from "react";
import type { SiteConfig } from "@/core/config";
import type { SiteContent, CaseStudyView } from "@/core/content";
import type { Command } from "@/core/command-palette/commands";
import type { TemplateName } from "./_names";

export type ThemeMode = "dark" | "light";

// Required colour roles; templates may add extra roles (e.g. field-*, chart) as additional keys.
export type ColorTokens = {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  accentInk: string;
} & Record<string, string>;

export type TemplateTokens = {
  preferredMode: ThemeMode | "system";
  dark: ColorTokens;
  light: ColorTokens;
};

export type SectionProps = { content: SiteContent; config: SiteConfig };

export type LayoutProps = SectionProps & { commands: Command[]; children: ReactNode };

export type CaseStudyProps = SectionProps & { study: CaseStudyView; next: CaseStudyView };

type Component<P> = (props: P) => ReactNode | Promise<ReactNode>;

export type TemplateModule = {
  name: TemplateName;
  // next/font variable classes applied to <html>.
  htmlClassName: string;
  tokens: TemplateTokens;
  // Static files generated at build time and served at /t/<key> (e.g. a hero poster SVG).
  assets: Record<string, { contentType: string; body: () => string }>;
  Layout: Component<LayoutProps>;
  Hero: Component<SectionProps>;
  Proof: Component<SectionProps>;
  Work: Component<SectionProps>;
  Experience: Component<SectionProps>;
  Skills: Component<SectionProps>;
  Education: Component<SectionProps>;
  About: Component<SectionProps>;
  Contact: Component<SectionProps>;
  Footer: Component<SectionProps>;
  CaseStudy: Component<CaseStudyProps>;
};

export const CONTRACT_COMPONENTS = [
  "Layout",
  "Hero",
  "Proof",
  "Work",
  "Experience",
  "Skills",
  "Education",
  "About",
  "Contact",
  "Footer",
  "CaseStudy",
] as const satisfies readonly (keyof TemplateModule)[];

// What "@active-template" resolves to: a template, or (dev only) a resolver that picks one per request.
export type ActiveTemplateModule = TemplateModule | { resolve: () => Promise<TemplateModule> };
