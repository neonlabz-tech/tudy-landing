import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { absolute } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) return { rules: { userAgent: "*", disallow: "/" } };
  const publicRules = { allow: "/", disallow: ["/api/", "/book-demo/thanks", "/login", "/portal"] };
  return { rules: [
    { userAgent: "*", ...publicRules },
    { userAgent: "OAI-SearchBot", ...publicRules },
    ...["GPTBot", "Google-Extended", "CCBot"].map((userAgent) => site.aiTraining ? { userAgent, ...publicRules } : { userAgent, disallow: "/" }),
  ], sitemap: absolute("/sitemap.xml"), host: site.url };
}