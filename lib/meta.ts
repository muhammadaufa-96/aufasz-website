import type { Metadata } from "next";
import { href, type Lang } from "./i18n";
import { site } from "./site";

/** Unique title/description, canonical URL and hreflang alternates for one page. */
export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  const en = href("en", path);
  const ms = href("ms", path);
  return {
    title,
    description,
    metadataBase: new URL(site.baseUrl),
    alternates: {
      canonical: lang === "en" ? en : ms,
      languages: { "en-MY": en, "ms-MY": ms, "x-default": en },
    },
    openGraph: { title, description, locale: lang === "en" ? "en_MY" : "ms_MY", type: "website", siteName: "Enoxin" },
  };
}
