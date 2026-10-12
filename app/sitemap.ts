import type { MetadataRoute } from "next";
import { config, content } from "@/core/site";
import { sitemapFile } from "@/core/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapFile(content, config);
}
