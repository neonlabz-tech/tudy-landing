import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { absolute, publicPages } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return site.indexable ? publicPages().map(({ path, ...rest }) => ({ url: absolute(path), ...rest })) : [];
}