/** Public-facing keys for the estimator. No rates here: the rate card is loaded server-side only. */

export type IndustryKey = "gp" | "dental" | "aesthetic" | "specialist" | "retail" | "fnb" | "office" | "wellness";
export type Sector = "healthcare" | "commercial";
/** Finish level shown to visitors. Maps to the rate card's Asas / Standard / Premium. */
export type SpecKey = "essential" | "signature" | "premium";
/** How much has to come out first: maps to the rate card's demolition choice. */
export type ConditionKey = "none" | "light" | "heavy";
/** Scope items a visitor may change. Everything else follows the rate card template for the area. */
export type AdjustKey = "toilets" | "signage_outdoor" | "three_phase" | "dental_chairs" | "xray_rooms" | "kitchen_hood";
export type SectionKey = "prelim" | "wall" | "door" | "mne" | "floor" | "carpentry" | "other";
export type IncludedKey = "ckaps" | "ramp" | "cctv" | "accessDoor" | "xraySubDb" | "relocate" | "other";

export const INDUSTRIES: readonly IndustryKey[] = ["gp", "dental", "aesthetic", "specialist", "retail", "fnb", "office", "wellness"];
export const CONDITIONS: readonly ConditionKey[] = ["none", "light", "heavy"];
export const SPECS: readonly SpecKey[] = ["essential", "signature", "premium"];

export const SECTOR: Record<IndustryKey, Sector> = {
  gp: "healthcare", dental: "healthcare", aesthetic: "healthcare", specialist: "healthcare",
  retail: "commercial", fnb: "commercial", office: "commercial", wellness: "commercial",
};

/** Rate card project type used for each website industry. `adapted` = no template of its own yet; labelled on screen. */
export const CARD_TYPE: Record<IndustryKey, { id: string; adapted: boolean }> = {
  gp: { id: "gp", adapted: false },
  dental: { id: "dental", adapted: false },
  aesthetic: { id: "aesthetic", adapted: false },
  specialist: { id: "gp", adapted: true },
  retail: { id: "retail", adapted: false },
  fnb: { id: "fnb", adapted: false },
  office: { id: "office", adapted: false },
  wellness: { id: "office", adapted: true },
};

export const TIER: Record<SpecKey, "asas" | "mid" | "premium"> = { essential: "asas", signature: "mid", premium: "premium" };
export const DEMOLITION: Record<ConditionKey, "" | "light" | "heavy"> = { none: "", light: "light", heavy: "heavy" };

/** Adjustments offered per industry; kind decides the control (stepper or checkbox). */
export const ADJUST_KIND: Record<AdjustKey, { kind: "count" | "flag"; max: number }> = {
  toilets: { kind: "count", max: 6 },
  signage_outdoor: { kind: "count", max: 4 },
  three_phase: { kind: "flag", max: 1 },
  dental_chairs: { kind: "count", max: 12 },
  xray_rooms: { kind: "count", max: 3 },
  kitchen_hood: { kind: "flag", max: 1 },
};

export const ADJUSTABLE: Record<IndustryKey, readonly AdjustKey[]> = {
  gp: ["toilets", "signage_outdoor", "three_phase"],
  dental: ["dental_chairs", "xray_rooms", "toilets", "signage_outdoor"],
  aesthetic: ["toilets", "signage_outdoor", "three_phase"],
  specialist: ["toilets", "signage_outdoor", "three_phase"],
  retail: ["toilets", "signage_outdoor"],
  fnb: ["kitchen_hood", "toilets", "signage_outdoor"],
  office: ["toilets", "three_phase"],
  wellness: ["toilets", "signage_outdoor", "three_phase"],
};

export const SECTION_KEY: Record<string, SectionKey> = {
  "PRELIMINARY WORKS": "prelim",
  "WALL & WET WORKS": "wall",
  "DOOR & GLASS WORKS": "door",
  "ELECTRICAL & MECHANICAL WORKS": "mne",
  "FLOORING & CEILING WORKS": "floor",
  "SIGNAGE & CARPENTRY WORKS": "carpentry",
};

export const INCLUDED_KEY: Record<string, IncludedKey> = {
  ckaps_management: "ckaps",
  portable_ramp: "ramp",
  cctv_4ch: "cctv",
  access_door: "accessDoor",
  sub_db_xray: "xraySubDb",
  relocate_items: "relocate",
};

/**
 * Range around the rate-card price. Checked against Enoxin's past projects (data/calibration.json, not in git):
 * standard projects priced from area alone landed between 15% below and 10% above the rate-card figure.
 * Mixed-use, multi-lot and competitively discounted jobs fall outside, which the result text says.
 */
export const BAND: readonly [number, number] = [0.85, 1.1];
