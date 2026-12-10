"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { tools } from "@/content/tools";
import { href, type Lang } from "@/lib/i18n";
import type { ClinicType } from "@/lib/planner";

/**
 * EZ Assistant prototype: a scripted intake, not AI.
 * Phase 4 replaces the script with retrieval over approved knowledge, citations and human escalation.
 */
type Step = "type" | "vacant" | "plan" | "area" | "done";
type Msg = { from: "bot" | "you"; text: string };

const TYPES: ClinicType[] = ["gp", "dental", "aesthetic", "specialist"];
const AREA_MID = [800, 1250, 2000, 1200];

export function AssistantTool({ lang }: { lang: Lang }) {
  const t = tools[lang].assistant;
  const s = t.script;
  const [step, setStep] = useState<Step>("type");
  const [log, setLog] = useState<Msg[]>([
    { from: "bot", text: s.hello },
    { from: "bot", text: s.typeQ },
  ]);
  const [type, setType] = useState<ClinicType>("gp");
  const [vacant, setVacant] = useState(0);
  const [hasPlan, setHasPlan] = useState(true);
  const [areaIdx, setAreaIdx] = useState(3);
  const end = useRef<HTMLLIElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [log]);

  const say = (you: string, ...bot: string[]) => setLog((l) => [...l, { from: "you", text: you }, ...bot.map((text) => ({ from: "bot" as const, text }))]);

  const reset = () => {
    setStep("type");
    setLog([{ from: "bot", text: s.hello }, { from: "bot", text: s.typeQ }]);
  };

  let options: Array<{ label: string; pick: () => void }> = [];
  if (step === "type")
    options = TYPES.map((k) => ({ label: t.typeNames[k], pick: () => (setType(k), say(t.typeNames[k], s.vacantQ), setStep("vacant")) }));
  if (step === "vacant")
    options = s.vacantOpts.map((label, i) => ({
      label,
      pick: () => (setVacant(i), say(label, ...(i === 1 ? [s.notVacant] : []), s.planQ), setStep("plan")),
    }));
  if (step === "plan")
    options = s.planOpts.map((label, i) => ({
      label,
      pick: () => (setHasPlan(i === 0), say(label, ...(i === 1 ? [s.noPlan] : []), s.areaQ), setStep("area")),
    }));
  if (step === "area")
    options = s.areaOpts.map((label, i) => ({ label, pick: () => (setAreaIdx(i), say(label, s.summary), setStep("done")) }));

  const area = AREA_MID[areaIdx];
  const summary = [t.typeNames[type], s.vacantOpts[vacant], `${s.planQ.replace(/\?$/, "")}: ${s.planOpts[hasPlan ? 0 : 1]}`, s.areaOpts[areaIdx]];

  return (
    <div className="mx-auto max-w-3xl">
      <p role="note" className="rounded-xl border border-dashed border-warn/50 bg-[#fff8e8] px-5 py-3 text-[0.92rem] text-[#5b3d00]">
        {t.notice}
      </p>
      <div className="mt-5 rounded-2xl border border-midnight/12 bg-white">
        <ol className="max-h-[52vh] space-y-3 overflow-y-auto p-5 sm:p-6" aria-live="polite" aria-label={t.title}>
          {log.map((m, i) => (
            <li key={i} className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${m.from === "you" ? "rounded-br-sm bg-clinic text-white" : "rounded-bl-sm bg-mist text-midnight"}`}>
                <span className="sr-only">{m.from === "you" ? t.you : t.bot}: </span>
                {m.text}
              </div>
            </li>
          ))}
          {step === "done" && (
            <li className="rounded-xl border border-midnight/12 p-4">
              <ul className="list-disc space-y-1 pl-5 text-[0.92rem]">{summary.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <Link className="rounded-lg bg-clinic px-3 py-3 text-center text-[0.9rem] font-semibold text-white hover:bg-clinic-deep" href={href(lang, `/healthcare/calculator?type=${type}&area=${area}`)}>{s.suggestEstimate}</Link>
                <Link className="rounded-lg border border-clinic/40 px-3 py-3 text-center text-[0.9rem] font-semibold text-clinic-deep hover:border-clinic" href={href(lang, `/healthcare/planner?type=${type}`)}>{s.suggestPlanner}</Link>
                <Link className="rounded-lg border border-clinic/40 px-3 py-3 text-center text-[0.9rem] font-semibold text-clinic-deep hover:border-clinic" href={href(lang, "/healthcare/ckaps")}>{s.suggestCheck}</Link>
              </div>
              <p className="mt-4 text-[0.9rem] text-midnight/70">{s.human}</p>
            </li>
          )}
          <li ref={end} aria-hidden />
        </ol>
        <div className="border-t border-midnight/10 p-4 sm:p-5">
          {options.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label={log[log.length - 1].text}>
              {options.map((o) => (
                <button key={o.label} type="button" onClick={o.pick} className="min-h-11 rounded-full border border-clinic/50 px-4 text-[0.92rem] font-medium text-clinic-deep hover:bg-clinic hover:text-white">
                  {o.label}
                </button>
              ))}
            </div>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[0.9rem]">
            <button type="button" onClick={reset} className="min-h-11 underline underline-offset-4">{t.restart}</button>
            <Link href={href(lang, `/contact?from=assistant&industry=${type}`)} className="min-h-11 py-2.5 font-semibold text-clinic-deep underline underline-offset-4">{t.escalate}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
