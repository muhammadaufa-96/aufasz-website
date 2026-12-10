"use client";

import { useEffect, useId, useRef, useState } from "react";
import { common } from "@/content/common";
import { tools } from "@/content/tools";
import { formatRM } from "@/lib/estimator";
import type { Lang } from "@/lib/i18n";
import type { IndustryKey } from "@/lib/pricing/keys";
import { whatsappLink } from "@/lib/site";
import { buttonClass, Pending } from "../ui";
import { readParams } from "./fields";

const INDUSTRY_KEYS: IndustryKey[] = ["gp", "dental", "aesthetic", "specialist", "retail", "fnb", "office", "wellness"];
type Loc = "klangValley" | "outside" | "unsure";
type Errors = Partial<Record<"name" | "phone" | "email" | "industry" | "consent", string>>;

/** Malaysian mobile: 01x-xxx xxxx, optionally with +60 / 60. */
export function isMyMobile(v: string): boolean {
  return /^(\+?60|0)1\d{8,9}$/.test(v.replace(/[\s-]/g, ""));
}

export function ContactForm({ lang }: { lang: Lang }) {
  const t = tools[lang].contact;
  const names = tools[lang].estimate.industries;
  const id = useId();
  const [form, setForm] = useState({ name: "", phone: "", email: "", industry: "" as IndustryKey | "", location: "klangValley" as Loc, area: "", message: "", consent: false });
  const [context, setContext] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const p = readParams();
    const ind = p.get("industry") as IndustryKey | null;
    const area = p.get("area");
    setForm((f) => ({
      ...f,
      industry: ind && INDUSTRY_KEYS.includes(ind) ? ind : f.industry,
      area: area && /^\d{3,5}$/.test(area) ? area : f.area,
    }));
    const ctx: string[] = [];
    const from = p.get("from");
    if (from) ctx.push(`${from === "estimate" ? "EZ Estimate" : from === "planner" ? "EZ Planner" : from === "check" ? "EZ Check" : "EZ Assistant"}`);
    const range = p.get("range")?.match(/^(\d+)-(\d+)$/);
    if (range) ctx.push(`${formatRM(+range[1], lang)} – ${formatRM(+range[2], lang)} (${common[lang].mock})`);
    const score = p.get("score");
    if (score && /^\d{1,3}$/.test(score)) ctx.push(`${tools[lang].check.score}: ${score}%`);
    const rooms = p.get("rooms");
    if (rooms && /^\d{1,2}$/.test(rooms)) ctx.push(`${tools[lang].estimate.rooms}: ${rooms}`);
    setContext(ctx);
  }, [lang]);

  const validate = (): Errors => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = t.errors.name;
    if (!isMyMobile(form.phone)) e.phone = t.errors.phone;
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.errors.email;
    if (!form.industry) e.industry = t.errors.industry;
    if (!form.consent) e.consent = t.errors.consent;
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setDone(true);
    requestAnimationFrame(() => doneRef.current?.focus());
  };

  const briefText = [
    `${t.name}: ${form.name}`,
    `${t.phone}: ${form.phone}`,
    form.email && `${t.email}: ${form.email}`,
    form.industry && `${t.industry}: ${names[form.industry]}`,
    `${t.location}: ${t.locations[form.location]}`,
    form.area && `${t.area}: ${form.area}`,
    ...context,
    form.message && `${t.message} ${form.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  if (done) {
    const wa = whatsappLink(briefText);
    return (
      <div className="rounded-2xl border border-midnight/12 bg-white p-6 sm:p-8">
        <h2 ref={doneRef} tabIndex={-1} className="text-2xl font-bold">{t.successTitle}</h2>
        <p className="mt-2 text-midnight/75">{t.successText}</p>
        <pre className="mt-5 whitespace-pre-wrap rounded-xl bg-mist p-5 font-sans text-[0.95rem]" data-testid="brief">{briefText}</pre>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {wa ? (
            <a href={wa} className={buttonClass("clinic")} rel="noopener noreferrer" target="_blank">{t.whatsapp}</a>
          ) : (
            <Pending tone="light">{t.whatsappPending}</Pending>
          )}
          <button type="button" onClick={() => setDone(false)} className={buttonClass("dark", "ghost")}>{t.edit}</button>
        </div>
      </div>
    );
  }

  const input = "mt-1.5 block h-12 w-full rounded-lg border border-midnight/20 bg-white px-4 aria-[invalid=true]:border-[#a12a2a]";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-[0.88rem] font-medium text-[#a12a2a]">{errors[k]}</p>
    ) : null;
  const a11y = (k: keyof Errors) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined });
  const setF = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  const errorList = Object.entries(errors).filter(([, v]) => v);

  return (
    <form noValidate onSubmit={submit} className="space-y-5 rounded-2xl border border-midnight/12 bg-white p-6 sm:p-8">
      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-lg border border-[#a12a2a]/40 bg-[#fdf0f0] p-4 text-[0.92rem] text-[#7a1d1d]">
          <p className="font-semibold">{t.errors.summary}</p>
          <ul className="mt-1 list-disc pl-5">
            {errorList.map(([k, v]) => (
              <li key={k}><a href={`#${id}-${k}`} className="underline">{v}</a></li>
            ))}
          </ul>
        </div>
      )}

      {context.length > 0 && (
        <div className="rounded-lg bg-mist p-4 text-[0.92rem]">
          <p className="font-semibold">{t.fromTool}</p>
          <ul className="mt-1 list-disc pl-5 text-midnight/80">{context.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="font-semibold">{t.name}</label>
          <input id={`${id}-name`} autoComplete="name" className={input} value={form.name} onChange={(e) => setF("name", e.target.value)} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="font-semibold">{t.phone}</label>
          <input id={`${id}-phone`} type="tel" autoComplete="tel" inputMode="tel" placeholder={t.phoneHint} className={input} value={form.phone} onChange={(e) => setF("phone", e.target.value)} {...a11y("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="font-semibold">
            {t.email} <span className="font-normal text-midnight/70">({t.optional})</span>
          </label>
          <input id={`${id}-email`} type="email" autoComplete="email" className={input} value={form.email} onChange={(e) => setF("email", e.target.value)} {...a11y("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor={`${id}-industry`} className="font-semibold">{t.industry}</label>
          <select id={`${id}-industry`} className={input} value={form.industry} onChange={(e) => setF("industry", e.target.value as IndustryKey)} {...a11y("industry")}>
            <option value="">—</option>
            {INDUSTRY_KEYS.map((k) => <option key={k} value={k}>{names[k]}</option>)}
          </select>
          {err("industry")}
        </div>
        <div>
          <label htmlFor={`${id}-location`} className="font-semibold">{t.location}</label>
          <select id={`${id}-location`} className={input} value={form.location} onChange={(e) => setF("location", e.target.value as Loc)}>
            {(["klangValley", "outside", "unsure"] as const).map((k) => <option key={k} value={k}>{t.locations[k]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-area`} className="font-semibold">
            {t.area} <span className="font-normal text-midnight/70">({t.optional})</span>
          </label>
          <input id={`${id}-area`} inputMode="numeric" className={input} value={form.area} onChange={(e) => setF("area", e.target.value.replace(/[^\d]/g, "").slice(0, 5))} />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="font-semibold">
          {t.message} <span className="font-normal text-midnight/70">({t.optional})</span>
        </label>
        <textarea id={`${id}-message`} rows={4} maxLength={1000} placeholder={t.messageHint} className={`${input} h-auto py-3`} value={form.message} onChange={(e) => setF("message", e.target.value)} />
      </div>
      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input id={`${id}-consent`} type="checkbox" checked={form.consent} onChange={(e) => setF("consent", e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-clinic" {...a11y("consent")} />
          <span>{t.consent}</span>
        </label>
        {err("consent")}
      </div>
      <p className="text-[0.85rem] text-midnight/70">{common[lang].notSent}</p>
      <button type="submit" className={`${buttonClass("dark")} w-full sm:w-auto`}>{t.submit}</button>
    </form>
  );
}
