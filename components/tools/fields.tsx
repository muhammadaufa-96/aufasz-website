"use client";

import type { ReactNode } from "react";
import { useId } from "react";
import { common } from "@/content/common";
import { tools } from "@/content/tools";
import type { Lang } from "@/lib/i18n";

export type Accent = "clinic" | "midnight";
const ring: Record<Accent, string> = {
  clinic: "has-[:checked]:border-clinic has-[:checked]:bg-clinic/[0.06] has-[:checked]:ring-1 has-[:checked]:ring-clinic",
  midnight: "has-[:checked]:border-midnight has-[:checked]:bg-midnight/[0.04] has-[:checked]:ring-1 has-[:checked]:ring-midnight",
};

export function Fieldset({ legend, hint, error, children }: { legend: string; hint?: string; error?: string; children: ReactNode }) {
  const id = useId();
  return (
    <fieldset className="border-t border-midnight/10 pt-6" aria-describedby={hint || error ? `${id}-d` : undefined}>
      <legend className="float-left w-full font-display text-[1.05rem] font-bold">{legend}</legend>
      <div className="clear-both" />
      {(hint || error) && (
        <p id={`${id}-d`} className={`mt-1 text-[0.88rem] ${error ? "font-medium text-[#a12a2a]" : "text-midnight/70"}`}>
          {error ?? hint}
        </p>
      )}
      <div className="mt-3">{children}</div>
    </fieldset>
  );
}

export function Choices<K extends string>({
  name,
  value,
  onChange,
  options,
  accent = "clinic",
  columns = 3,
}: {
  name: string;
  value: K;
  onChange: (k: K) => void;
  options: Array<{ key: K; label: string; hint?: string }>;
  accent?: Accent;
  columns?: 2 | 3 | 4;
}) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4" }[columns];
  return (
    <div className={`grid gap-2 ${cols}`}>
      {options.map((o) => (
        <label
          key={o.key}
          className={`flex min-h-11 cursor-pointer flex-col justify-center rounded-lg border border-midnight/15 bg-white px-4 py-3 transition-colors hover:border-midnight/40 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-clinic ${ring[accent]}`}
        >
          <input type="radio" name={name} value={o.key} checked={value === o.key} onChange={() => onChange(o.key)} className="sr-only" />
          <span className="font-semibold leading-tight">{o.label}</span>
          {o.hint && <span className="mt-0.5 text-[0.84rem] leading-snug text-midnight/70">{o.hint}</span>}
        </label>
      ))}
    </div>
  );
}

export function Stepper({ id, value, onChange, min = 0, max = 12, label }: { id: string; value: number; onChange: (n: number) => void; min?: number; max?: number; label: string }) {
  const btn = "flex h-11 w-11 items-center justify-center rounded-full border border-midnight/20 text-xl leading-none hover:border-midnight disabled:opacity-30";
  return (
    <div className="flex items-center gap-3">
      <button type="button" className={btn} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`${label} −1`}>
        −
      </button>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value === "" ? min : Math.floor(Number(e.target.value)))}
        className="h-11 w-16 rounded-lg border border-midnight/20 bg-white text-center font-semibold tabular-nums"
        aria-label={label}
      />
      <button type="button" className={btn} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`${label} +1`}>
        +
      </button>
    </div>
  );
}

export function MockNotice({ lang, copy, tag }: { lang: Lang; copy?: { title: string; text: string }; tag?: string }) {
  const t = copy ?? tools[lang].mockBanner;
  return (
    <div role="note" className="flex gap-3 rounded-xl border border-dashed border-warn/50 bg-[#fff8e8] px-5 py-4 text-[0.92rem] text-[#5b3d00]">
      <span className="mt-0.5 inline-flex h-5 shrink-0 items-center rounded-sm bg-warn px-1.5 text-[0.72rem] font-bold text-white">{tag ?? common[lang].mock}</span>
      <p>
        <span className="font-semibold">{t.title}.</span> {t.text}
      </p>
    </div>
  );
}

/** Read initial values from the URL once on mount (keeps pages statically rendered). */
export function readParams(): URLSearchParams {
  if (typeof window === "undefined") return new URLSearchParams();
  return new URLSearchParams(window.location.search);
}
