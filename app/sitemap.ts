import type { MetadataRoute } from "next";
import { CLINIC_TYPES, TOOL_KEYS } from "@/content/healthcare";
import { INDUSTRIES } from "@/content/industries";
import { href } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/healthcare",
    ...CLINIC_TYPES.map((c) => `/healthcare/${c}`),
    ...TOOL_KEYS.map((t) => `/healthcare/${t}`),
    ...INDUSTRIES.map((i) => `/${i}`),
    "/projects",
    "/estimate",
    "/contact",
    "/ecabinet",
    "/privacy",
  ];
  return paths.map((p) => ({
    url: `${site.baseUrl}${href("en", p)}`,
    alternates: { languages: { "en-MY": `${site.baseUrl}${href("en", p)}`, "ms-MY": `${site.baseUrl}${href("ms", p)}` } },
    priority: p === "/" ? 1 : p.startsWith("/healthcare") ? 0.9 : 0.7,
  }));
}
