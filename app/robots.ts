import type { MetadataRoute } from "next";
import { content } from "@/core/site";
import { robotsFile } from "@/core/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return robotsFile(content);
}
