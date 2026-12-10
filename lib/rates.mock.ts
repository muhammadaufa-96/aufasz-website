/**
 * MOCK RATE TABLE: NOT APPROVED FOR PUBLICATION AS PRICING.
 *
 * Two figures come from the blueprint's illustrative examples:
 *   - GP clinic, Signature: RM85–120/sqft ("1,000 sqft GP clinic → RM85,000–120,000")
 *   - Office, Signature:    RM88–162/sqft ("1,500 sqft corporate office → RM132,000–243,000")
 * Every other number is a development placeholder chosen only so the prototypes behave sensibly.
 * Phase 2 replaces this file with versioned, management-approved rates calculated server-side.
 */

export const RATE_VERSION = "MOCK-2026-12";

export type Sector = "healthcare" | "commercial";
export type IndustryKey =
  | "gp"
  | "dental"
  | "aesthetic"
  | "specialist"
  | "retail"
  | "fnb"
  | "office"
  | "wellness";
export type SpecKey = "essential" | "signature" | "premium";
export type ConditionKey = "bare" | "existing" | "sameUse";

export type Range = readonly [number, number];
export type RateSource = "blueprint-illustrative" | "mock";

export interface IndustryRates {
  sector: Sector;
  /** RM per sqft by specification */
  perSqft: Record<SpecKey, Range>;
  source: Partial<Record<SpecKey, RateSource>>;
  /** Typical enclosed rooms per 1,000 sqft that the per-sqft rate already assumes. */
  typicalRoomsPer1000: number;
  /** M&E / services options offered for this industry. */
  services: readonly ServiceKey[];
}

export type ServiceKey = "aircond" | "electrical" | "wetPoints" | "dentalServices" | "kitchenExhaust" | "dataNetwork";

export interface ServiceRate {
  /** perSqft: RM × area. lump: fixed RM. perUnit: RM × quantity. */
  basis: "perSqft" | "lump" | "perUnit";
  range: Range;
}

export const SERVICE_RATES: Record<ServiceKey, ServiceRate> = {
  aircond: { basis: "perSqft", range: [12, 20] },
  electrical: { basis: "lump", range: [6_000, 14_000] },
  wetPoints: { basis: "perUnit", range: [1_500, 3_000] },
  dentalServices: { basis: "perUnit", range: [4_000, 8_000] },
  kitchenExhaust: { basis: "lump", range: [15_000, 35_000] },
  dataNetwork: { basis: "perSqft", range: [3, 6] },
};

const spec = (essential: Range, signature: Range, premium: Range) => ({ essential, signature, premium });

export const INDUSTRY_RATES: Record<IndustryKey, IndustryRates> = {
  gp: {
    sector: "healthcare",
    perSqft: spec([65, 90], [85, 120], [120, 170]),
    source: { signature: "blueprint-illustrative" },
    typicalRoomsPer1000: 5,
    services: ["aircond", "electrical", "wetPoints"],
  },
  dental: {
    sector: "healthcare",
    perSqft: spec([80, 110], [105, 145], [145, 200]),
    source: {},
    typicalRoomsPer1000: 5,
    services: ["aircond", "electrical", "wetPoints", "dentalServices"],
  },
  aesthetic: {
    sector: "healthcare",
    perSqft: spec([75, 105], [100, 150], [150, 220]),
    source: {},
    typicalRoomsPer1000: 5,
    services: ["aircond", "electrical", "wetPoints"],
  },
  specialist: {
    sector: "healthcare",
    perSqft: spec([70, 100], [95, 135], [135, 190]),
    source: {},
    typicalRoomsPer1000: 5,
    services: ["aircond", "electrical", "wetPoints"],
  },
  retail: {
    sector: "commercial",
    perSqft: spec([45, 70], [65, 110], [110, 180]),
    source: {},
    typicalRoomsPer1000: 1,
    services: ["aircond", "electrical", "dataNetwork"],
  },
  fnb: {
    sector: "commercial",
    perSqft: spec([60, 90], [85, 140], [140, 220]),
    source: {},
    typicalRoomsPer1000: 1,
    services: ["aircond", "electrical", "wetPoints", "kitchenExhaust"],
  },
  office: {
    sector: "commercial",
    perSqft: spec([55, 95], [88, 162], [162, 240]),
    source: { signature: "blueprint-illustrative" },
    typicalRoomsPer1000: 2,
    services: ["aircond", "electrical", "dataNetwork"],
  },
  wellness: {
    sector: "commercial",
    perSqft: spec([50, 80], [75, 125], [125, 190]),
    source: {},
    typicalRoomsPer1000: 2,
    services: ["aircond", "electrical", "wetPoints"],
  },
};

/**
 * Premise condition multipliers (mock).
 * bare: empty shell, everything new. existing: another fit-out has to be stripped out first.
 * sameUse: previous fit-out of the same type, some of it can be reused.
 */
export const CONDITION_FACTOR: Record<ConditionKey, Range> = {
  bare: [1, 1],
  existing: [1.05, 1.15],
  sameUse: [0.8, 0.95],
};

/** Each enclosed room above or below the typical count shifts the total by this share (mock). */
export const ROOM_DENSITY_STEP = 0.03;
export const ROOM_DENSITY_CLAMP: Range = [0.9, 1.25];
