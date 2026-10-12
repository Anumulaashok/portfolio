import type { Metadata, MetadataRoute, Viewport } from "next";
import type { TemplateTokens } from "@/templates/_contract";
import type { SiteConfig } from "../config";
import type { CaseStudyView, SiteContent } from "../content";

export function siteMetadata(content: SiteContent): Metadata {
  const { site, identity } = content;
  const og = { url: site.ogImage.path, width: site.ogImage.width, height: site.ogImage.height, alt: site.ogImage.alt };
  return {
    metadataBase: new URL(site.url),
    title: site.title,
    description: site.description,
    alternates: { canonical: "/" },
    keywords: site.keywords,
    authors: [{ name: identity.name, url: site.url }],
    openGraph: {
      title: site.title,
      description: site.description,
      url: site.url,
      siteName: `${identity.name} — Portfolio`,
      locale: "en_US",
      type: "website",
      images: [og],
    },
    twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [og.url] },
    robots: { index: true, follow: true },
  };
}

export function caseStudyMetadata(content: SiteContent, study: CaseStudyView): Metadata {
  const title = `${study.title} — ${content.identity.name}`;
  const path = `/work/${study.slug}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: path },
    openGraph: { title, description: study.summary, url: path, type: "article" },
    twitter: { title, description: study.summary },
  };
}

export function siteViewport(tokens: TemplateTokens): Viewport {
  return {
    themeColor: [
      { media: "(prefers-color-scheme: dark)", color: tokens.dark.bg },
      { media: "(prefers-color-scheme: light)", color: tokens.light.bg },
    ],
  };
}

export function personJsonLd(content: SiteContent) {
  const { site, identity, contact } = content;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: identity.name,
    alternateName: identity.legalName,
    jobTitle: identity.role,
    url: site.url,
    image: `${site.url}${site.ogImage.path}`,
    sameAs: [contact.linkedin, contact.github],
    email: `mailto:${contact.email}`,
    telephone: contact.phoneHref.replace("tel:", ""),
    address: { "@type": "PostalAddress", addressLocality: identity.location.split(",")[0], addressCountry: "IN" },
    knowsAbout: site.knowsAbout,
    worksFor: { "@type": "Organization", name: site.worksFor },
  };
}

export function robotsFile(content: SiteContent): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/__forms.html" },
    sitemap: `${content.site.url}/sitemap.xml`,
  };
}

export function sitemapFile(content: SiteContent, config: SiteConfig): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: content.site.url, lastModified, priority: 1 },
    ...(config.features.caseStudyPages
      ? content.caseStudies.map((s) => ({ url: `${content.site.url}/work/${s.slug}`, lastModified, priority: 0.8 }))
      : []),
  ];
}
