import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Development preview: block indexing until launch is authorised (set NEXT_PUBLIC_ALLOW_INDEXING=true).
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${site.baseUrl}/sitemap.xml`,
  };
}
