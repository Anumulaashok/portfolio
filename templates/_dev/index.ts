import { createElement, Fragment } from "react";
import { cookies } from "next/headers";
import type { LayoutProps, TemplateModule } from "../_contract";
import { TEMPLATE_NAMES, type TemplateName } from "../_names";
import { resolveTemplate } from "@/core/template/resolve";
import siteConfig from "@/site.config";
import cinematic from "../cinematic";
import signal from "../signal";
import minimal from "../minimal";
import { TemplateQuerySync } from "./TemplateQuerySync";

// Only aliased by `next dev`; production builds point @active-template at a single template folder.
const templates: Record<TemplateName, TemplateModule> = { cinematic, signal, minimal };

const withSync = (template: TemplateModule): TemplateModule => ({
  ...template,
  Layout: (props: LayoutProps) =>
    createElement(
      Fragment,
      null,
      createElement(TemplateQuerySync, { current: template.name, valid: TEMPLATE_NAMES }),
      createElement(template.Layout, props)
    ),
});

const devTemplate = {
  resolve: async () => {
    const fallback = resolveTemplate(process.env.SITE_TEMPLATE, siteConfig.template);
    // cookies() throws outside a request scope (e.g. generateStaticParams).
    let chosen: string | undefined;
    try {
      chosen = (await cookies()).get("site-template")?.value;
    } catch {}
    const name = chosen && chosen in templates ? (chosen as TemplateName) : fallback;
    return withSync(templates[name]);
  },
};

export default devTemplate;
