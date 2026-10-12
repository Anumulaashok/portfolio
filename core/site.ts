import siteConfig from "@/site.config";
import { getContent } from "./content";
import { resolveTemplate } from "./template/resolve";

// Effective config: SITE_TEMPLATE (inlined at build time) overrides site.config.ts.
export const config = { ...siteConfig, template: resolveTemplate(process.env.SITE_TEMPLATE, siteConfig.template) };

export const content = getContent(config);
