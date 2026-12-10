/**
 * EZ Planner: CONCEPTUAL ZONING ONLY.
 * Room sizes below are nominal planning allowances for a sketch (MOCK). They are NOT regulatory
 * minimums, NOT CKAPS requirements and NOT construction-ready. Phase 2 replaces them with an
 * approved room programme (see the clinic-layout-planner skill).
 */

export type ClinicType = "gp" | "dental" | "aesthetic" | "specialist";
export type Zone = "public" | "clinical" | "support" | "circulation";
export type RoomKind =
  | "reception"
  | "consult"
  | "treatment"
  | "dentalSurgery"
  | "procedure"
  | "dispensary"
  | "sterilisation"
  | "xray"
  | "toilet"
  | "utility"
  | "staff"
  | "corridor";

export const NOMINAL_SQFT: Record<Exclude<RoomKind, "reception" | "corridor">, number> = {
  consult: 110,
  treatment: 150,
  dentalSurgery: 130,
  procedure: 140,
  dispensary: 60,
  sterilisation: 60,
  xray: 50,
  toilet: 45,
  utility: 60,
  staff: 80,
};

const ZONE_OF: Record<RoomKind, Zone> = {
  reception: "public",
  consult: "clinical",
  treatment: "clinical",
  dentalSurgery: "clinical",
  procedure: "clinical",
  xray: "clinical",
  dispensary: "support",
  sterilisation: "support",
  toilet: "support",
  utility: "support",
  staff: "support",
  corridor: "circulation",
};

export const PLANNER_LIMITS = { minArea: 400, maxArea: 6_000, maxRoomsEach: 12 } as const;
/** Assumed plan proportion (width : depth) because the visitor has not given real dimensions. */
export const ASSUMED_ASPECT = 1.5;
const CIRCULATION_SHARE = 0.18;
const RECEPTION_SHARE = 0.16;
const RECEPTION_MIN = 150;

export interface PlannerInput {
  type: ClinicType;
  areaSqft: number;
  /** Main clinical rooms: consultation (GP/specialist), surgeries (dental), procedure rooms (aesthetic). */
  mainRooms: number;
  treatmentRooms: number;
  toilets: number;
  dispensary: boolean;
  sterilisation: boolean;
  xray: boolean;
  staffRoom: boolean;
}

export interface PlannedRoom {
  id: string;
  kind: RoomKind;
  zone: Zone;
  sqft: number;
  /** Rectangle in a 0..1 unit plan (x right, y down; entrance at the bottom edge). */
  rect: { x: number; y: number; w: number; h: number };
}

export type PlannerFlag =
  | "overArea"
  | "dimensions"
  | "accessibility"
  | "toilets"
  | "mAndE"
  | "xrayShielding"
  | "sterileFlow"
  | "dispensaryControl"
  | "noToilet";

export interface PlannerResult {
  ok: true;
  rooms: PlannedRoom[];
  aspect: number;
  totals: Record<Zone, number> & { programme: number; area: number; spare: number };
  flags: PlannerFlag[];
}

export interface PlannerError {
  ok: false;
  errors: Array<"area" | "rooms">;
}

export function mainRoomKind(type: ClinicType): "dentalSurgery" | "procedure" | "consult" {
  return type === "dental" ? "dentalSurgery" : type === "aesthetic" ? "procedure" : "consult";
}

