/**
 * EZ Check: readiness of the visitor's PLANNING INFORMATION for a consultation.
 * This is not a regulatory assessment and never returns a CKAPS pass/fail.
 */

export type Answer = "yes" | "no" | "unsure";

export const READINESS_ITEMS = [
  { key: "clinicType", weight: 2 },
  { key: "premise", weight: 3 },
  { key: "tenancy", weight: 2 },
  { key: "access", weight: 1 },
  { key: "floorPlan", weight: 3 },
  { key: "landlord", weight: 2 },
  { key: "roomList", weight: 2 },
  { key: "budget", weight: 2 },
  { key: "timeline", weight: 1 },
  { key: "utilities", weight: 1 },
  { key: "ckapsStarted", weight: 1 },
] as const;

export type ReadinessKey = (typeof READINESS_ITEMS)[number]["key"];
export type ReadinessLevel = "early" | "gettingReady" | "ready";

export interface ReadinessResult {
  score: number; // 0..100
  level: ReadinessLevel;
  answered: number;
  missing: ReadinessKey[]; // "no" answers, heaviest first
  unsure: ReadinessKey[];
}

export function assessReadiness(answers: Partial<Record<ReadinessKey, Answer>>): ReadinessResult {
  const total = READINESS_ITEMS.reduce((s, i) => s + i.weight, 0);
  let got = 0;
  let answered = 0;
  const missing: Array<{ key: ReadinessKey; weight: number }> = [];
  const unsure: Array<{ key: ReadinessKey; weight: number }> = [];

  for (const item of READINESS_ITEMS) {
    const a = answers[item.key];
    if (a) answered++;
    if (a === "yes") got += item.weight;
    else if (a === "unsure") {
      got += item.weight / 2;
      unsure.push(item);
    } else missing.push(item); // "no" or unanswered both count as missing information
  }

  const score = Math.round((got / total) * 100);
  const level: ReadinessLevel = score >= 75 ? "ready" : score >= 40 ? "gettingReady" : "early";
  const byWeight = (a: { weight: number }, b: { weight: number }) => b.weight - a.weight;
  return {
    score,
    level,
    answered,
    missing: missing.sort(byWeight).map((m) => m.key),
    unsure: unsure.sort(byWeight).map((m) => m.key),
  };
}
