import { NextResponse, type NextRequest } from "next/server";
import { estimate, type EstimateInput } from "@/lib/estimator";
import { loadRateCard } from "@/lib/pricing/card";

/**
 * POST /api/estimate: indicative range from the Enoxin rate card.
 * The rate card stays on the server; the response carries only the range, section totals and template defaults.
 */
export const dynamic = "force-dynamic";

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 120;
const hits = new Map<string, { n: number; t: number }>();

function limited(ip: string): boolean {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > WINDOW_MS) {
    hits.set(ip, { n: 1, t: now });
    if (hits.size > 5_000) for (const [k, v] of hits) if (now - v.t > WINDOW_MS) hits.delete(k);
    return false;
  }
  h.n += 1;
  return h.n > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, errors: ["rate"] }, { status: 429 });

  const text = await req.text();
  if (text.length > 2_000) return NextResponse.json({ ok: false, errors: ["size"] }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, errors: ["json"] }, { status: 400 });
  }
  if (typeof body !== "object" || body === null) return NextResponse.json({ ok: false, errors: ["json"] }, { status: 400 });

  const b = body as Record<string, unknown>;
  const input = {
    industry: b.industry,
    areaSqft: b.areaSqft,
    spec: b.spec,
    condition: b.condition,
    rooms: b.rooms,
    adjustments: b.adjustments,
  } as EstimateInput;

  const result = estimate(loadRateCard(), input);
  const status = result.ok ? 200 : result.errors.includes("unavailable") ? 503 : 422;
  return NextResponse.json(result, { status, headers: { "Cache-Control": "no-store" } });
}
