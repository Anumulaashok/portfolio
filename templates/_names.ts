// Add a template: create templates/<name>/ implementing _contract.ts, then add <name> here.
export const TEMPLATE_NAMES = ["cinematic", "signal", "minimal"] as const;

export type TemplateName = (typeof TEMPLATE_NAMES)[number];
