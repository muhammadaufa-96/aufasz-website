import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { estimate, formatRM } from "../../lib/estimator.ts";
import { price, pyRound, pyRound2, templateInputs, type RateCard } from "../../lib/pricing/engine.ts";
import { CONDITIONS, INDUSTRIES, SPECS } from "../../lib/pricing/keys.ts";

const card: RateCard = JSON.parse(readFileSync(new URL("../fixtures/ratecard.fixture.json", import.meta.url), "utf8"));
const gp = card.types[0];

test("pyRound matches Python's half-to-even rounding", () => {
  assert.equal(pyRound(2.5), 2);
  assert.equal(pyRound(3.5), 4);
  assert.equal(pyRound(2.4), 2);
  assert.equal(pyRound2(2.675), 2.67);
});

test("template quantities follow area and rooms; room-linked items follow a room override", () => {
  const t = templateInputs(gp, 1000);
  assert.equal(t.rooms, 4);
  assert.equal(t.flooring, 1000);
  assert.equal(t.doors_standard, 3);
  assert.equal(templateInputs(gp, 1000, 6).doors_standard, 5);
  assert.equal(templateInputs(gp, 100).rooms, 1); // min
});

test("engine: per-unit, per-sqft, choice, minimum charge, FOC excluded, rounded up", () => {
  const p = price(card, "gp", "mid", templateInputs(gp, 1000));
  // spc 7,000 + rooms 12,000 + doors 2,400 + demolition 2,500 + piping min 3,000 + toilet 4,000 + signage 10,000
  assert.equal(p.subtotal, 40_900);
  assert.equal(p.net, 41_000);
  assert.equal(p.focValue, 10_000);
  assert.equal(p.lines.find((l) => l.key === "piping")?.amount, 3_000);
  assert.equal(p.lines.some((l) => l.key === "loose_items"), false);
});

test("engine: Asas applies the finish factor only to finish-linked items", () => {
  const p = price(card, "gp", "asas", templateInputs(gp, 1000));
  assert.equal(p.subtotal, 6_160 + 10_560 + 2_112 + 2_500 + 3_000 + 4_000 + 10_000);
  assert.equal(p.net, 39_000);
});

test("estimate: range is -15% / +10% of the rate-card price, rounded outward", () => {
  const r = estimate(card, { industry: "gp", areaSqft: 1000, spec: "signature", condition: "light" });
  assert.ok(r.ok);
  assert.equal(r.min, 34_000); // 41,000 × 0.85 = 34,850
  assert.equal(r.max, 46_000); // 41,000 × 1.10 = 45,100
  assert.deepEqual(r.included, ["ckaps"]);
  assert.deepEqual(
    r.sections,
    [
      { key: "prelim", amount: 2_500 },
      { key: "wall", amount: 19_000 },
      { key: "door", amount: 2_400 },
      { key: "floor", amount: 7_000 },
      { key: "carpentry", amount: 10_000 },
    ],
  );
  assert.equal(r.defaults.rooms, 4);
  assert.deepEqual(r.defaults.adjustments, { toilets: 1, signage_outdoor: 1, three_phase: false });
  assert.equal(r.rateVersion, "fixture-1");
});

test("estimate: demolition follows the job type", () => {
  const none = estimate(card, { industry: "gp", areaSqft: 1000, spec: "signature", condition: "none" });
  const heavy = estimate(card, { industry: "gp", areaSqft: 1000, spec: "signature", condition: "heavy" });
  assert.ok(none.ok && heavy.ok);
  assert.ok(none.max < heavy.max);
});

test("estimate: rooms and adjustments override the template", () => {
  const base = estimate(card, { industry: "gp", areaSqft: 1000, spec: "signature", condition: "light" });
  const more = estimate(card, {
    industry: "gp", areaSqft: 1000, spec: "signature", condition: "light", rooms: 6,
    adjustments: { toilets: 2, three_phase: true, signage_outdoor: 0 },
  });
  assert.ok(base.ok && more.ok);
  // +2 rooms (6,000) +2 doors (1,600) +1 toilet (4,000) +3-phase (5,000) −signage (10,000) = +6,600 → net 48,000
  assert.equal(more.min, Math.floor((48_000 * 0.85) / 1000) * 1000);
  assert.equal(more.defaults.rooms, 4); // defaults stay the template's
});

test("estimate: specialist and wellness borrow another template and say so; sample rates are flagged", () => {
  const s = estimate(card, { industry: "specialist", areaSqft: 1000, spec: "signature", condition: "light" });
  const w = estimate(card, { industry: "wellness", areaSqft: 1000, spec: "signature", condition: "light" });
  assert.ok(s.ok && w.ok);
  assert.equal(s.adapted, true);
  assert.equal(w.hasSampleRates, true);
  assert.equal(s.hasSampleRates, false);
});

test("estimate: invalid input and a missing rate card return errors, never a number", () => {
  const bad = estimate(card, { industry: "gp", areaSqft: 50, spec: "signature", condition: "light", rooms: -1 });
  assert.equal(bad.ok, false);
  if (!bad.ok) assert.deepEqual(bad.errors, ["area", "rooms"]);
  const wrongAdj = estimate(card, { industry: "office", areaSqft: 1000, spec: "signature", condition: "light", adjustments: { xray_rooms: 1 } });
  assert.ok(!wrongAdj.ok && wrongAdj.errors.includes("adjustments"));
  const none = estimate(null, { industry: "gp", areaSqft: 1000, spec: "signature", condition: "light" });
  assert.ok(!none.ok && none.errors.includes("unavailable"));
});

test("formatRM uses Malaysian grouping", () => {
  assert.equal(formatRM(129500), "RM129,500");
});

const real = new URL("../../data/ratecard.json", import.meta.url);
test("real rate card (local only): every industry, finish, job type and size gives a sane range", { skip: !existsSync(real) && "data/ratecard.json not present" }, () => {
  const rc: RateCard = JSON.parse(readFileSync(real, "utf8"));
  for (const industry of INDUSTRIES)
    for (const spec of SPECS)
      for (const condition of CONDITIONS)
        for (const areaSqft of [200, 800, 1400, 3000, 20000]) {
          const r = estimate(rc, { industry, areaSqft, spec, condition });
          assert.ok(r.ok, `${industry}/${spec}/${condition}/${areaSqft}`);
          assert.ok(r.min > 0 && r.min < r.max, `${industry}/${spec}/${condition}/${areaSqft}`);
        }
});
