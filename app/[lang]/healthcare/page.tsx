import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";
import { CLINIC_TYPES, healthcare, TOOL_KEYS } from "@/content/healthcare";
import { PROJECTS } from "@/content/projects";
import { href, isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/healthcare", healthcare[l].meta.title, healthcare[l].meta.description);
}

export default async function HealthcareHub({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = healthcare[lang];

  return (
    <>
      <section className="border-b border-midnight/10">
        <Container className="grid gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <p className="hidden items-baseline gap-2 lg:flex">
              <span className="font-display text-2xl font-extrabold">ezclinic</span>
              <span className="text-midnight/70">{t.hero.brandBy}</span>
            </p>
            <h1 className="text-hero lg:mt-5 font-extrabold text-midnight">{t.hero.title}</h1>
            <p className="mt-6 max-w-[34rem] text-lg text-midnight/80">{t.hero.lead}</p>
          </div>
          <div className="self-end">
            <h2 className="text-lg font-bold">{t.hero.choose}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {CLINIC_TYPES.map((c) => (
                <li key={c}>
                  <Link
                    href={href(lang, `/healthcare/${c}`)}
                    className="flex h-full min-h-28 flex-col justify-between rounded-xl border border-midnight/15 bg-white p-5 transition-colors hover:border-clinic"
                  >
                    <span className="font-display text-xl font-bold">{t.clinics[c].short}</span>
                    <span className="mt-3 text-[0.88rem] leading-snug text-midnight/70">{t.clinics[c].spaces.slice(1, 3).join(", ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="tools-title" className="py-14 lg:py-20">
        <Container>
          <h2 id="tools-title" className="text-display font-extrabold">
            {t.toolsTitle}
          </h2>
          <p className="mt-4 max-w-[60ch] text-lg text-midnight/80">{t.toolsLead}</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {TOOL_KEYS.map((k) => {
              const tool = t.tools[k];
              return (
                <li key={k} className="flex flex-col rounded-2xl border border-midnight/12 bg-white p-7">
                  <h3 className="text-2xl font-bold">{tool.name}</h3>
                  <p className="mt-3 text-midnight/85">{tool.does}</p>
                  <p className="mt-3 border-l-2 border-clinic/50 pl-3 text-[0.92rem] text-midnight/65">{tool.doesNot}</p>
                  <ButtonLink href={href(lang, `/healthcare/${k}`)} tone="clinic" className="mt-6 self-start">
                    {tool.cta}
                  </ButtonLink>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="built-title" className="bg-mist py-14 lg:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 id="built-title" className="text-display font-extrabold">{t.built.title}</h2>
              <p className="mt-3 text-lg text-midnight/75">{t.built.text}</p>
            </div>
            <Link href={href(lang, "/projects#healthcare")} className="min-h-11 shrink-0 font-semibold text-clinic-deep underline underline-offset-4">
              {t.built.cta}
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.filter((p) => p.sector === "healthcare").slice(0, 4).map((p) => (
              <li key={p.slug}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-white">
                  <Image src={p.photos[0].src} alt={p.photos[0].alt[lang]} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <p className="mt-3 font-bold">{p.name}</p>
                <p className="text-[0.92rem] text-midnight/70">{[p.kind[lang], p.place].filter(Boolean).join(", ")}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="flow-title" className="py-14 lg:py-20">
        <Container>
          <h2 id="flow-title" className="text-display font-extrabold">
            {t.flowTitle}
          </h2>
          <ol className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
            {t.flow.map((step, i) => (
              <li key={step} className="border-t-2 border-midnight/80 pt-4">
                <span className="font-display text-sm font-bold text-clinic-deep">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-1.5 font-medium leading-snug">{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="ckaps-title" className="py-14 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="ckaps-title" className="text-display font-extrabold">
            {t.ckaps.title}
          </h2>
          <div className="space-y-4 text-lg text-midnight/85">
            <p>{t.ckaps.text}</p>
            <p className="text-[0.95rem] text-midnight/65">{t.ckaps.source}</p>
            <p className="rounded-xl bg-mist p-5 text-[1rem] font-medium">{t.ckaps.limits}</p>
          </div>
        </Container>
      </section>

      <section className="border-t border-midnight/10 py-10">
        <Container className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
          <h2 className="text-lg font-bold">{t.track.title}</h2>
          <p className="text-midnight/70">{t.track.text}</p>
        </Container>
      </section>
    </>
  );
}
