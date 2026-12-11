import Image from "next/image";
import Link from "next/link";
import { ClinicBand } from "@/components/ClinicBand";
import { IndustryIcon } from "@/components/IndustryIcon";
import { PlanSketch } from "@/components/PlanSketch";
import { ButtonLink, Container, Pending } from "@/components/ui";
import { common } from "@/content/common";
import { home } from "@/content/home";
import { INDUSTRIES } from "@/content/industries";
import { FEATURED, PROJECTS } from "@/content/projects";
import { href, isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/", home[l].meta.title, home[l].meta.description);
}

const TOOL_PATHS = ["/healthcare/calculator", "/healthcare/planner", "/healthcare/ckaps", "/healthcare/assistant"];

export default async function HomePage({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = home[lang];
  const c = common[lang];
  const ecabinetHref = site.ecabinetUrl ?? href(lang, "/ecabinet");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Container className="grid items-center gap-10 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-8 lg:pb-24 lg:pt-20">
          <div>
            <h1 className="metal-text text-hero font-extrabold tracking-[-0.03em]">
              {t.hero.title[0]}
              <br />
              {t.hero.title[1]}
            </h1>
            <p className="mt-7 max-w-[34rem] text-lg text-silver">{t.hero.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={href(lang, "/healthcare")}>{t.hero.primary}</ButtonLink>
              <ButtonLink href="#industries" variant="ghost">
                {t.hero.secondary}
              </ButtonLink>
            </div>
          </div>
          <figure className="lg:pl-6">
            <PlanSketch labels={t.hero.planLabels} title={t.hero.caption} />
            <figcaption className="mt-3 text-[0.85rem] text-steel">
              {t.hero.caption}{" "}
              <Link href={href(lang, "/healthcare/planner")} className="text-silver underline underline-offset-4 hover:text-white">
                {t.hero.captionLink}
              </Link>
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Industry picker: healthcare gets the largest feature, every other industry stays one click away */}
      <section id="industries" aria-labelledby="industries-title" className="scroll-mt-24 border-t border-white/10 py-16 lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <h2 id="industries-title" className="text-display font-bold text-white">
              {t.picker.title}
            </h2>
            <p className="mt-4 text-lg text-silver">{t.picker.lead}</p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            <Link
              href={href(lang, "/healthcare")}
              className="group relative flex flex-col justify-between rounded-2xl bg-mist p-7 text-midnight transition-colors hover:bg-white sm:p-10 lg:col-span-7"
            >
              <div>
                <p className="text-[0.9rem] font-semibold text-clinic-deep">{t.picker.flagshipTag}</p>
                <h3 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-none">{t.picker.flagshipTitle}</h3>
                <p className="mt-2 font-display text-lg font-semibold">{t.picker.flagshipBrand}</p>
                <p className="mt-5 max-w-[46ch] text-midnight/80">{t.picker.flagshipText}</p>
              </div>
              <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-midnight/15 pt-6">
                {t.picker.tools.map((tool) => (
                  <li key={tool.name}>
                    <span className="block font-semibold">{tool.name}</span>
                    <span className="text-[0.9rem] text-midnight/70">{tool.text}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-8 inline-flex min-h-11 w-fit items-center rounded-full bg-midnight px-6 font-semibold text-white group-hover:bg-midnight-3">
                {t.picker.flagshipCta}
              </span>
            </Link>

            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {INDUSTRIES.map((i) => (
                <li key={i}>
                  <Link
                    href={href(lang, `/${i}`)}
                    className="flex h-full items-center gap-5 rounded-2xl border border-white/12 bg-midnight-2/60 p-5 transition-colors hover:border-silver/60 hover:bg-midnight-2"
                  >
                    <IndustryIcon industry={i} className="h-12 w-12 shrink-0 text-silver" />
                    <span>
                      <span className="block font-display text-lg font-bold text-white">{c.industries[i]}</span>
                      <span className="mt-0.5 block text-[0.9rem] leading-snug text-silver">{t.picker.others[i]}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Healthcare band, previewing the clinic theme */}
      <section aria-labelledby="clinic-title" className="theme-clinic bg-mist py-16 lg:py-24">
        <Container>
          <p className="font-display text-[0.95rem] font-semibold text-clinic-deep">ezclinic by Enoxin</p>
          <h2 id="clinic-title" className="mt-2 text-display font-extrabold">
            {t.clinic.title}
          </h2>
          <p className="mt-4 max-w-[60ch] text-lg text-midnight/80">{t.clinic.lead}</p>
          <div className="mt-10">
            <ClinicBand lang={lang} />
          </div>
          <div className="mt-14 grid gap-6 border-t border-midnight/15 pt-10 md:grid-cols-[1fr_2fr]">
            <h3 className="text-xl font-bold">{t.clinic.ckapsTitle}</h3>
            <p className="max-w-[68ch] text-midnight/80">{t.clinic.ckapsText}</p>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.picker.tools.map((tool, i) => (
              <li key={tool.name}>
                <Link href={href(lang, TOOL_PATHS[i])} className="block h-full rounded-xl border border-midnight/15 bg-white px-5 py-4 transition-colors hover:border-clinic">
                  <span className="block font-semibold">{tool.name}</span>
                  <span className="text-[0.9rem] text-midnight/70">{tool.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Process: a real sequence, so it is numbered */}
      <section aria-labelledby="process-title" className="py-16 lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <h2 id="process-title" className="text-display font-bold text-white">
              {t.process.title}
            </h2>
            <p className="mt-4 text-lg text-silver">{t.process.lead}</p>
          </div>
          <ol className="mt-12 grid gap-y-10 md:grid-cols-5 md:gap-x-6">
            {t.process.steps.map((s, i) => (
              <li key={s.title} className="relative border-t border-silver/40 pt-6">
                <span aria-hidden className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-silver" />
                <span className="font-display text-sm font-bold text-steel">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] text-silver">{s.text}</p>
                {i === 2 && !site.siteVisitFee.confirmed && (
                  <p className="mt-3">
                    <Pending>{t.process.feeNote}</Pending>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* e.cabinet */}
      <section aria-labelledby="cabinet-title" className="bg-midnight-2 py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="border-l-2 border-timber pl-6">
            <p className="font-display font-semibold text-silver">{t.cabinet.brand}</p>
            <h2 id="cabinet-title" className="mt-2 text-display font-bold text-white">
              {t.cabinet.title}
            </h2>
            <p className="mt-5 max-w-[52ch] text-lg text-silver">{t.cabinet.text}</p>
            <ButtonLink href={ecabinetHref} variant="ghost" className="mt-8">
              {t.cabinet.cta}
            </ButtonLink>
          </div>
          <div className="rounded-2xl border border-white/12 p-7">
            <h3 className="text-xl font-bold text-white">{t.cabinet.tradeTitle}</h3>
            <p className="mt-3 text-silver">{t.cabinet.tradeText}</p>
          </div>
        </Container>
      </section>

      {/* Proof: real finished projects (content/projects.ts) */}
      <section aria-labelledby="proof-title" className="py-16 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 id="proof-title" className="text-display font-bold text-white">
                {t.proof.title}
              </h2>
              <p className="mt-4 text-lg text-silver">{t.proof.text}</p>
            </div>
            <Link href={href(lang, "/projects")} className="min-h-11 shrink-0 font-semibold text-white underline underline-offset-4">
              {t.proof.cta}
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
            {FEATURED.map(({ slug, photo }, n) => {
              const pr = PROJECTS.find((x) => x.slug === slug)!;
              const ph = pr.photos[photo];
              return (
                <li key={slug} className={n === 0 ? "sm:col-span-2 md:row-span-2" : ""}>
                  <Link
                    href={href(lang, `/projects#${pr.sector}`)}
                    className="group relative block h-full min-h-56 overflow-hidden rounded-xl bg-midnight-2"
                  >
                    <Image
                      src={ph.src}
                      alt={ph.alt[lang]}
                      fill
                      sizes={n === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/90 to-transparent p-4 pt-10">
                      <span className="block font-bold text-white">{pr.name}</span>
                      <span className="block text-[0.9rem] text-silver">{pr.place ?? pr.kind[lang]}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-[0.95rem] text-steel">{t.proof.reviews}</p>
        </Container>
      </section>

      {/* Final CTA */}
      <section aria-labelledby="final-title" className="border-t border-white/10 py-16 lg:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 id="final-title" className="text-display font-bold text-white">
              {t.final.title}
            </h2>
            <p className="mt-4 text-lg text-silver">{t.final.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={href(lang, "/estimate")}>{t.final.estimate}</ButtonLink>
            <ButtonLink href={href(lang, "/contact")} variant="ghost">
              {t.final.contact}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
