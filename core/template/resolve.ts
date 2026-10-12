import { TEMPLATE_NAMES, type TemplateName } from "../../templates/_names";

export function isTemplateName(value: string): value is TemplateName {
  return (TEMPLATE_NAMES as readonly string[]).includes(value);
}

// SITE_TEMPLATE (env) wins over site.config.ts; anything unknown fails the build.
export function resolveTemplate(envValue: string | undefined, configValue: string): TemplateName {
  const fromEnv = envValue?.trim();
  const name = fromEnv ? fromEnv : configValue;
  if (!isTemplateName(name)) {
    const source = fromEnv ? "SITE_TEMPLATE" : "site.config.ts → template";
    throw new Error(`Unknown template "${name}" (from ${source}). Valid templates: ${TEMPLATE_NAMES.join(", ")}.`);
  }
  return name;
}
