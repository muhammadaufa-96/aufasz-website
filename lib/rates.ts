/**
 * Rate table for EZ Estimate and the commercial estimator.
 *
 * Every rate carries a source, and the source is shown on screen next to the result:
 *
 *   enoxin-project          From a real Enoxin LOA & BQ (2026). The client is not named anywhere on the site.
 *   enoxin-project-adapted  The same project figures applied to a non-clinic space (no CKAPS work). Needs confirmation.
 *   blueprint-illustrative  The two worked examples in PROJECT_BLUEPRINT.md. Illustrative, not yet approved pricing.
 *   mock                    Development placeholder so the tool behaves sensibly. NOT a price. Replace with approved rates.
 *
 * Do not change a mock figure into a "real" one without a source from management (a signed LOA/BQ or an approved rate card).
 */

export const RATE_VERSION = "2026-12-r1";

export type Sector = "healthcare" | "commercial";
export type IndustryKey = "gp" | "dental" | "aesthetic" | "specialist" | "retail" | "fnb" | "office" | "wellness";
export type SpecKey = "essential" | "signature" | "premium";
/** makeover: refresh an existing clinic/shop, reusing serviceable ceiling, wiring, air-con and doors. */
export type ConditionKey = "bare" | "existing" | "makeover";

export type Range = readonly [number, number];
export type RateSource = "enoxin-project" | "enoxin-project-adapted" | "blueprint-illustrative" | "mock";

/* ------------------------------------------------------------------------------------------------
 * Reference project (real). Enoxin LOA & BQ Rev. 1, October 2026.
 * Retail-concept aesthetic clinic makeover, approx. 1,400 sqft, six enclosed rooms, three new
 * air-con units, existing ceiling / wiring / air-con / doors reused where serviceable.
 * Prices include SST. Toilets, medical equipment, CCTV/data and authority fees excluded.
 *   BQ value before discount:         RM43,500
 *   Contract sum after best discount: RM34,500
 *   of which 2D layout + 3D references RM1,500 and CKAPS amendment management RM2,000.
 * ---------------------------------------------------------------------------------------------- */
export const REFERENCE_MAKEOVER = {
  areaSqft: 1_400,
  enclosedRooms: 6,
  newAircondUnits: 3,
  contractSum: 34_500,
  bqValue: 43_500,
  design: 1_500,
  ckapsManagement: 2_000,
  sstIncluded: true,
} as const;

/** Makeover works per sqft, excluding the fixed design and CKAPS lines: low = discounted contract, high = full BQ value. */
export const MAKEOVER_PER_SQFT: Range = [
  (REFERENCE_MAKEOVER.contractSum - REFERENCE_MAKEOVER.design - REFERENCE_MAKEOVER.ckapsManagement) / REFERENCE_MAKEOVER.areaSqft,
  (REFERENCE_MAKEOVER.bqValue - REFERENCE_MAKEOVER.design - REFERENCE_MAKEOVER.ckapsManagement) / REFERENCE_MAKEOVER.areaSqft,
];

/** Enclosed rooms per 1,000 sqft that the makeover rate already covers (6 rooms in 1,400 sqft). */
export const MAKEOVER_ROOMS_PER_1000 = (REFERENCE_MAKEOVER.enclosedRooms * 1000) / REFERENCE_MAKEOVER.areaSqft;

/* ------------------------------------------------------------------------------------------------
 * Full fit-out (empty shell or strip-out first). Only the two blueprint figures are sourced.
 * ---------------------------------------------------------------------------------------------- */
export interface IndustryRates {
  sector: Sector;
  /** RM per sqft by specification, full fit-out. */
  perSqft: Record<SpecKey, Range>;
  source: Partial<Record<SpecKey, RateSource>>;
  /** Typical enclosed rooms per 1,000 sqft that the fit-out rate already assumes (mock). */
  typicalRoomsPer1000: number;
  /** M&E / services options offered for this industry on a full fit-out. */
  services: readonly ServiceKey[];
  /** Services still offered as add-ons on a makeover (the reference project already covers air-con, lighting and power). */
  makeoverServices: readonly ServiceKey[];
}

