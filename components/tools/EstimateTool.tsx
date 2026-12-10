"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { common } from "@/content/common";
import { tools } from "@/content/tools";
import { AREA_LIMITS, CONDITIONS, estimate, formatRM, offeredServices, typicalRooms } from "@/lib/estimator";
import { href, type Lang } from "@/lib/i18n";
import { SERVICE_RATES, type ConditionKey, type IndustryKey, type ServiceKey, type SpecKey } from "@/lib/rates";
import { whatsappLink } from "@/lib/site";
import { buttonClass } from "../ui";
import { Choices, Fieldset, MockNotice, readParams, Stepper, type Accent } from "./fields";

const HEALTHCARE: IndustryKey[] = ["gp", "dental", "aesthetic", "specialist"];
const COMMERCIAL: IndustryKey[] = ["retail", "fnb", "office", "wellness"];

export function EstimateTool({ lang, mode }: { lang: Lang; mode: "healthcare" | "commercial" }) {
  const t = tools[lang].estimate;
  const id = useId();
  const accent: Accent = mode === "healthcare" ? "clinic" : "midnight";
  const list = mode === "healthcare" ? HEALTHCARE : COMMERCIAL;

  const [industry, setIndustry] = useState<IndustryKey>(list[0]);
  const [areaText, setAreaText] = useState("1000");
  const [spec, setSpec] = useState<SpecKey>("signature");
  const [condition, setCondition] = useState<ConditionKey>("bare");
  const [rooms, setRooms] = useState<number | null>(null); // null = follow the typical count
  const [services, setServices] = useState<Partial<Record<ServiceKey, number>>>({});

  useEffect(() => {
    const p = readParams();
    const i = p.get(mode === "healthcare" ? "type" : "industry") as IndustryKey | null;
    if (i && list.includes(i)) setIndustry(i);
    const a = p.get("area");
    if (a && /^\d{3,5}$/.test(a)) setAreaText(a);
  }, [mode]); // eslint-disable-line react-hooks/exhaustive-deps

  const area = Number(areaText);
  const areaValid = Number.isFinite(area) && area >= AREA_LIMITS.min && area <= AREA_LIMITS.max;
  const makeover = condition === "makeover";
  const suggestedRooms = typicalRooms(industry, areaValid ? area : 1000, condition);
  const roomCount = rooms ?? suggestedRooms;
  const offered = offeredServices(industry, condition);
  const activeServices = Object.fromEntries(Object.entries(services).filter(([k]) => offered.includes(k as ServiceKey)));

  const result = estimate({ industry, areaSqft: area, spec: makeover ? undefined : spec, condition, rooms: roomCount, services: activeServices });
  const sector = mode;
  const scope = makeover ? (mode === "healthcare" ? [t.makeoverCkapsScope, ...t.makeoverScope] : t.makeoverScope) : t.scope[sector];
  const exclusions = makeover ? t.makeoverExclusions : t.exclusions[sector];
  const lineLabel = (k: string) => (k in t.lines ? t.lines[k as keyof typeof t.lines] : t.serviceNames[k as ServiceKey]);

  const brief = result.ok
    ? href(
        lang,
        `/contact?from=estimate&industry=${industry}&area=${area}&range=${result.min}-${result.max}${makeover ? "" : `&spec=${spec}`}&condition=${condition}&rooms=${roomCount}`,
      )
    : href(lang, "/contact");

  const wa = result.ok
    ? whatsappLink(
        [
          t.waMessage,
          `${t.industries[industry]}, ${area} sqft`,
          t.conditions[condition].label + (makeover ? "" : `, ${t.specs[spec].label}`),
          `${t.result}: ${formatRM(result.min, lang)} – ${formatRM(result.max, lang)} (${result.rateVersion})`,
        ].join("\n"),
      )
    : null;

  return (
    <div className="grid gap-10 pb-20 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:pb-0">
      {/* Mobile: the live range stays in view while the visitor answers */}
      {result.ok && (
        <a
          href={`#${id}-result`}
          aria-hidden="true"
          tabIndex={-1}
          className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-white/10 bg-midnight px-5 py-3 text-white shadow-[0_-8px_24px_rgba(22,26,56,0.25)] lg:hidden"
        >
          <span>
            <span className="block text-[0.75rem] text-silver">{t.result}</span>
            <span className="font-display text-lg font-bold tabular-nums">
              {formatRM(result.min, lang)} – {formatRM(result.max, lang)}
            </span>
          </span>
          <span className="text-[0.85rem] font-semibold underline underline-offset-4">{t.breakdown}</span>
        </a>
      )}
      <form className="space-y-7" onSubmit={(e) => e.preventDefault()} aria-label={mode === "healthcare" ? t.title : t.commercialTitle}>
        <MockNotice lang={lang} copy={t.rateNotice} tag={common[lang].pendingApproval} />

        <Fieldset legend={t.industry}>
          <Choices
            name={`${id}-industry`}
            value={industry}
            onChange={(k) => {
              setIndustry(k);
              setRooms(null);
            }}
            accent={accent}
            columns={4}
            options={list.map((k) => ({ key: k, label: t.industries[k] }))}
          />
          {mode === "commercial" && (
            <p className="mt-3 text-[0.92rem] text-midnight/70">
              {t.healthcareRedirect}{" "}
              <Link href={href(lang, "/healthcare/calculator")} className="font-semibold text-clinic-deep underline underline-offset-4">
                EZ Estimate
              </Link>
            </p>
          )}
        </Fieldset>

        <Fieldset legend={t.area} hint={t.areaHint} error={!areaValid ? t.errors.area : undefined}>
          <div className="flex flex-wrap items-center gap-4">
            <input
              id={`${id}-area`}
              type="number"
              inputMode="numeric"
              min={AREA_LIMITS.min}
              max={AREA_LIMITS.max}
              step={50}
              value={areaText}
              onChange={(e) => setAreaText(e.target.value)}
              aria-invalid={!areaValid}
              aria-label={t.area}
              className="h-12 w-36 rounded-lg border border-midnight/20 bg-white px-4 text-lg font-semibold tabular-nums aria-[invalid=true]:border-[#a12a2a]"
            />
            <input
              type="range"
              min={200}
              max={5000}
              step={50}
              value={areaValid ? Math.min(area, 5000) : 1000}
              onChange={(e) => setAreaText(e.target.value)}
              aria-label={t.area}
              className={`min-w-40 flex-1 ${accent === "clinic" ? "text-clinic" : "text-midnight"}`}
            />
          </div>
        </Fieldset>

        <Fieldset legend={t.condition}>
          <Choices
            name={`${id}-cond`}
            value={condition}
            onChange={(k) => {
              setCondition(k);
              setRooms(null);
            }}
            accent={accent}
            options={CONDITIONS.map((k) => ({ key: k, ...t.conditions[k] }))}
          />
        </Fieldset>

        <Fieldset legend={t.spec}>
          {makeover ? (
            <p className="rounded-lg border border-midnight/15 bg-white px-4 py-3 text-[0.95rem] text-midnight/80">{t.specMakeover}</p>
          ) : (
            <Choices name={`${id}-spec`} value={spec} onChange={setSpec} accent={accent} options={(["essential", "signature", "premium"] as const).map((k) => ({ key: k, ...t.specs[k] }))} />
          )}
        </Fieldset>

        <Fieldset legend={t.rooms} hint={t.roomsHint}>
          <Stepper id={`${id}-rooms`} value={roomCount} onChange={(n) => setRooms(Math.max(0, Math.min(60, n)))} max={60} label={t.rooms} />
        </Fieldset>

        {offered.length > 0 && (
        <Fieldset legend={t.services}>
          <ul className="space-y-2">
            {offered.map((k) => {
              const on = Boolean(services[k]);
              const perUnit = SERVICE_RATES[k].basis === "perUnit";
              return (
                <li key={k} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-midnight/15 bg-white px-4 py-2.5">
                  <label className="flex min-h-9 flex-1 cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={(e) => setServices((s) => ({ ...s, [k]: e.target.checked ? (perUnit ? 2 : 1) : 0 }))}
                      className={`h-5 w-5 ${accent === "clinic" ? "accent-clinic" : "accent-midnight"}`}
                    />
                    <span>{t.serviceNames[k]}</span>
                  </label>
                  {on && perUnit && (
                    <Stepper id={`${id}-${k}`} value={services[k] ?? 1} onChange={(n) => setServices((s) => ({ ...s, [k]: Math.max(1, Math.min(12, n)) }))} min={1} max={12} label={`${t.serviceNames[k]}: ${t.qty}`} />
                  )}
                </li>
              );
            })}
          </ul>
        </Fieldset>
        )}
      </form>

      <aside id={`${id}-result`} aria-labelledby={`${id}-result-h`} className="scroll-mt-32 lg:sticky lg:top-40 lg:self-start">
        <div className="rounded-2xl bg-midnight p-6 text-white sm:p-8">
          <h2 id={`${id}-result-h`} className="text-[0.95rem] font-semibold text-silver">
            {t.result}
          </h2>
          <div aria-live="polite" aria-atomic="true">
            {result.ok ? (
              <>
                <p className="metal-text mt-2 font-display text-[clamp(1.6rem,2.5vw,2rem)] font-extrabold leading-tight tabular-nums" data-testid="estimate-range">
                  {formatRM(result.min, lang)} – {formatRM(result.max, lang)}
                </p>
                <p className="mt-1 text-[0.92rem] text-silver tabular-nums">
                  {formatRM(result.perSqft.min, lang)} – {formatRM(result.perSqft.max, lang)} {t.perSqft}
                </p>
              </>
            ) : (
              <p className="mt-2 text-silver">{t.errors[result.errors[0]]}</p>
            )}
          </div>
          {result.ok && (
            <details className="mt-6 border-t border-white/15 pt-4">
              <summary className="cursor-pointer text-[0.95rem] font-semibold">{t.breakdown}</summary>
              <table className="mt-3 w-full text-[0.88rem]">
                <tbody>
                  {result.lines.map((l) => (
                    <tr key={l.key} className="border-b border-white/10">
                      <th scope="row" className="py-2 pr-3 text-left font-normal text-silver">
                        {lineLabel(l.key)}
                        {l.source === "mock" && (
                          <span className="ml-2 inline-block rounded-sm border border-[#e8c77a]/60 px-1 text-[0.72rem] text-[#e8c77a]">{t.placeholderTag}</span>
                        )}
                      </th>
                      <td className="py-2 text-right tabular-nums">
                        {Math.round(l.min) === Math.round(l.max)
                          ? formatRM(l.min, lang)
                          : `${formatRM(l.min, lang)} – ${formatRM(l.max, lang)}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}
          {result.ok && result.notes.length > 0 && (
            <p className="mt-5 rounded-lg border border-[#e8c77a]/40 bg-white/5 px-4 py-3 text-[0.88rem] text-silver" data-testid="estimate-note">
              {result.notes.map((n) => t.notes[n]).join(" ")}
            </p>
          )}
          <p className="mt-5 text-[0.82rem] text-silver/80" data-testid="estimate-source">
            {result.ok ? `${t.source[result.rateSource]} ${result.sstIncluded ? t.sst.included : t.sst.toConfirm}` : t.source.mock} {t.version}:{" "}
            {result.ok ? result.rateVersion : "—"}
          </p>
        </div>

        <div className="mt-4 grid gap-4 rounded-2xl border border-midnight/12 bg-white p-6 text-[0.92rem]">
          <div>
            <h3 className="font-bold">{t.included}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-midnight/80">{scope.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-bold">{t.excluded}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-midnight/80">{exclusions.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-bold">{t.uncertainty}</h3>
            <p className="mt-2 text-midnight/80">{makeover ? t.makeoverUncertainty : t.uncertaintyText}</p>
          </div>
          <p className="border-t border-midnight/10 pt-4 font-medium">{t.next}</p>
          <Link href={brief} className={`${buttonClass(accent === "clinic" ? "clinic" : "dark")} w-full`} aria-disabled={!result.ok}>
            {t.toBrief}
          </Link>
          {wa && (
            <a href={wa} className={`${buttonClass("dark", "ghost")} w-full`} rel="noopener noreferrer" target="_blank" data-testid="estimate-whatsapp">
              {t.askWhatsapp}
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
