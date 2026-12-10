"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { tools } from "@/content/tools";
import { href, type Lang } from "@/lib/i18n";
import { assessReadiness, READINESS_ITEMS, type Answer, type ReadinessKey } from "@/lib/readiness";
import { buttonClass } from "../ui";

const ANSWERS: Answer[] = ["yes", "no", "unsure"];

export function CheckTool({ lang }: { lang: Lang }) {
  const t = tools[lang].check;
  const id = useId();
  const [answers, setAnswers] = useState<Partial<Record<ReadinessKey, Answer>>>({});
  const r = assessReadiness(answers);
  const level = t.levels[r.level];
  const brief = href(lang, `/contact?from=check&score=${r.score}&missing=${r.missing.slice(0, 5).join(",")}`);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
      <form onSubmit={(e) => e.preventDefault()} aria-label={t.title}>
        <ol className="space-y-3">
          {READINESS_ITEMS.map((item, i) => {
            const q = t.items[item.key];
            return (
              <li key={item.key}>
                <fieldset className="rounded-xl border border-midnight/12 bg-white p-5">
                  <legend className="sr-only">{q.q}</legend>
                  <p aria-hidden className="font-semibold">
                    <span className="mr-2 font-display text-[0.85rem] text-clinic-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {q.q}
                  </p>
                  <p className="mt-1 text-[0.88rem] text-midnight/70">{q.why}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ANSWERS.map((a) => (
                      <label
                        key={a}
                        className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-midnight/20 px-4 text-[0.92rem] has-[:checked]:border-clinic has-[:checked]:bg-clinic has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-clinic"
                      >
                        <input
                          type="radio"
                          name={`${id}-${item.key}`}
                          value={a}
                          checked={answers[item.key] === a}
                          onChange={() => setAnswers((s) => ({ ...s, [item.key]: a }))}
                          className="sr-only"
                        />
                        {t.answers[a]}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </li>
            );
          })}
        </ol>
      </form>

      <aside className="lg:sticky lg:top-40 lg:self-start" aria-labelledby={`${id}-res`}>
        <div className="rounded-2xl bg-midnight p-6 text-white sm:p-8" aria-live="polite">
          <h2 id={`${id}-res`} className="text-[0.95rem] font-semibold text-silver">{t.score}</h2>
          <p className="mt-2 font-display text-5xl font-extrabold tabular-nums" data-testid="readiness-score">{r.score}%</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15" aria-hidden>
            <div className="h-full rounded-full bg-silver transition-[width] duration-300" style={{ width: `${r.score}%` }} />
          </div>
          <p className="mt-2 text-[0.85rem] text-steel">{r.answered}/{READINESS_ITEMS.length} {t.progress}</p>
          <h3 className="mt-6 text-xl font-bold">{level.title}</h3>
          <p className="mt-2 text-silver">{level.text}</p>
        </div>
        <div className="mt-4 rounded-2xl border border-midnight/12 bg-white p-6 text-[0.92rem]">
          <h3 className="font-bold">{t.missing}</h3>
          {r.missing.length ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-midnight/80">{r.missing.map((k) => <li key={k}>{t.items[k].q}</li>)}</ul>
          ) : (
            <p className="mt-2 text-midnight/70">{t.none}</p>
          )}
          {r.unsure.length > 0 && (
            <>
              <h3 className="mt-5 font-bold">{t.unsure}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-midnight/80">{r.unsure.map((k) => <li key={k}>{t.items[k].q}</li>)}</ul>
            </>
          )}
          <p className="mt-5 rounded-lg bg-mist p-4 text-[0.88rem] text-midnight/75">{t.disclaimer}</p>
          <Link href={brief} className={`${buttonClass("clinic")} mt-5 w-full`}>{t.next}</Link>
        </div>
      </aside>
    </div>
  );
}
