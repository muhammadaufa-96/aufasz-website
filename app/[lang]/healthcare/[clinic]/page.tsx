import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, Container } from "@/components/ui";
import { CLINIC_TYPES, healthcare, TOOL_KEYS } from "@/content/healthcare";
import { href, isLang, LANGS, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import type { ClinicType } from "@/lib/planner";

type Props = { params: Promise<{ lang: string; clinic: string }> };

// Unknown values still 404, but through notFound() so the branded page renders inside the layout.
export const dynamicParams = true;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => CLINIC_TYPES.map((clinic) => ({ lang, clinic })));
}

const isClinic = (c: string): c is ClinicType => (CLINIC_TYPES as readonly string[]).includes(c);

export async function generateMetadata({ params }: Props) {
  const { lang, clinic } = await params;
  if (!isLang(lang) || !isClinic(clinic)) return {};
  const c = healthcare[lang].clinics[clinic];
  return pageMeta(lang, `/healthcare/${clinic}`, `${c.title} | ezclinic by Enoxin`, c.lead);
}

export default async function ClinicPage({ params }: Props) {
  const { lang: l, clinic } = await params;
  if (!isClinic(clinic)) notFound();
  const lang = l as Lang;
  const t = healthcare[lang];
  const c = t.clinics[clinic];
  const L = t.clinicPage;

  return (
    <>
      <section className="border-b border-midnight/10">
        <Container className="py-14 lg:py-20">
          <Link href={href(lang, "/healthcare")} className="text-[0.92rem] text-midnight/65 underline-offset-4 hover:underline">
            {t.backToHub}
          </Link>
          <h1 className="mt-4 max-w-4xl text-display font-extrabold">{c.title}</h1>
          <p className="mt-5 max-w-[60ch] text-lg text-midnight/80">{c.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={href(lang, `/healthcare/calculator?type=${clinic}`)} tone="clinic">
              {t.tools.calculator.cta}
            </ButtonLink>
            <ButtonLink href={href(lang, `/healthcare/planner?type=${clinic}`)} tone="clinic" variant="ghost">
              {t.tools.planner.cta}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 md:grid-cols-3 lg:py-20">
        <section aria-labelledby="spaces">
          <h2 id="spaces" className="text-xl font-bold">{L.spaces}</h2>
          <ul className="mt-4 space-y-2">
            {c.spaces.map((s) => (
              <li key={s} className="flex items-baseline gap-3 border-b border-midnight/10 pb-2">
                <span aria-hidden className="inline-block h-2.5 w-2.5 shrink-0 border border-midnight/60" />
                {s}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="questions">
          <h2 id="questions" className="text-xl font-bold">{L.questions}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-clinic">
            {c.questions.map((q) => <li key={q}>{q}</li>)}
          </ul>
        </section>
        <section aria-labelledby="early">
          <h2 id="early" className="text-xl font-bold">{L.early}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-clinic">
            {c.early.map((q) => <li key={q}>{q}</li>)}
          </ul>
          <p className="mt-4 text-[0.88rem] text-midnight/70">{L.earlyNote}</p>
        </section>
      </Container>

      <section aria-labelledby="prep" className="bg-mist py-14">
        <Container>
          <h2 id="prep" className="text-2xl font-bold">{L.toolsTitle}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TOOL_KEYS.map((k) => (
              <li key={k}>
                <Link href={href(lang, `/healthcare/${k}${k === "calculator" || k === "planner" ? `?type=${clinic}` : ""}`)} className="block h-full rounded-xl border border-midnight/12 bg-white p-5 hover:border-clinic">
                  <span className="block font-semibold">{t.tools[k].name}</span>
                  <span className="mt-1 block text-[0.9rem] text-midnight/70">{t.tools[k].cta}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[0.92rem] font-semibold">{L.other}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {CLINIC_TYPES.filter((x) => x !== clinic).map((x) => (
              <li key={x}>
                <Link href={href(lang, `/healthcare/${x}`)} className="inline-flex min-h-11 items-center rounded-full border border-midnight/20 px-4 hover:border-midnight">
                  {t.clinics[x].name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
