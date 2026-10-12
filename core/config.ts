import { z } from "zod";
import { TEMPLATE_NAMES } from "../templates/_names";

export const SECTION_IDS = ["hero", "proof", "work", "experience", "skills", "education", "about", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const siteConfigSchema = z.object({
  template: z.enum(TEMPLATE_NAMES),
  theme: z.object({
    // "template" uses the active template's preferred mode; "system" follows prefers-color-scheme.
    defaultMode: z.enum(["dark", "light", "system", "template"]),
    allowToggle: z.boolean(),
  }),
  sections: z
    .array(z.enum(SECTION_IDS))
    .min(1)
    .refine((s) => new Set(s).size === s.length, "Sections must not repeat"),
  features: z.object({
    commandPalette: z.boolean(),
    contactForm: z.boolean(),
    heroAnimation: z.boolean(),
    caseStudyPages: z.boolean(),
  }),
  analytics: z.object({ gaId: z.string().regex(/^G-[A-Z0-9]+$/).nullable() }),
  contactFormName: z.string().regex(/^[a-z-]+$/),
});

export type SiteConfigInput = z.input<typeof siteConfigSchema>;
export type SiteConfig = z.output<typeof siteConfigSchema>;

export function defineSiteConfig(input: SiteConfigInput): SiteConfig {
  const result = siteConfigSchema.safeParse(input);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  • ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`site.config.ts failed validation:\n${issues}`);
  }
  return result.data;
}
