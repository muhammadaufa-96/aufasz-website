import {
  INDUSTRY_RATES,
  MAKEOVER_PER_SQFT,
  MAKEOVER_ROOMS_PER_1000,
  RATE_VERSION,
  REFERENCE_MAKEOVER,
  ROOM_DENSITY_CLAMP,
  ROOM_DENSITY_STEP,
  SERVICE_RATES,
  STRIPOUT_FACTOR,
  type ConditionKey,
  type IndustryKey,
  type Range,
  type RateSource,
  type ServiceKey,
  type SpecKey,
} from "./rates.ts";

export const AREA_LIMITS = { min: 200, max: 20_000 } as const;
export const CONDITIONS: readonly ConditionKey[] = ["bare", "existing", "makeover"];

export interface EstimateInput {
  industry: IndustryKey;
  areaSqft: number;
  condition: ConditionKey;
  /** Finish level. Required for a full fit-out; a makeover uses the reference project's standard commercial grade. */
  spec?: SpecKey;
  /** Enclosed rooms (consultation, treatment, office rooms, fitting rooms…). Optional. */
  rooms?: number;
  /** Selected services. perUnit services take a quantity. */
  services?: Partial<Record<ServiceKey, number | boolean>>;
}

export type LineKey = "base" | "makeover" | "design" | "ckaps" | "condition" | "rooms" | ServiceKey;

export interface EstimateLine {
  key: LineKey;
  min: number;
  max: number;
  source: RateSource;
}

export type EstimateNote = "roomsAboveReference";

export interface EstimateResult {
  ok: true;
  min: number;
  max: number;
  perSqft: { min: number; max: number };
  lines: EstimateLine[];
  rateVersion: string;
  /** Source of the main (base) rate. Lines carry their own source. */
  rateSource: RateSource;
  /** True when any line in the total is still a mock placeholder. */
  hasMockLines: boolean;
  /** True when the figures are known to include SST (the reference project's prices do). */
  sstIncluded: boolean;
  notes: EstimateNote[];
}

export interface EstimateError {
  ok: false;
  errors: Array<"industry" | "area" | "spec" | "condition" | "rooms">;
}

/** Ranges are rounded outward to the nearest RM500 so the reference project reproduces exactly. */
const STEP = 500;
const roundDown = (n: number) => Math.floor(n / STEP) * STEP;
const roundUp = (n: number) => Math.ceil(n / STEP) * STEP;
const clamp = (n: number, [lo, hi]: Range) => Math.min(hi, Math.max(lo, n));

/** Suggested enclosed rooms for the area: the reference project's density for a makeover, the typical density for a fit-out. */
export function typicalRooms(industry: IndustryKey, areaSqft: number, condition: ConditionKey = "bare"): number {
  const per1000 = condition === "makeover" ? MAKEOVER_ROOMS_PER_1000 : INDUSTRY_RATES[industry].typicalRoomsPer1000;
  return Math.max(1, Math.round((per1000 * areaSqft) / 1000));
}

/** Services offered for this industry and project type. */
export function offeredServices(industry: IndustryKey, condition: ConditionKey): readonly ServiceKey[] {
  const r = INDUSTRY_RATES[industry];
  return condition === "makeover" ? r.makeoverServices : r.services;
}

export function validate(input: Partial<EstimateInput>): EstimateError["errors"] {
  const errors: EstimateError["errors"] = [];
  if (!input.industry || !(input.industry in INDUSTRY_RATES)) errors.push("industry");
  const a = input.areaSqft;
  if (typeof a !== "number" || !Number.isFinite(a) || a < AREA_LIMITS.min || a > AREA_LIMITS.max) errors.push("area");
  if (!input.condition || !CONDITIONS.includes(input.condition)) errors.push("condition");
  if (input.condition !== "makeover" && (!input.spec || !["essential", "signature", "premium"].includes(input.spec))) errors.push("spec");
  if (input.rooms !== undefined && (!Number.isInteger(input.rooms) || input.rooms < 0 || input.rooms > 60)) errors.push("rooms");
  return errors;
}

