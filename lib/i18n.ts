export const LANGS = ["en", "ms"] as const;
export type Lang = (typeof LANGS)[number];
export type Localised<T> = Record<Lang, T>;

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/** Build an internal link. English has no prefix; BM lives under /ms. */
export function href(lang: Lang, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return clean;
  return clean === "/" ? "/ms" : `/ms${clean}`;
}

/** Same page in the other language (used by the language switcher). */
export function switchPath(currentPath: string, to: Lang): string {
  const bare = currentPath === "/ms" ? "/" : currentPath.startsWith("/ms/") ? currentPath.slice(3) : currentPath;
  return href(to, bare);
}

export const htmlLang: Localised<string> = { en: "en-MY", ms: "ms-MY" };

/** Define bilingual content. The BM object must match the English shape exactly. */
export function defineContent<T>(c: { en: T; ms: NoInfer<T> }): Localised<T> {
  return c;
}