export function plan(input: PlannerInput): PlannerResult | PlannerError {
  const errors: PlannerError["errors"] = [];
  const a = input.areaSqft;
  if (!Number.isFinite(a) || a < PLANNER_LIMITS.minArea || a > PLANNER_LIMITS.maxArea) errors.push("area");
  const counts = [input.mainRooms, input.treatmentRooms, input.toilets];
  if (counts.some((n) => !Number.isInteger(n) || n < 0 || n > PLANNER_LIMITS.maxRoomsEach) || input.mainRooms < 1) errors.push("rooms");
  if (errors.length) return { ok: false, errors };

  const list: Array<{ kind: RoomKind; sqft: number }> = [];
  const add = (kind: Exclude<RoomKind, "reception" | "corridor">, n = 1) => {
    for (let i = 0; i < n; i++) list.push({ kind, sqft: NOMINAL_SQFT[kind] });
  };
  add(mainRoomKind(input.type), input.mainRooms);
  add("treatment", input.treatmentRooms);
  if (input.xray) add("xray");
  if (input.dispensary) add("dispensary");
  if (input.sterilisation) add("sterilisation");
  add("toilet", input.toilets);
  add("utility");
  if (input.staffRoom) add("staff");

  const reception = Math.max(RECEPTION_MIN, Math.round(a * RECEPTION_SHARE));
  const corridor = Math.round(a * CIRCULATION_SHARE);
  const roomsTotal = list.reduce((s, r) => s + r.sqft, 0);
  const programme = reception + corridor + roomsTotal;
  const spare = a - programme;

  // ---- Layout in a unit square: reception band at the front (bottom), corridor spine up the middle,
  // clinical rooms on the left, support (and any clinical overflow) on the right.
  const scale = Math.max(programme, a); // when over area the sketch shows the programme, flagged
  const receptionH = Math.min(0.4, Math.max(0.18, (reception + Math.max(0, spare)) / scale));
  const bodyH = 1 - receptionH;
  const corridorW = Math.min(0.22, Math.max(0.1, corridor / scale / bodyH));

  const clinical = list.filter((r) => ZONE_OF[r.kind] === "clinical");
  const support = list.filter((r) => ZONE_OF[r.kind] !== "clinical");
  const left: typeof list = [];
  const right: typeof list = [...support];
  const sum = (xs: typeof list) => xs.reduce((s, r) => s + r.sqft, 0);
  for (const r of clinical) (sum(left) <= sum(right) ? left : right).push(r);
  if (right.length === 0 && left.length > 1) right.push(left.pop()!);

  const sideW = 1 - corridorW;
  const leftShare = sum(left) / Math.max(1, sum(left) + sum(right));
  const leftW = sideW * leftShare;
  const rightW = sideW - leftW;

  const rooms: PlannedRoom[] = [];
  let id = 0;
  const stack = (col: typeof list, x: number, w: number) => {
    const total = sum(col);
    let y = 0;
    for (const r of col) {
      const h = (r.sqft / total) * bodyH;
      rooms.push({ id: `r${id++}`, kind: r.kind, zone: ZONE_OF[r.kind], sqft: r.sqft, rect: { x, y, w, h } });
      y += h;
    }
  };
  stack(left, 0, leftW);
  stack(right, leftW + corridorW, rightW);
  rooms.push({ id: "corridor", kind: "corridor", zone: "circulation", sqft: corridor, rect: { x: leftW, y: 0, w: corridorW, h: bodyH } });
  rooms.push({ id: "reception", kind: "reception", zone: "public", sqft: reception, rect: { x: 0, y: bodyH, w: 1, h: receptionH } });

  const totals = { public: reception, clinical: 0, support: 0, circulation: corridor, programme, area: a, spare };
  for (const r of list) totals[ZONE_OF[r.kind] as "clinical" | "support"] += r.sqft;

  const flags: PlannerFlag[] = [];
  if (spare < 0) flags.push("overArea");
  flags.push("dimensions", "accessibility", "mAndE");
  if (input.toilets === 0) flags.push("noToilet");
  else flags.push("toilets");
  if (input.xray) flags.push("xrayShielding");
  if (input.sterilisation) flags.push("sterileFlow");
  if (input.dispensary) flags.push("dispensaryControl");

  return { ok: true, rooms, aspect: ASSUMED_ASPECT, totals, flags };
}

export function defaultPlannerInput(type: ClinicType, areaSqft = 1_400): PlannerInput {
  return {
    type,
    areaSqft,
    mainRooms: 3,
    treatmentRooms: type === "gp" ? 1 : type === "aesthetic" ? 1 : 0,
    toilets: 1,
    dispensary: type === "gp" || type === "specialist",
    sterilisation: type === "dental" || type === "aesthetic",
    xray: type === "dental",
    staffRoom: false,
  };
}
