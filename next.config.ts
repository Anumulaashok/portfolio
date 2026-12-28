import path from "node:path";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import type { NextConfig } from "next";
import siteConfig from "./site.config";
import { resolveTemplate } from "./core/template/resolve";

export default function config(phase: string): NextConfig {
  const template = resolveTemplate(process.env.SITE_TEMPLATE ?? "minimal", siteConfig.template);
  // Dev server gets a switcher that honours ?template=<name>; builds alias exactly one template folder.
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  const target = isDev ? "_dev" : template;
  const templateDir = path.join(process.cwd(), "templates", target);

  return {
    // Static export forbids cookies(), which the dev switcher needs.
    output: isDev ? undefined : "export",
    images: { unoptimized: true },
    env: { SITE_TEMPLATE: template },
    turbopack: { resolveAlias: { "@active-template": `./templates/${target}/index.ts` } },
    webpack(webpackConfig) {
      webpackConfig.resolve.alias = { ...webpackConfig.resolve.alias, "@active-template": templateDir };
      return webpackConfig;
    },
  };
}
