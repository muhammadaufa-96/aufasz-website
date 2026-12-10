"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { tools } from "@/content/tools";
import { AREA_LIMITS, formatRM, type EstimateInput } from "@/lib/estimator";
import { href, type Lang } from "@/lib/i18n";
import { ADJUST_KIND, ADJUSTABLE, CONDITIONS, SPECS, type AdjustKey, type ConditionKey, type IndustryKey, type SpecKey } from "@/lib/pricing/keys";
import { whatsappLink } from "@/lib/site";
import { buttonClass } from "../ui";
import { Choices, Fieldset, MockNotice, readParams, Stepper, type Accent } from "./fields";
import { useEstimate } from "./useEstimate";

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
  const [condition, setCondition] = useState<ConditionKey>("light");
  const [rooms, setRooms] = useState<number | null>(null); // null = follow the rate card template
  const [adjust, setAdjust] = useState<Partial<Record<AdjustKey, number | boolean>>>({});

  useEffect(() => {
    const p = readParams();
    const i = p.get(mode === "healthcare" ? "type" : "industry") as IndustryKey | null;
    if (i && list.includes(i)) setIndustry(i);
    const a = p.get("area");
    if (a && /^\d{3,5}$/.test(a)) setAreaText(a);
  }, [mode]); // eslint-disable-line react-hooks/exhaustive-deps

  const area = Number(areaText);
  const areaValid = Number.isFinite(area) && area >= AREA_LIMITS.min && area <= AREA_LIMITS.max;
  const offered = ADJUSTABLE[industry];

  const input: EstimateInput | null = areaValid
    ? {
        industry,
        areaSqft: Math.round(area),
        spec,
        condition,
        ...(rooms !== null && { rooms }),
        ...(Object.keys(adjust).length > 0 && { adjustments: adjust }),
      }
    : null;
  const est = useEstimate(input);
  const result = areaValid ? est.result : null;
  const loading = est.status === "loading";
  const errorText = !areaValid ? t.errors.area : est.status === "error" ? t.errors[est.error] : null;

  const roomCount = rooms ?? result?.defaults.rooms ?? 0;
  const adjValue = (k: AdjustKey) => adjust[k] ?? result?.defaults.adjustments[k] ?? (ADJUST_KIND[k].kind === "flag" ? false : 0);
  const resetChoices = () => {
    setRooms(null);
    setAdjust({});
  };

  const brief = result
    ? href(lang, `/contact?from=estimate&industry=${industry}&area=${Math.round(area)}&range=${result.min}-${result.max}&spec=${spec}&condition=${condition}&rooms=${roomCount}`)
    : href(lang, "/contact");
  const wa = result
    ? whatsappLink(
        [
          t.waMessage,
          `${t.industries[industry]}, ${Math.round(area)} sqft, ${t.specs[spec].label}`,
          `${t.condition} ${t.conditions[condition].label}`,
          `${t.result}: ${formatRM(result.min, lang)} – ${formatRM(result.max, lang)} (${t.version} ${result.rateVersion})`,
        ].join("\n"),
      )
    : null;
  const mid = result ? (result.min + result.max) / 2 : 0;
  const sectionTotal = result ? result.sections.reduce((s, x) => s + x.amount, 0) || 1 : 1;

  return (
    <div className="grid gap-10 pb-20 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:pb-0">
      {/* Mobile: the live range stays in view while the visitor answers */}
      {result && (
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
        <MockNotice lang={lang} copy={t.rateNotice} tag={t.rateNotice.tag} />

        <Fieldset legend={t.industry}>
          <Choices
            name={`${id}-industry`}
            value={industry}
            onChange={(k) => {
              setIndustry(k);
              resetChoices();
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
              onChange={(e) => {
                setAreaText(e.target.value);
                resetChoices();
              }}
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
              onChange={(e) => {
                setAreaText(e.target.value);
                resetChoices();
              }}
              aria-label={t.area}
              className={`min-w-40 flex-1 ${accent === "clinic" ? "text-clinic" : "text-midnight"}`}
            />
          </div>
        </Fieldset>

        <Fieldset legend={t.spec}>
          <Choices name={`${id}-spec`} value={spec} onChange={setSpec} accent={accent} options={SPECS.map((k) => ({ key: k, ...t.specs[k] }))} />
        </Fieldset>

        <Fieldset legend={t.condition}>
          <Choices name={`${id}-cond`} value={condition} onChange={setCondition} accent={accent} options={CONDITIONS.map((k) => ({ key: k, ...t.conditions[k] }))} />
        </Fieldset>

        <Fieldset legend={t.rooms} hint={t.roomsHint}>
          <Stepper id={`${id}-rooms`} value={roomCount} onChange={(n) => setRooms(Math.max(0, Math.min(60, n)))} max={60} label={t.rooms} />
        </Fieldset>

        <Fieldset legend={t.adjust} hint={t.adjustHint}>
          <ul className="space-y-2">
            {offered.map((k) => {
              const kind = ADJUST_KIND[k];
              const v = adjValue(k);
              return (
                <li key={k} className="flex min-h-14 flex-wrap items-center justify-between gap-3 rounded-lg border border-midnight/15 bg-white px-4 py-2.5">
                  {kind.kind === "flag" ? (
                    <label className="flex min-h-9 flex-1 cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        checked={Boolean(v)}
                        onChange={(e) => setAdjust((s) => ({ ...s, [k]: e.target.checked }))}
                        className={`h-5 w-5 ${accent === "clinic" ? "accent-clinic" : "accent-midnight"}`}
                      />
                      <span>{t.adjustNames[k]}</span>
                    </label>
                  ) : (
                    <>
                      <span className="flex-1">{t.adjustNames[k]}</span>
                      <Stepper
                        id={`${id}-${k}`}
                        value={Number(v)}
                        onChange={(n) => setAdjust((s) => ({ ...s, [k]: Math.max(0, Math.min(kind.max, n)) }))}
                        min={0}
                        max={kind.max}
                        label={t.adjustNames[k]}
                      />
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </Fieldset>
      </form>

      <aside id={`${id}-result`} aria-labelledby={`${id}-result-h`} className="scroll-mt-32 lg:sticky lg:top-40 lg:self-start">
        <div className="rounded-2xl bg-midnight p-6 text-white sm:p-8">
          <h2 id={`${id}-result-h`} className="text-[0.95rem] font-semibold text-silver">
            {t.result}
          </h2>
          <div aria-live="polite" aria-atomic="true" aria-busy={loading}>
            {errorText ? (
              <p className="mt-2 text-silver" data-testid="estimate-error">{errorText}</p>
            ) : result ? (
              <div className={`transition-opacity ${loading ? "opacity-60" : ""}`}>
                <p className="metal-text mt-2 font-display text-[clamp(1.6rem,2.5vw,2rem)] font-extrabold leading-tight tabular-nums" data-testid="estimate-range">
                  {formatRM(result.min, lang)} – {formatRM(result.max, lang)}
                </p>
                <p className="mt-1 text-[0.92rem] text-silver tabular-nums">
                  {formatRM(result.perSqft.min, lang)} – {formatRM(result.perSqft.max, lang)} {t.perSqft}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-silver">{t.loading}</p>
            )}
          </div>
          {result && !errorText && (
            <>
              <details className="mt-6 border-t border-white/15 pt-4">
                <summary className="cursor-pointer text-[0.95rem] font-semibold">{t.breakdown}</summary>
                <p className="mt-2 text-[0.82rem] text-silver/80">{t.breakdownNote}</p>
                <table className="mt-2 w-full text-[0.88rem]">
                  <tbody>
                    {result.sections.map((s) => (
                      <tr key={s.key} className="border-b border-white/10">
                        <th scope="row" className="py-2 pr-3 text-left font-normal text-silver">{t.sections[s.key]}</th>
                        <td className="py-2 text-right tabular-nums">{formatRM(Math.round((mid * s.amount) / sectionTotal / 100) * 100, lang)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {result.included.length > 0 && (
                  <>
                    <p className="mt-4 text-[0.88rem] font-semibold">{t.includedFree}</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[0.85rem] text-silver" data-testid="estimate-included">
                      {result.included.map((k) => <li key={k}>{t.includedNames[k]}</li>)}
                    </ul>
                  </>
                )}
              </details>
              {(result.adapted || result.hasSampleRates) && (
                <p className="mt-5 rounded-lg border border-[#e8c77a]/40 bg-white/5 px-4 py-3 text-[0.88rem] text-silver" data-testid="estimate-note">
                  {[result.adapted && t.adaptedNote, result.hasSampleRates && t.sampleNote].filter(Boolean).join(" ")}
                </p>
              )}
              <p className="mt-5 text-[0.82rem] text-silver/80" data-testid="estimate-source">
                {t.source} {t.version}: {result.rateVersion}
              </p>
            </>
          )}
        </div>

        <div className="mt-4 grid gap-4 rounded-2xl border border-midnight/12 bg-white p-6 text-[0.92rem]">
          <div>
            <h3 className="font-bold">{t.included}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-midnight/80">{t.scope[mode].map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-bold">{t.excluded}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-midnight/80">{t.exclusions[mode].map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-bold">{t.uncertainty}</h3>
            <p className="mt-2 text-midnight/80">{t.uncertaintyText}</p>
          </div>
          <p className="border-t border-midnight/10 pt-4 font-medium">{t.next}</p>
          <Link href={brief} className={`${buttonClass(accent === "clinic" ? "clinic" : "dark")} w-full`} aria-disabled={!result}>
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
