import { price, templateInputs, type Inputs, type RateCard } from "./pricing/engine.ts";
import {
  ADJUST_KIND,
  ADJUSTABLE,
  BAND,
  CARD_TYPE,
  CONDITIONS,
  DEMOLITION,
  INCLUDED_KEY,
  INDUSTRIES,
  SECTION_KEY,
  SPECS,
  TIER,
  type AdjustKey,
  type ConditionKey,
  type IncludedKey,
  type IndustryKey,
  type SectionKey,
  type SpecKey,
} from "./pricing/keys.ts";

export const AREA_LIMITS = { min: 200, max: 20_000 } as const;

export interface EstimateInput {
  industry: IndustryKey;
  areaSqft: number;
  spec: SpecKey;
  condition: ConditionKey;
  /** Enclosed rooms. Omit to follow the rate card template for the area. */
  rooms?: number;
  /** Omit a key to follow the template. */
  adjustments?: Partial<Record<AdjustKey, number | boolean>>;
}

export interface EstimateResult {
  ok: true;
  /** Indicative range, rounded outward to RM1,000. Includes SST. */
  min: number;
  max: number;
  perSqft: { min: number; max: number };
  /** Chargeable amount by BQ section (no unit rates leave the server). */
  sections: Array<{ key: SectionKey; amount: number }>;
  /** Items the rate card includes at no charge. */
  included: IncludedKey[];
  /** The template quantities used, so the form can show them. */
  defaults: { rooms: number; adjustments: Partial<Record<AdjustKey, number | boolean>> };
  /** Industry priced from another type's template. */
  adapted: boolean;
  /** Some lines use sample rates not yet confirmed. */
  hasSampleRates: boolean;
  rateVersion: string;
}

export type EstimateErrorKey = "industry" | "area" | "spec" | "condition" | "rooms" | "adjustments" | "unavailable";
export interface EstimateError {
  ok: false;
  errors: EstimateErrorKey[];
}

export function validate(input: Partial<EstimateInput>): EstimateErrorKey[] {
  const errors: EstimateErrorKey[] = [];
  if (!input.industry || !INDUSTRIES.includes(input.industry)) errors.push("industry");
  const a = input.areaSqft;
  if (typeof a !== "number" || !Number.isFinite(a) || a < AREA_LIMITS.min || a > AREA_LIMITS.max) errors.push("area");
  if (!input.spec || !SPECS.includes(input.spec)) errors.push("spec");
  if (!input.condition || !CONDITIONS.includes(input.condition)) errors.push("condition");
  if (input.rooms !== undefined && (!Number.isInteger(input.rooms) || input.rooms < 0 || input.rooms > 60)) errors.push("rooms");
  if (input.adjustments !== undefined) {
    const allowed = input.industry && INDUSTRIES.includes(input.industry) ? ADJUSTABLE[input.industry] : [];
    const bad =
      typeof input.adjustments !== "object" ||
      input.adjustments === null ||
      Object.entries(input.adjustments).some(([k, v]) => {
        if (!allowed.includes(k as AdjustKey)) return true;
        const spec = ADJUST_KIND[k as AdjustKey];
        return spec.kind === "flag" ? typeof v !== "boolean" : !Number.isInteger(v) || (v as number) < 0 || (v as number) > spec.max;
      });
    if (bad) errors.push("adjustments");
  }
  return errors;
}

/** Indicative range from the Enoxin rate card. Not a quotation. */
export function estimate(card: RateCard | null, input: EstimateInput): EstimateResult | EstimateError {
  const errors = validate(input);
  if (errors.length) return { ok: false, errors };
  if (!card) return { ok: false, errors: ["unavailable"] };

  const map = CARD_TYPE[input.industry];
  const type = card.types.find((t) => t.id === map.id);
  if (!type) return { ok: false, errors: ["unavailable"] };

  const area = Math.round(input.areaSqft);
  const tpl = templateInputs(type, area);
  const inp: Inputs = { ...templateInputs(type, area, input.rooms), demolition: DEMOLITION[input.condition] };
  const defaults: EstimateResult["defaults"] = { rooms: Number(tpl.rooms ?? 0), adjustments: {} };
  for (const k of ADJUSTABLE[input.industry]) {
    const v = tpl[k];
    defaults.adjustments[k] = ADJUST_KIND[k].kind === "flag" ? Boolean(v) : Number(v ?? 0);
    const chosen = input.adjustments?.[k];
    if (chosen !== undefined) inp[k] = chosen;
  }

  const p = price(card, type.id, TIER[input.spec], inp);
  const step = card.rounding || 1000;
  const min = Math.floor((p.net * BAND[0]) / step) * step;
  const max = Math.ceil((p.net * BAND[1]) / step) * step;

  const bySection = new Map<SectionKey, number>();
  for (const l of p.lines) {
    if (l.foc) continue;
    const key = SECTION_KEY[l.section] ?? "other";
    bySection.set(key, (bySection.get(key) ?? 0) + l.amount);
  }
  const order: SectionKey[] = ["prelim", "wall", "door", "mne", "floor", "carpentry", "other"];
  const included = [...new Set(p.lines.filter((l) => l.foc).map((l) => INCLUDED_KEY[l.key] ?? "other"))];

  return {
    ok: true,
    min,
    max,
    perSqft: { min: Math.round(min / area), max: Math.round(max / area) },
    sections: order.filter((k) => bySection.has(k)).map((k) => ({ key: k, amount: Math.round((bySection.get(k) ?? 0) / 100) * 100 })),
    included,
    defaults,
    adapted: map.adapted,
    hasSampleRates: p.lines.some((l) => l.sample && !l.foc),
    rateVersion: card.version,
  };
}

export function formatRM(n: number, lang: "en" | "ms" = "en"): string {
  return `RM${Math.round(n).toLocaleString(lang === "ms" ? "ms-MY" : "en-MY")}`;
}
