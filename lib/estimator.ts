import {
  CONDITION_FACTOR,
  INDUSTRY_RATES,
  RATE_VERSION,
  ROOM_DENSITY_CLAMP,
  ROOM_DENSITY_STEP,
  SERVICE_RATES,
  type ConditionKey,
  type IndustryKey,
  type Range,
  type RateSource,
  type ServiceKey,
  type SpecKey,
} from "./rates.mock.ts";

export const AREA_LIMITS = { min: 200, max: 20_000 } as const;

export interface EstimateInput {
  industry: IndustryKey;
  areaSqft: number;
  spec: SpecKey;
  condition: ConditionKey;
  /** Enclosed rooms (consultation, treatment, office rooms, fitting rooms…). Optional. */
  rooms?: number;
  /** Selected services. perUnit services take a quantity. */
  services?: Partial<Record<ServiceKey, number | boolean>>;
}

export interface EstimateLine {
  key: "base" | "condition" | "rooms" | ServiceKey;
  min: number;
  max: number;
}

export interface EstimateResult {
  ok: true;
  min: number;
  max: number;
  perSqft: { min: number; max: number };
  lines: EstimateLine[];
  rateVersion: string;
  rateSource: RateSource;
}

export interface EstimateError {
  ok: false;
  errors: Array<"industry" | "area" | "spec" | "condition" | "rooms">;
}

const roundDown = (n: number) => Math.floor(n / 1000) * 1000;
const roundUp = (n: number) => Math.ceil(n / 1000) * 1000;
const clamp = (n: number, [lo, hi]: Range) => Math.min(hi, Math.max(lo, n));

export function typicalRooms(industry: IndustryKey, areaSqft: number): number {
  return Math.max(1, Math.round((INDUSTRY_RATES[industry].typicalRoomsPer1000 * areaSqft) / 1000));
}

export function validate(input: Partial<EstimateInput>): EstimateError["errors"] {
  const errors: EstimateError["errors"] = [];
  if (!input.industry || !(input.industry in INDUSTRY_RATES)) errors.push("industry");
  const a = input.areaSqft;
  if (typeof a !== "number" || !Number.isFinite(a) || a < AREA_LIMITS.min || a > AREA_LIMITS.max) errors.push("area");
  if (!input.spec || !["essential", "signature", "premium"].includes(input.spec)) errors.push("spec");
  if (!input.condition || !(input.condition in CONDITION_FACTOR)) errors.push("condition");
  if (input.rooms !== undefined && (!Number.isInteger(input.rooms) || input.rooms < 0 || input.rooms > 60)) errors.push("rooms");
  return errors;
}

/**
 * Indicative range only. Not a quotation.
 * Order: base (rate × area) → condition factor → room density factor → services added on top.
 */
export function estimate(input: EstimateInput): EstimateResult | EstimateError {
  const errors = validate(input);
  if (errors.length) return { ok: false, errors };

  const rates = INDUSTRY_RATES[input.industry];
  const [rMin, rMax] = rates.perSqft[input.spec];
  const area = input.areaSqft;
  const lines: EstimateLine[] = [];

  const baseMin = rMin * area;
  const baseMax = rMax * area;
  lines.push({ key: "base", min: baseMin, max: baseMax });

  const [cMin, cMax] = CONDITION_FACTOR[input.condition];
  if (cMin !== 1 || cMax !== 1) {
    lines.push({ key: "condition", min: baseMin * (cMin - 1), max: baseMax * (cMax - 1) });
  }
  let runMin = baseMin * cMin;
  let runMax = baseMax * cMax;

  if (input.rooms !== undefined) {
    const extra = input.rooms - typicalRooms(input.industry, area);
    const factor = clamp(1 + extra * ROOM_DENSITY_STEP, ROOM_DENSITY_CLAMP);
    if (factor !== 1) {
      lines.push({ key: "rooms", min: runMin * (factor - 1), max: runMax * (factor - 1) });
      runMin *= factor;
      runMax *= factor;
    }
  }

  for (const key of rates.services) {
    const sel = input.services?.[key];
    if (!sel) continue;
    const s = SERVICE_RATES[key];
    const qty = s.basis === "perSqft" ? area : s.basis === "perUnit" ? (typeof sel === "number" ? Math.max(0, Math.floor(sel)) : 1) : 1;
    if (qty === 0) continue;
    const lineMin = s.range[0] * qty;
    const lineMax = s.range[1] * qty;
    lines.push({ key, min: lineMin, max: lineMax });
    runMin += lineMin;
    runMax += lineMax;
  }

  const min = roundDown(runMin);
  const max = roundUp(runMax);
  return {
    ok: true,
    min,
    max,
    perSqft: { min: Math.round(min / area), max: Math.round(max / area) },
    lines,
    rateVersion: RATE_VERSION,
    rateSource: rates.source[input.spec] ?? "mock",
  };
}

export function formatRM(n: number, lang: "en" | "ms" = "en"): string {
  return `RM${Math.round(n).toLocaleString(lang === "ms" ? "ms-MY" : "en-MY")}`;
}
