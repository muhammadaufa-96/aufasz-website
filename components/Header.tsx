"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { common } from "@/content/common";
import { INDUSTRIES } from "@/content/industries";
import { href, LANGS, switchPath, type Lang } from "@/lib/i18n";
import { buttonClass } from "./ui";

/** Path without any language prefix, whatever form usePathname returns after the proxy rewrite. */
function barePath(p: string | null): string {
  if (!p) return "/";
  const m = p.match(/^\/(en|ms)(?=\/|$)/);
  const rest = m ? p.slice(m[0].length) : p;
  return rest || "/";
}

export function Header({ lang, ecabinetHref }: { lang: Lang; ecabinetHref: string }) {
  const t = common[lang];
  const path = barePath(usePathname());
  const [menuOpen, setMenuOpen] = useState(false);
  const [commercialOpen, setCommercialOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false);
    setCommercialOpen(false);
  }, [path]);

  // Mobile menu: Escape closes, body does not scroll behind it, focus moves into the panel
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Desktop dropdown: close on outside click or Escape
  useEffect(() => {
    if (!commercialOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!dropdown.current?.contains(e.target as Node)) setCommercialOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCommercialOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [commercialOpen]);

  const is = (p: string) => path === p || path.startsWith(`${p}/`);
  const current = (p: string) => (is(p) ? ("page" as const) : undefined);
  const inCommercial = INDUSTRIES.some((i) => is(`/${i}`));
  const navLink = "rounded-sm px-3 py-2 text-[0.95rem] text-silver transition-colors hover:text-white aria-[current=page]:text-white";

  const langSwitch = (
    <div role="group" aria-label={t.nav.language} className="flex items-center rounded-full border border-white/20 p-0.5 text-[0.8rem] font-semibold">
      {LANGS.map((l) => (
        <Link
          key={l}
          href={switchPath(href(lang, path), l)}
          hrefLang={l === "en" ? "en-MY" : "ms-MY"}
          lang={l === "en" ? "en" : "ms"}
          aria-current={l === lang ? "true" : undefined}
          className={`min-w-10 rounded-full px-2.5 py-1.5 text-center ${l === lang ? "bg-white text-midnight" : "text-silver hover:text-white"}`}
        >
          {l === "en" ? "EN" : "BM"}
        </Link>
      ))}
    </div>
  );

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-white/10 bg-midnight/95 backdrop-blur supports-[backdrop-filter]:bg-midnight/85">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px]">
        <Link href={href(lang, "/")} className="shrink-0" aria-label="Enoxin home">
          <Image src="/brand/enoxin-logo-white.png" alt="Enoxin: Renovate like corporate, price like DIY" width={682} height={177} priority className="h-9 w-auto lg:h-10" />
        </Link>

        <nav aria-label={t.nav.main} className="hidden items-center gap-1 lg:flex">
          <Link href={href(lang, "/healthcare")} aria-current={current("/healthcare")} className={`${navLink} font-semibold text-white`}>
            {t.nav.healthcare}
          </Link>
          <div ref={dropdown} className="relative">
            <button
              type="button"
              aria-expanded={commercialOpen}
              aria-controls="commercial-menu"
              onClick={() => setCommercialOpen((o) => !o)}
              className={`${navLink} inline-flex items-center gap-1.5 ${inCommercial ? "text-white" : ""}`}
            >
              {t.nav.commercial}
              <svg aria-hidden width="10" height="6" viewBox="0 0 10 6" className={`transition-transform ${commercialOpen ? "rotate-180" : ""}`}>
                <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <ul
              id="commercial-menu"
              hidden={!commercialOpen}
              className="absolute left-0 top-full mt-2 w-64 rounded-lg border border-white/10 bg-midnight-2 p-2 shadow-2xl shadow-black/40"
            >
              {INDUSTRIES.map((i) => (
                <li key={i}>
                  <Link href={href(lang, `/${i}`)} aria-current={current(`/${i}`)} className="block rounded-md px-3 py-2.5 text-[0.95rem] text-silver hover:bg-white/5 hover:text-white aria-[current=page]:text-white">
                    {t.industries[i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <a href={ecabinetHref} className={navLink}>
            {t.nav.ecabinet}
          </a>
          <Link href={href(lang, "/projects")} aria-current={current("/projects")} className={navLink}>
            {t.nav.projects}
          </Link>
          <Link href={href(lang, "/contact")} aria-current={current("/contact")} className={navLink}>
            {t.nav.contact}
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {langSwitch}
          <Link href={href(lang, "/estimate")} className={`${buttonClass("light")} !min-h-10 !px-5`}>
            {t.nav.cta}
          </Link>
        </div>

        <button
          ref={menuButton}
          type="button"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-[0.9rem] font-semibold text-white lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg aria-hidden width="16" height="12" viewBox="0 0 16 12">
            {menuOpen ? (
              <path d="M2 1l12 10M14 1L2 11" stroke="currentColor" strokeWidth="1.6" />
            ) : (
              <path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="1.6" />
            )}
          </svg>
          {menuOpen ? t.nav.close : t.nav.menu}
        </button>
      </div>
    </header>

      <div
        id="mobile-menu"
        ref={panel}
        hidden={!menuOpen}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
        }}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        className="fixed inset-0 z-50 overflow-y-auto bg-midnight lg:hidden"
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5 sm:px-8">
          <Image src="/brand/enoxin-logo-white.png" alt="" width={682} height={177} className="h-9 w-auto" />
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              menuButton.current?.focus();
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-[0.9rem] font-semibold text-white"
          >
            <svg aria-hidden width="14" height="14" viewBox="0 0 14 14"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" /></svg>
            {t.nav.close}
          </button>
        </div>
        <nav aria-label={t.nav.main} className="mx-auto max-w-[1240px] px-5 pb-10 pt-6 sm:px-8">
          <Link href={href(lang, "/healthcare")} aria-current={current("/healthcare")} className="block rounded-lg bg-white/5 px-4 py-4">
            <span className="block font-display text-2xl font-bold text-white">{t.nav.healthcare}</span>
            <span className="text-[0.9rem] text-silver">ezclinic by Enoxin</span>
          </Link>
          <p className="mt-7 px-1 text-[0.85rem] text-steel">{t.nav.commercial}</p>
          <ul className="mt-2 divide-y divide-white/10 border-y border-white/10">
            {INDUSTRIES.map((i) => (
              <li key={i}>
                <Link href={href(lang, `/${i}`)} aria-current={current(`/${i}`)} className="block px-1 py-3.5 text-lg text-white">
                  {t.industries[i]}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-1">
            {[
              [ecabinetHref, t.nav.ecabinet, "/ecabinet"],
              [href(lang, "/projects"), t.nav.projects, "/projects"],
              [href(lang, "/contact"), t.nav.contact, "/contact"],
            ].map(([h, label, p]) => (
              <li key={p}>
                {p === "/ecabinet" ? (
                  <a href={h} className="block px-1 py-2.5 text-lg text-silver">
                    {label}
                  </a>
                ) : (
                  <Link href={h} aria-current={current(p)} className="block px-1 py-2.5 text-lg text-silver aria-[current=page]:text-white">
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            {langSwitch}
            <Link href={href(lang, "/estimate")} className={buttonClass("light")}>
              {t.nav.cta}
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
