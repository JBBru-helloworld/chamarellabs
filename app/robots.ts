import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Search engines and AI assistants are welcome: being quoted by them is part of how firms find us.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/ingest/"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