/**
 * Indicative range only. Not a quotation.
 *
 * Makeover: reference-project rate × area, plus the fixed design line, plus CKAPS management for clinics.
 * Full fit-out: base (rate × area) → strip-out factor → room density factor.
 * Both: selected services added on top.
 */
export function estimate(input: EstimateInput): EstimateResult | EstimateError {
  const errors = validate(input);
  if (errors.length) return { ok: false, errors };

  const rates = INDUSTRY_RATES[input.industry];
  const area = input.areaSqft;
  const lines: EstimateLine[] = [];
  const notes: EstimateNote[] = [];
  let runMin = 0;
  let runMax = 0;
  let rateSource: RateSource;

  if (input.condition === "makeover") {
    const healthcare = rates.sector === "healthcare";
    rateSource = healthcare ? "enoxin-project" : "enoxin-project-adapted";
    const [rMin, rMax] = MAKEOVER_PER_SQFT;
    lines.push({ key: "makeover", min: rMin * area, max: rMax * area, source: rateSource });
    lines.push({ key: "design", min: REFERENCE_MAKEOVER.design, max: REFERENCE_MAKEOVER.design, source: "enoxin-project" });
    if (healthcare) {
      lines.push({ key: "ckaps", min: REFERENCE_MAKEOVER.ckapsManagement, max: REFERENCE_MAKEOVER.ckapsManagement, source: "enoxin-project" });
    }
    for (const l of lines) {
      runMin += l.min;
      runMax += l.max;
    }
    if (input.rooms !== undefined && input.rooms > typicalRooms(input.industry, area, "makeover")) notes.push("roomsAboveReference");
  } else {
    const specKey = input.spec as SpecKey;
    rateSource = rates.source[specKey] ?? "mock";
    const [rMin, rMax] = rates.perSqft[specKey];
    const baseMin = rMin * area;
    const baseMax = rMax * area;
    lines.push({ key: "base", min: baseMin, max: baseMax, source: rateSource });
    runMin = baseMin;
    runMax = baseMax;

    if (input.condition === "existing") {
      const [cMin, cMax] = STRIPOUT_FACTOR;
      lines.push({ key: "condition", min: baseMin * (cMin - 1), max: baseMax * (cMax - 1), source: "mock" });
      runMin = baseMin * cMin;
      runMax = baseMax * cMax;
    }

    if (input.rooms !== undefined) {
      const extra = input.rooms - typicalRooms(input.industry, area);
      const factor = clamp(1 + extra * ROOM_DENSITY_STEP, ROOM_DENSITY_CLAMP);
      if (factor !== 1) {
        lines.push({ key: "rooms", min: runMin * (factor - 1), max: runMax * (factor - 1), source: "mock" });
        runMin *= factor;
        runMax *= factor;
      }
    }
  }

  for (const key of offeredServices(input.industry, input.condition)) {
    const sel = input.services?.[key];
    if (!sel) continue;
    const s = SERVICE_RATES[key];
    const qty = s.basis === "perSqft" ? area : s.basis === "perUnit" ? (typeof sel === "number" ? Math.max(0, Math.floor(sel)) : 1) : 1;
    if (qty === 0) continue;
    const lineMin = s.range[0] * qty;
    const lineMax = s.range[1] * qty;
    lines.push({ key, min: lineMin, max: lineMax, source: s.source });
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
    rateSource,
    hasMockLines: lines.some((l) => l.source === "mock"),
    sstIncluded: input.condition === "makeover",
    notes,
  };
}

export function formatRM(n: number, lang: "en" | "ms" = "en"): string {
  return `RM${Math.round(n).toLocaleString(lang === "ms" ? "ms-MY" : "en-MY")}`;
}
