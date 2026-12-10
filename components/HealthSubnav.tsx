"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CLINIC_TYPES, healthcare, TOOL_KEYS } from "@/content/healthcare";
import { href, type Lang } from "@/lib/i18n";

export function HealthSubnav({ lang }: { lang: Lang }) {
  const t = healthcare[lang];
  const raw = usePathname() ?? "/";
  const path = raw.replace(/^\/(en|ms)(?=\/|$)/, "") || "/";
  const item = (p: string, label: string) => {
    const active = path === p;
    return (
      <li key={p}>
        <Link
          href={href(lang, p)}
          aria-current={active ? "page" : undefined}
          className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 text-[0.9rem] transition-colors ${
            active ? "bg-midnight font-semibold text-white" : "text-midnight/75 hover:bg-midnight/5 hover:text-midnight"
          }`}
        >
          {label}
        </Link>
      </li>
    );
  };

  return (
    <nav aria-label="ezclinic" className="sticky top-16 z-30 border-b border-midnight/10 bg-paper/95 backdrop-blur lg:top-[72px]">
      <div className="mx-auto flex max-w-[1240px] items-center gap-4 px-5 sm:px-8">
        <Link href={href(lang, "/healthcare")} className="flex shrink-0 items-baseline gap-1.5 py-3" aria-current={path === "/healthcare" ? "page" : undefined}>
          <span className="font-display text-xl font-extrabold tracking-tight text-midnight">ezclinic</span>
          <span className="text-[0.8rem] text-midnight/70">{t.hero.brandBy}</span>
        </Link>
        <div className="no-scrollbar -mr-5 flex-1 overflow-x-auto sm:-mr-8">
          <ul className="flex items-center gap-1 py-2 pr-5">
            <li aria-hidden className="mx-1 h-5 w-px bg-midnight/15" />
            {CLINIC_TYPES.map((c) => item(`/healthcare/${c}`, t.clinics[c].short))}
            <li aria-hidden className="mx-1 h-5 w-px bg-midnight/15" />
            {TOOL_KEYS.map((k) => item(`/healthcare/${k}`, t.tools[k].name))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
