import { config, content } from "@/core/site";
import { loadTemplate } from "@/core/template/active";
import type { SectionId } from "@/core/config";
import type { TemplateModule } from "@/templates/_contract";

const SECTION_COMPONENTS = {
  hero: "Hero",
  proof: "Proof",
  work: "Work",
  experience: "Experience",
  skills: "Skills",
  education: "Education",
  about: "About",
  contact: "Contact",
} as const satisfies Record<SectionId, keyof TemplateModule>;

export default async function Home() {
  const T = await loadTemplate();
  return config.sections.map((id) => {
    const Section = T[SECTION_COMPONENTS[id]];
    return <Section key={id} content={content} config={config} />;
  });
}
