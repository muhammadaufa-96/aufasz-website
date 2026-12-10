import { test } from "node:test";
import assert from "node:assert/strict";
import { plan, defaultPlannerInput } from "../../lib/planner.ts";

test("blueprint example: 1,400 sqft GP, 3 consultation + 1 treatment fits and is flagged for review", () => {
  const r = plan({ ...defaultPlannerInput("gp", 1400), mainRooms: 3, treatmentRooms: 1 });
  assert.ok(r.ok);
  assert.ok(r.totals.spare >= 0);
  for (const f of ["dimensions", "accessibility", "toilets", "mAndE"] as const) assert.ok(r.flags.includes(f), f);
  assert.equal(r.rooms.filter((x) => x.kind === "consult").length, 3);
  assert.equal(r.rooms.filter((x) => x.kind === "treatment").length, 1);
  assert.ok(r.rooms.some((x) => x.kind === "reception"));
});

test("rectangles stay inside the unit plan and do not overlap", () => {
  const r = plan({ ...defaultPlannerInput("dental", 1800), mainRooms: 5, treatmentRooms: 1, toilets: 2, staffRoom: true });
  assert.ok(r.ok);
  const eps = 1e-9;
  for (const a of r.rooms) {
    assert.ok(a.rect.x >= -eps && a.rect.y >= -eps && a.rect.x + a.rect.w <= 1 + eps && a.rect.y + a.rect.h <= 1 + eps, a.id);
    for (const b of r.rooms) {
      if (a === b) continue;
      const overlapW = Math.min(a.rect.x + a.rect.w, b.rect.x + b.rect.w) - Math.max(a.rect.x, b.rect.x);
      const overlapH = Math.min(a.rect.y + a.rect.h, b.rect.y + b.rect.h) - Math.max(a.rect.y, b.rect.y);
      assert.ok(overlapW <= eps || overlapH <= eps, `${a.id} overlaps ${b.id}`);
    }
  }
});

test("programme larger than the premise is flagged, not hidden", () => {
  const r = plan({ ...defaultPlannerInput("gp", 600), mainRooms: 6, treatmentRooms: 2 });
  assert.ok(r.ok);
  assert.ok(r.flags.includes("overArea"));
  assert.ok(r.totals.spare < 0);
});

test("dental with X-ray raises the shielding flag; no toilets raises noToilet", () => {
  const r = plan({ ...defaultPlannerInput("dental", 1200), toilets: 0 });
  assert.ok(r.ok);
  assert.ok(r.flags.includes("xrayShielding"));
  assert.ok(r.flags.includes("noToilet"));
});

test("invalid inputs are rejected", () => {
  const r = plan({ ...defaultPlannerInput("gp", 100), mainRooms: 0 });
  assert.equal(r.ok, false);
  if (!r.ok) assert.deepEqual(r.errors, ["area", "rooms"]);
});
