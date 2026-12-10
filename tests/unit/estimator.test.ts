import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, typicalRooms, formatRM } from "../../lib/estimator.ts";

test("blueprint example: 1,000 sqft GP clinic, Signature → RM85,000–120,000", () => {
  const r = estimate({ industry: "gp", areaSqft: 1000, spec: "signature", condition: "bare" });
  assert.ok(r.ok);
  assert.equal(r.min, 85_000);
  assert.equal(r.max, 120_000);
  assert.equal(r.rateSource, "blueprint-illustrative");
});

test("blueprint example: 1,500 sqft office, Signature → RM132,000–243,000", () => {
  const r = estimate({ industry: "office", areaSqft: 1500, spec: "signature", condition: "bare" });
  assert.ok(r.ok);
  assert.equal(r.min, 132_000);
  assert.equal(r.max, 243_000);
});

test("typical room count leaves the total unchanged", () => {
  const rooms = typicalRooms("gp", 1000);
  assert.equal(rooms, 5);
  const a = estimate({ industry: "gp", areaSqft: 1000, spec: "signature", condition: "bare", rooms });
  assert.ok(a.ok);
  assert.equal(a.min, 85_000);
  assert.equal(a.lines.some((l) => l.key === "rooms"), false);
});

test("more rooms than typical raises the range; density factor is clamped", () => {
  const more = estimate({ industry: "gp", areaSqft: 1000, spec: "signature", condition: "bare", rooms: 7 });
  assert.ok(more.ok);
  assert.equal(more.min, 90_000); // 85,000 × 1.06
  assert.equal(more.max, 128_000); // 120,000 × 1.06 = 127,200 → rounded up
  const many = estimate({ industry: "gp", areaSqft: 1000, spec: "signature", condition: "bare", rooms: 40 });
  assert.ok(many.ok);
  assert.equal(many.max, 150_000); // clamped at ×1.25
});

test("condition factor applies to the base before services", () => {
  const r = estimate({ industry: "gp", areaSqft: 1000, spec: "signature", condition: "existing" });
  assert.ok(r.ok);
  assert.equal(r.min, 89_000); // 85,000 × 1.05 = 89,250 → rounded down
  assert.equal(r.max, 138_000);
});

test("services add on top: per-sqft, lump and per-unit", () => {
  const r = estimate({
    industry: "gp", areaSqft: 1000, spec: "signature", condition: "bare",
    services: { aircond: true, electrical: true, wetPoints: 3 },
  });
  assert.ok(r.ok);
  // base 85k–120k + aircond 12k–20k + electrical 6k–14k + 3 wet points 4.5k–9k
  assert.equal(r.min, 107_000);
  assert.equal(r.max, 163_000);
});

test("services not offered for the industry are ignored", () => {
  const r = estimate({ industry: "office", areaSqft: 1500, spec: "signature", condition: "bare", services: { kitchenExhaust: true } });
  assert.ok(r.ok);
  assert.equal(r.max, 243_000);
});

test("invalid input returns field errors instead of a number", () => {
  const r = estimate({ industry: "gp", areaSqft: 50, spec: "signature", condition: "bare", rooms: -1 });
  assert.equal(r.ok, false);
  if (!r.ok) assert.deepEqual(r.errors, ["area", "rooms"]);
  const nan = estimate({ industry: "gp", areaSqft: Number.NaN, spec: "signature", condition: "bare" });
  assert.equal(nan.ok, false);
});

test("min never exceeds max across all industries, specs and conditions", () => {
  for (const industry of ["gp", "dental", "aesthetic", "specialist", "retail", "fnb", "office", "wellness"] as const)
    for (const spec of ["essential", "signature", "premium"] as const)
      for (const condition of ["bare", "existing", "sameUse"] as const)
        for (const areaSqft of [200, 777, 1400, 20000]) {
          const r = estimate({ industry, areaSqft, spec, condition, rooms: 0, services: { aircond: true } });
          assert.ok(r.ok);
          assert.ok(r.min <= r.max && r.min > 0, `${industry}/${spec}/${condition}/${areaSqft}`);
        }
});

test("formatRM", () => {
  assert.equal(formatRM(85000), "RM85,000");
});
