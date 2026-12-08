import type { Metadata } from "next";
import { site } from "@/config/site";
import { features, solutions } from "@/content/content";
import { publishedResources } from "@/content/resources";
export function absolute(path: string) { return new URL(path, site.url).href; }
export function metadata(title: string, description: string, path: string, index = true): Metadata {
  return {
    title, description,
    alternates: { canonical: absolute(path) },
    robots: { index: site.indexable && index, follow: site.indexable },
    openGraph: { title: title + " | " + site.name, description, url: absolute(path), siteName: site.name, locale: "en_LK", type: "website", images: [{ url: absolute("/social"), width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title, description, images: [absolute("/social")] },
  };
}
export function publicPages(): {path:string;lastModified?:string}[] {
  return [
    ...["/", "/features", "/solutions", "/pricing", "/how-it-works", "/about", "/contact", "/book-demo", "/faq"].map((path) => ({ path })),
    ...features.map(({slug}) => ({ path: "/features/" + slug })),
    ...solutions.map(({slug}) => ({ path: "/solutions/" + slug })),
    ...(["blog", "guides"] as const).flatMap((kind) => {
      const published = publishedResources(kind);
      return published.length ? [{path:"/" + kind}, ...published.map(({slug,updated,published}) => ({path:"/" + kind + "/" + slug,lastModified:updated || published}))] : [];
    }),
  ];
}
export const organizationId = absolute("/#organization");
export const softwareId = absolute("/#software");