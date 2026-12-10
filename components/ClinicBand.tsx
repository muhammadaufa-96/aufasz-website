"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { CLINIC_TYPES, healthcare } from "@/content/healthcare";
import { home } from "@/content/home";
import { formatRM } from "@/lib/estimator";
import { href, type Lang } from "@/lib/i18n";
import type { ClinicType } from "@/lib/planner";
import { buttonClass } from "./ui";
import { useEstimate } from "./tools/useEstimate";

/** Homepage healthcare band: clinic type tabs + a live rough range. Uses the light clinic theme as a preview of /healthcare. */
export function ClinicBand({ lang }: { lang: Lang }) {
  const t = home[lang].clinic;
  const h = healthcare[lang];
  const [type, setType] = useState<ClinicType>("gp");
  const [area, setArea] = useState(1200);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();
  const est = useEstimate({ industry: type, areaSqft: area, spec: "signature", condition: "light" });
  const r = est.result;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + CLINIC_TYPES.length) % CLINIC_TYPES.length;
    setType(CLINIC_TYPES[next]);
    tabs.current[next]?.focus();
  };

  const c = h.clinics[type];
  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <div>
        <div role="tablist" aria-label={t.tabsLabel} className="flex flex-wrap gap-2">
          {CLINIC_TYPES.map((k, i) => (
            <button
              key={k}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${id}-tab-${k}`}
              aria-selected={type === k}
              aria-controls={`${id}-panel`}
              tabIndex={type === k ? 0 : -1}
              onClick={() => setType(k)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-11 rounded-full border px-5 text-[0.95rem] font-semibold transition-colors ${
                type === k ? "border-midnight bg-midnight text-white" : "border-midnight/20 text-midnight hover:border-midnight/60"
              }`}
            >
              {h.clinics[k].short}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${type}`} className="mt-8">
          <h3 className="text-2xl font-bold">{c.name}</h3>
          <p className="mt-3 max-w-[62ch] text-midnight/80">{c.lead}</p>
          <p className="mt-7 text-[0.9rem] font-semibold">{t.spacesTitle}</p>
          <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {c.spaces.map((s) => (
              <li key={s} className="flex items-baseline gap-3 border-b border-midnight/10 pb-2">
                <span aria-hidden className="inline-block h-2.5 w-2.5 shrink-0 translate-y-[1px] border border-midnight/60" />
                {s}
              </li>
            ))}
          </ul>
          <Link href={href(lang, `/healthcare/${type}`)} className="mt-7 inline-flex min-h-11 items-center font-semibold text-clinic-deep underline decoration-clinic/40 underline-offset-4 hover:decoration-clinic">
            {t.open} {c.name}
          </Link>
        </div>
      </div>

      <div className="self-start rounded-2xl bg-white p-6 shadow-[0_1px_0_rgba(22,26,56,0.08),0_20px_40px_-24px_rgba(22,26,56,0.35)] sm:p-8">
        <p className="font-display text-lg font-bold">{t.miniTitle}</p>
        <label htmlFor={`${id}-area`} className="mt-5 flex items-baseline justify-between text-[0.9rem]">
          <span>{t.miniArea}</span>
          <span className="font-semibold tabular-nums">{area.toLocaleString(lang === "ms" ? "ms-MY" : "en-MY")} sqft</span>
        </label>
        <input
          id={`${id}-area`}
          type="range"
          min={400}
          max={4000}
          step={100}
          value={area}
          onChange={(e) => setArea(Number(e.target.value))}
          className="mt-3 w-full text-clinic"
        />
        <output htmlFor={`${id}-area`} aria-live="polite" className="mt-6 block">
          <span
            className={`block font-display text-[clamp(1.45rem,2.3vw,1.85rem)] font-bold tabular-nums leading-tight transition-opacity ${est.status === "loading" ? "opacity-50" : ""}`}
            data-testid="mini-range"
          >
            {r ? `${formatRM(r.min, lang)} – ${formatRM(r.max, lang)}` : "RM–"}
          </span>
          <span className="mt-1 block text-[0.85rem] text-midnight/70">
            {h.clinics[type].name}. {t.miniNote}
          </span>
        </output>
        <Link href={href(lang, `/healthcare/calculator?type=${type}&area=${area}`)} className={`${buttonClass("clinic")} mt-6 w-full`}>
          {t.miniCta}
        </Link>
      </div>
    </div>
  );
}
