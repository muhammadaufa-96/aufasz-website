import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { RateCard } from "./engine.ts";

/**
 * Server-only. Loads the real Enoxin rate card, which must never be committed (the repository is public):
 *   1. RATE_CARD_JSON env var (JSON, or base64 of the JSON) for deployments
 *   2. data/ratecard.json (git-ignored) for local development
 * Returns null when neither exists; the estimator then says rates are not configured.
 */
let cached: RateCard | null | undefined;

export function loadRateCard(): RateCard | null {
  if (cached !== undefined) return cached;
  try {
    const env = process.env.RATE_CARD_JSON?.trim();
    if (env) cached = JSON.parse(env.startsWith("{") ? env : Buffer.from(env, "base64").toString("utf8")) as RateCard;
    else {
      const file = path.join(process.cwd(), "data", "ratecard.json");
      cached = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as RateCard) : null;
    }
  } catch {
    cached = null;
  }
  return cached;
}
