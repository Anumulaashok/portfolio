import active from "@active-template";
import type { TemplateModule } from "@/templates/_contract";

export async function loadTemplate(): Promise<TemplateModule> {
  return "resolve" in active ? active.resolve() : active;
}
