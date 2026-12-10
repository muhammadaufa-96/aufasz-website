import { test } from "node:test";
import assert from "node:assert/strict";
import { assessReadiness, READINESS_ITEMS } from "../../lib/readiness.ts";

test("nothing answered → early, everything missing", () => {
  const r = assessReadiness({});
  assert.equal(r.score, 0);
  assert.equal(r.level, "early");
  assert.equal(r.missing.length, READINESS_ITEMS.length);
  assert.equal(r.missing[0], "premise"); // heaviest first
});

test("all yes → 100, ready, nothing missing", () => {
  const all = Object.fromEntries(READINESS_ITEMS.map((i) => [i.key, "yes"]));
  const r = assessReadiness(all);
  assert.equal(r.score, 100);
  assert.equal(r.level, "ready");
  assert.deepEqual(r.missing, []);
});

test("unsure counts half and is listed separately", () => {
  const all = Object.fromEntries(READINESS_ITEMS.map((i) => [i.key, "unsure"]));
  const r = assessReadiness(all);
  assert.equal(r.score, 50);
  assert.equal(r.level, "gettingReady");
  assert.equal(r.unsure.length, READINESS_ITEMS.length);
});
