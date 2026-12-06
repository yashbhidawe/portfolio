import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";

// Single-page site; no lastModified since a per-build timestamp is ignored by Google anyway.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteConfig.url}/` }];
}
