import type { MetadataRoute } from "next";
import { pages, site } from "@/lib/site";
import { posts } from "@/content/blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p.path === "/" ? "" : p.path}`,
      lastModified: new Date("2026-12-18"),
      priority: p.priority,
    })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 })),
  ];
}
