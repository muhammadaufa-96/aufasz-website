/**
 * Enoxin pricing engine: a TypeScript port of the staff "Kalkulator Anggaran Enoxin"
 * (itself a port of enoxin-pricing/pricing_engine.py). Pure functions, no data.
 * The rate card is passed in; the real one is loaded server-side only (lib/pricing/card.ts).
 */

export type Tier = "asas" | "mid" | "premium";
export type ItemType = "flag" | "choice" | "per_unit" | "per_unit_min" | "per_sqft" | "pass_through";

export interface CardItem {
  key: string;
  input: string;
  section: string;
  type: ItemType;
  unit: string;
  desc: string;
  rate: Record<string, number> | null;
  min?: number;
  markup?: number;
  /** Rate follows the finish level (Asas factor applies). */
  finish?: boolean;
  /** Included at no charge by default. */
  foc_default?: boolean;
  /** Sample rate, not yet confirmed by Aufa. */
  sample?: boolean;
}

export type TemplateRule = number | boolean | string | { per?: number; area?: number; rooms?: number; add?: number; min?: number };

export interface CardType {
  id: string;
  name: string;
  adjust: number;
  clinic?: boolean;
  defaultFinish?: string;
  template: Record<string, TemplateRule>;
}

export interface RateCard {
  version: string;
  asasFactor: number;
  rounding: number;
  discount: { default: number; team: number; max: number };
  benchmarks?: Record<string, [number, number]>;
  types: CardType[];
  items: CardItem[];
}

export type Inputs = Record<string, number | boolean | string | undefined>;

export interface PriceLine {
  key: string;
  input: string;
  section: string;
  qty: number;
  unitRate: number;
  amount: number;
  foc: boolean;
  sample: boolean;
}

export interface Price {
  lines: PriceLine[];
  /** Chargeable total before rounding. */
  subtotal: number;
  /** Net selling price (after the usual discount), rounded up to card.rounding. Includes SST. */
  net: number;
  focValue: number;
}

/** Python's round(): half to even. */
export function pyRound(x: number): number {
  const f = Math.floor(x);
  const d = x - f;
  if (d > 0.5) return f + 1;
  if (d < 0.5) return f;
  return f % 2 === 0 ? f : f + 1;
}

export function pyRound2(x: number): number {
  const y = x * 100;
  const f = Math.floor(y);
  if (y - f === 0.5 && Number.isInteger(x * 8)) return (f % 2 === 0 ? f : f + 1) / 100;
  return Number(x.toFixed(2));
}

function qtyOf(it: CardItem, inp: Inputs): number {
  const v = inp[it.input];
  if (it.type === "flag" || it.type === "choice") return v ? 1 : 0;
  if (v == null || v === false || v === "") return 0;
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

export function unitRate(it: CardItem, inp: Inputs, tier: Tier, card: RateCard, typeId: string): number | null {
  if (it.type === "pass_through" || !it.rate) return null;
  const t = card.types.find((x) => x.id === typeId);
  const adj = t && Number(t.adjust) > 0 ? Number(t.adjust) : 1;
  let r: number | undefined;
  if (it.type === "choice") {
    r = it.rate[String(inp[it.input])];
    if (r == null) return null;
  } else {
    r = it.rate[tier === "premium" ? "premium" : "mid"];
    if (tier === "asas" && it.finish) r = pyRound2(r * card.asasFactor);
  }
  return adj !== 1 ? r * adj : r;
}

export function price(card: RateCard, typeId: string, tier: Tier, inp: Inputs): Price {
  const lines: PriceLine[] = [];
  for (const it of card.items) {
    if (it.type === "pass_through") continue; // supplier pass-through (loose furniture) is quoted separately
    const q = qtyOf(it, inp);
    if (!q) continue;
    const ur = unitRate(it, inp, tier, card, typeId);
    if (ur == null) continue;
    const qty = it.type === "choice" ? 1 : q;
    let amount = ur * qty;
    if (it.type === "per_unit_min") amount = Math.max(amount, it.min ?? 0);
    lines.push({ key: it.key, input: it.input, section: it.section, qty, unitRate: ur, amount: pyRound2(amount), foc: !!it.foc_default, sample: !!it.sample });
  }
  const subtotal = lines.filter((l) => !l.foc).reduce((s, l) => s + l.amount, 0);
  const focValue = lines.filter((l) => l.foc).reduce((s, l) => s + l.amount, 0);
  const step = card.rounding || 1000;
  return { lines, subtotal, net: Math.ceil(subtotal / step) * step, focValue };
}

/** Default quantities for a project type at a floor area. `rooms` overrides the template room count; room-linked items follow it. */
export function templateInputs(type: CardType, sqft: number, roomsOverride?: number): Inputs {
  const tpl = type.template;
  const res = (rule: TemplateRule, rooms: number): number | boolean | string => {
    if (rule == null || typeof rule !== "object") return rule;
    let v = 0;
    if (rule.per != null) v = Math.round(sqft / rule.per) + (rule.add ?? 0);
    else if (rule.area != null) v = Math.round(sqft * rule.area);
    else if (rule.rooms != null) v = rooms + rule.rooms;
    if (rule.min != null) v = Math.max(rule.min, v);
    return v;
  };
  const rooms = roomsOverride ?? ("rooms" in tpl ? Number(res(tpl.rooms, 0)) : 0);
  const out: Inputs = {};
  for (const k of Object.keys(tpl)) out[k] = k === "rooms" ? rooms : res(tpl[k], rooms);
  return out;
}
