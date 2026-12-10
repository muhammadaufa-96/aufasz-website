"use client";

import { useEffect, useRef, useState } from "react";
import type { EstimateErrorKey, EstimateInput, EstimateResult } from "@/lib/estimator";

export type EstimateState =
  | { status: "loading"; result: EstimateResult | null }
  | { status: "ok"; result: EstimateResult }
  | { status: "error"; result: null; error: EstimateErrorKey | "network" };

/** Asks the server for a range (the rate card never reaches the browser). Debounced; keeps the last good result while loading. */
export function useEstimate(input: EstimateInput | null, delay = 250): EstimateState {
  const [state, setState] = useState<EstimateState>({ status: "loading", result: null });
  const last = useRef<EstimateResult | null>(null);
  const key = input ? JSON.stringify(input) : "";

  useEffect(() => {
    if (!key) return;
    const ctrl = new AbortController();
    setState({ status: "loading", result: last.current });
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/estimate", { method: "POST", headers: { "Content-Type": "application/json" }, body: key, signal: ctrl.signal });
        const data = await res.json();
        if (data?.ok) {
          last.current = data as EstimateResult;
          setState({ status: "ok", result: data as EstimateResult });
        } else {
          setState({ status: "error", result: null, error: (data?.errors?.[0] as EstimateErrorKey) ?? "network" });
        }
      } catch (e) {
        if ((e as Error).name !== "AbortError") setState({ status: "error", result: null, error: "network" });
      }
    }, delay);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [key, delay]);

  return state;
}
