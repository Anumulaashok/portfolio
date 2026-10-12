import type { Metadata, Viewport } from "next";
import { config, content } from "@/core/site";
import { loadTemplate } from "@/core/template/active";
import { buildCommands } from "@/core/command-palette/commands";
import { initialMode, themeInitScript, tokensCss } from "@/core/theme";
import { personJsonLd, siteMetadata, siteViewport } from "@/core/seo";
import { Analytics } from "@/core/analytics/Analytics";

export const metadata: Metadata = siteMetadata(content);

export async function generateViewport(): Promise<Viewport> {
  return siteViewport((await loadTemplate()).tokens);
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const T = await loadTemplate();
  return (
    <html
      lang="en"
      data-template={T.name}
      data-theme={initialMode(config, T.tokens)}
      className={T.htmlClassName}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: tokensCss(T.tokens) }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript(config, T.tokens) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(content)) }} />
      </head>
      <body>
        <T.Layout content={content} config={config} commands={buildCommands(content, config)}>
          {children}
        </T.Layout>
        {config.analytics.gaId && <Analytics gaId={config.analytics.gaId} />}
      </body>
    </html>
  );
}
