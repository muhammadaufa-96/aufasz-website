"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { CLINIC_TYPES, healthcare } from "@/content/healthcare";
import { tools } from "@/content/tools";
import { href, type Lang } from "@/lib/i18n";
import { defaultPlannerInput, plan, PLANNER_LIMITS, type ClinicType, type PlannerInput, type Zone } from "@/lib/planner";
import { buttonClass } from "../ui";
import { Choices, Fieldset, MockNotice, readParams, Stepper } from "./fields";

const ZONE_FILL: Record<Zone, string> = {
  public: "#d7e7ee",
  clinical: "#ffffff",
  support: "#e6e9f0",
  circulation: "url(#hatch)",
};

export function PlannerTool({ lang }: { lang: Lang }) {
  const t = tools[lang].planner;
  const names = healthcare[lang].clinics;
  const id = useId();
  const [input, setInput] = useState<PlannerInput>(defaultPlannerInput("gp"));
  const [areaText, setAreaText] = useState(String(input.areaSqft));

  useEffect(() => {
    const p = readParams();
    const type = p.get("type") as ClinicType | null;
    if (type && CLINIC_TYPES.includes(type)) {
      setInput(defaultPlannerInput(type));
      setAreaText("1400");
    }
  }, []);

  const set = <K extends keyof PlannerInput>(k: K, v: PlannerInput[K]) => setInput((s) => ({ ...s, [k]: v }));
  const r = plan({ ...input, areaSqft: Number(areaText) });
  const fmt = (n: number) => Math.round(n).toLocaleString(lang === "ms" ? "ms-MY" : "en-MY");

  const W = 600;
  const H = 400;
  const brief = r.ok
    ? href(lang, `/contact?from=planner&industry=${input.type}&area=${areaText}&rooms=${input.mainRooms + input.treatmentRooms}`)
    : href(lang, "/contact");

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
      <form className="space-y-7" onSubmit={(e) => e.preventDefault()} aria-label={t.title}>
        <MockNotice lang={lang} />
        <Fieldset legend={t.type}>
          <Choices
            name={`${id}-type`}
            value={input.type}
            onChange={(k) => setInput({ ...defaultPlannerInput(k), areaSqft: Number(areaText) || 1400 })}
            columns={4}
            options={CLINIC_TYPES.map((k) => ({ key: k, label: names[k].short }))}
          />
        </Fieldset>
        <Fieldset legend={t.area} error={r.ok || !r.errors.includes("area") ? undefined : t.errors.area}>
          <input
            type="number"
            inputMode="numeric"
            min={PLANNER_LIMITS.minArea}
            max={PLANNER_LIMITS.maxArea}
            step={50}
            value={areaText}
            onChange={(e) => setAreaText(e.target.value)}
            aria-label={t.area}
            aria-invalid={!r.ok && r.errors.includes("area")}
            className="h-12 w-36 rounded-lg border border-midnight/20 bg-white px-4 text-lg font-semibold tabular-nums aria-[invalid=true]:border-[#a12a2a]"
          />
        </Fieldset>
        <Fieldset legend={tools[lang].estimate.rooms} error={r.ok || !r.errors.includes("rooms") ? undefined : t.errors.rooms}>
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <p className="mb-2 text-[0.9rem] text-midnight/70">{t.mainRooms[input.type]}</p>
              <Stepper id={`${id}-main`} value={input.mainRooms} min={1} onChange={(n) => set("mainRooms", Math.max(1, Math.min(12, n)))} label={t.mainRooms[input.type]} />
            </div>
            <div>
              <p className="mb-2 text-[0.9rem] text-midnight/70">{t.treatment}</p>
              <Stepper id={`${id}-treat`} value={input.treatmentRooms} onChange={(n) => set("treatmentRooms", Math.max(0, Math.min(12, n)))} label={t.treatment} />
            </div>
            <div>
              <p className="mb-2 text-[0.9rem] text-midnight/70">{t.toilets}</p>
              <Stepper id={`${id}-wc`} value={input.toilets} onChange={(n) => set("toilets", Math.max(0, Math.min(12, n)))} label={t.toilets} />
            </div>
          </div>
        </Fieldset>
        <Fieldset legend={t.extras}>
          <div className="grid gap-2 sm:grid-cols-2">
            {(["dispensary", "sterilisation", "xray", "staffRoom"] as const).map((k) => (
              <label key={k} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-midnight/15 bg-white px-4">
                <input type="checkbox" checked={input[k]} onChange={(e) => set(k, e.target.checked)} className="h-5 w-5 accent-clinic" />
                {t[k === "staffRoom" ? "staff" : k]}
              </label>
            ))}
          </div>
        </Fieldset>
      </form>

      <section aria-labelledby={`${id}-plan`} className="lg:sticky lg:top-40 lg:self-start">
        <div className="rounded-2xl border border-midnight/12 bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id={`${id}-plan`} className="text-xl font-bold">{t.diagramTitle}</h2>
            <p className="text-[0.82rem] text-midnight/70">{t.diagramNote}</p>
          </div>
          {r.ok ? (
            <>
              <svg viewBox={`-4 -4 ${W + 8} ${H + 40}`} className="mt-4 h-auto w-full" role="img" aria-label={`${t.diagramTitle}: ${r.rooms.map((x) => t.rooms[x.kind]).join(", ")}`}>
                <defs>
                  <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <rect width="8" height="8" fill="#f4f6f9" />
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#c9cdd6" strokeWidth="2" />
                  </pattern>
                </defs>
                {r.rooms.map((room) => {
                  const x = room.rect.x * W;
                  const y = room.rect.y * H;
                  const w = room.rect.w * W;
                  const h = room.rect.h * H;
                  const showLabel = w > 46 && h > 26;
                  const big = w > 90 && h > 44;
                  return (
                    <g key={room.id}>
                      <rect x={x} y={y} width={w} height={h} fill={ZONE_FILL[room.zone]} stroke="#161a38" strokeWidth={room.zone === "circulation" ? 0.75 : 1.5} />
                      <title>{`${t.rooms[room.kind]} · ${fmt(room.sqft)} sqft`}</title>
                      {showLabel && room.zone !== "circulation" && (
                        <text x={x + w / 2} y={y + h / 2 + (big ? -2 : 4)} textAnchor="middle" fontSize={big ? 13 : 11} fill="#161a38" fontWeight={600}>
                          {t.rooms[room.kind]}
                        </text>
                      )}
                      {big && room.zone !== "circulation" && (
                        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize={11} fill="#55607a">
                          ≈ {fmt(room.sqft)} sqft
                        </text>
                      )}
                    </g>
                  );
                })}
                <rect x={-2} y={-2} width={W + 4} height={H + 4} fill="none" stroke="#161a38" strokeWidth={4} />
                <line x1={W / 2 - 30} y1={H + 2} x2={W / 2 + 30} y2={H + 2} stroke="#fff" strokeWidth={6} />
                <text x={W / 2} y={H + 28} textAnchor="middle" fontSize={12} fill="#161a38">↑ {t.entrance}</text>
              </svg>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.85rem]">
                {(["public", "clinical", "support", "circulation"] as const).map((z) => (
                  <li key={z} className="flex items-center gap-2">
                    <span aria-hidden className="inline-block h-3.5 w-3.5 border border-midnight" style={{ background: z === "circulation" ? "repeating-linear-gradient(45deg,#f4f6f9 0 3px,#c9cdd6 3px 5px)" : ZONE_FILL[z] }} />
                    {t.zones[z]} · {fmt(r.totals[z])} sqft
                  </li>
                ))}
              </ul>
              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-midnight/10 pt-4 text-[0.88rem]" aria-live="polite">
                <div><dt className="text-midnight/70">{t.programme}</dt><dd className="font-semibold tabular-nums">{fmt(r.totals.programme)} sqft</dd></div>
                <div><dt className="text-midnight/70">{t.premise}</dt><dd className="font-semibold tabular-nums">{fmt(r.totals.area)} sqft</dd></div>
                <div>
                  <dt className="text-midnight/70">{r.totals.spare >= 0 ? t.spare : t.over}</dt>
                  <dd className={`font-semibold tabular-nums ${r.totals.spare < 0 ? "text-[#a12a2a]" : ""}`}>{fmt(Math.abs(r.totals.spare))} sqft</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="mt-6 text-midnight/70">{r.errors.map((e) => t.errors[e]).join(" ")}</p>
          )}
        </div>

        {r.ok && (
          <div className="mt-4 rounded-2xl border border-midnight/12 bg-white p-6">
            <h3 className="font-bold">{t.flagsTitle}</h3>
            <ul className="mt-3 space-y-2 text-[0.92rem]" data-testid="planner-flags">
              {r.flags.map((f) => (
                <li key={f} className={`flex gap-3 ${f === "overArea" || f === "noToilet" ? "font-semibold text-[#a12a2a]" : "text-midnight/85"}`}>
                  <span aria-hidden className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                  {t.flags[f]}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-lg bg-mist p-4 text-[0.88rem] text-midnight/75">{t.disclaimer}</p>
            <p className="mt-5 font-medium">{t.next}</p>
            <Link href={brief} className={`${buttonClass("clinic")} mt-4 w-full`}>
              {tools[lang].estimate.toBrief}
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