export type ServiceKey = "aircond" | "electrical" | "wetPoints" | "dentalServices" | "kitchenExhaust" | "dataNetwork";

export interface ServiceRate {
  /** perSqft: RM × area. lump: fixed RM. perUnit: RM × quantity. */
  basis: "perSqft" | "lump" | "perUnit";
  range: Range;
  source: RateSource;
}

export const SERVICE_RATES: Record<ServiceKey, ServiceRate> = {
  aircond: { basis: "perSqft", range: [12, 20], source: "mock" },
  electrical: { basis: "lump", range: [6_000, 14_000], source: "mock" },
  wetPoints: { basis: "perUnit", range: [1_500, 3_000], source: "mock" },
  dentalServices: { basis: "perUnit", range: [4_000, 8_000], source: "mock" },
  kitchenExhaust: { basis: "lump", range: [15_000, 35_000], source: "mock" },
  dataNetwork: { basis: "perSqft", range: [3, 6], source: "mock" },
};

const spec = (essential: Range, signature: Range, premium: Range) => ({ essential, signature, premium });

export const INDUSTRY_RATES: Record<IndustryKey, IndustryRates> = {
  gp: {
    sector: "healthcare",
    perSqft: spec([65, 90], [85, 120], [120, 170]),
    source: { signature: "blueprint-illustrative" },
    typicalRoomsPer1000: 5,
    services: ["aircond", "electrical", "wetPoints"],
    makeoverServices: [],
  },
  dental: {
    sector: "healthcare",
    perSqft: spec([80, 110], [105, 145], [145, 200]),
    source: {},
    typicalRoomsPer1000: 5,
    services: ["aircond", "electrical", "wetPoints", "dentalServices"],
    makeoverServices: ["dentalServices"],
  },
  aesthetic: {
    sector: "healthcare",
    perSqft: spec([75, 105], [100, 150], [150, 220]),
    source: {},
    typicalRoomsPer1000: 5,
    services: ["aircond", "electrical", "wetPoints"],
    makeoverServices: [],
  },
  specialist: {
    sector: "healthcare",
    perSqft: spec([70, 100], [95, 135], [135, 190]),
    source: {},
    typicalRoomsPer1000: 5,
    services: ["aircond", "electrical", "wetPoints"],
    makeoverServices: [],
  },
  retail: {
    sector: "commercial",
    perSqft: spec([45, 70], [65, 110], [110, 180]),
    source: {},
    typicalRoomsPer1000: 1,
    services: ["aircond", "electrical", "dataNetwork"],
    makeoverServices: ["dataNetwork"],
  },
  fnb: {
    sector: "commercial",
    perSqft: spec([60, 90], [85, 140], [140, 220]),
    source: {},
    typicalRoomsPer1000: 1,
    services: ["aircond", "electrical", "wetPoints", "kitchenExhaust"],
    makeoverServices: ["kitchenExhaust"],
  },
  office: {
    sector: "commercial",
    perSqft: spec([55, 95], [88, 162], [162, 240]),
    source: { signature: "blueprint-illustrative" },
    typicalRoomsPer1000: 2,
    services: ["aircond", "electrical", "dataNetwork"],
    makeoverServices: ["dataNetwork"],
  },
  wellness: {
    sector: "commercial",
    perSqft: spec([50, 80], [75, 125], [125, 190]),
    source: {},
    typicalRoomsPer1000: 2,
    services: ["aircond", "electrical", "wetPoints"],
    makeoverServices: [],
  },
};

/** Strip-out of an old fit-out before a full fit-out (mock). */
export const STRIPOUT_FACTOR: Range = [1.05, 1.15];

/** Full fit-out only: each enclosed room above or below the typical count shifts the total by this share (mock). */
export const ROOM_DENSITY_STEP = 0.03;
export const ROOM_DENSITY_CLAMP: Range = [0.9, 1.25];
