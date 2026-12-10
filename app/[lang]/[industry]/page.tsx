import Link from "next/link";
import { notFound } from "next/navigation";
import { IndustryIcon } from "@/components/IndustryIcon";
import { ButtonLink, Container } from "@/components/ui";
import { common } from "@/content/common";
import { industries, INDUSTRIES, type Industry } from "@/content/industries";
import { href, isLang, LANGS, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string; industry: string }> };

// Unknown values still 404, but through notFound() so the branded page renders inside the layout.
export const dynamicParams = true;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => INDUSTRIES.map((industry) => ({ lang, industry })));
}

const isIndustry = (i: string): i is Industry => (INDUSTRIES as readonly string[]).includes(i);

export async function generateMetadata({ params }: Props) {
  const { lang, industry } = await params;
  if (!isLang(lang) || !isIndustry(industry)) return {};
  const p = industries[lang].pages[industry];
  return pageMeta(lang, `/${industry}`, p.metaTitle, p.metaDescription);
}

export default async function IndustryPage({ params }: Props) {
  const { lang: l, industry } = await params;
  if (!isIndustry(industry)) notFound();
  const lang = l as Lang;
  const p = industries[lang].pages[industry];
  const L = industries[lang].labels;
  const names = common[lang].industries;

  return (
    <>
      <section>
        <Container className="grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:py-20">
          <div>
            <IndustryIcon industry={industry} className="h-14 w-14 text-silver" />
            <h1 className="mt-6 text-display font-extrabold text-white">{p.title}</h1>
            <p className="mt-5 max-w-[58ch] text-lg text-silver">{p.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={href(lang, `/estimate?industry=${industry}`)}>{L.estimate}</ButtonLink>
              <ButtonLink href={href(lang, `/contact?industry=${industry}`)} variant="ghost">{L.contact}</ButtonLink>
            </div>
          </div>
          <aside className="rounded-2xl bg-mist p-6 text-midnight">
            <p className="font-semibold">{L.clinicCross}</p>
            <p className="mt-1 text-[0.95rem] text-midnight/75">ezclinic by Enoxin</p>
            <Link href={href(lang, "/healthcare")} className="mt-4 inline-flex min-h-11 items-center font-semibold text-clinic-deep underline underline-offset-4">
              {L.clinicCrossCta}
            </Link>
          </aside>
        </Container>
      </section>

      <Container className="grid gap-12 border-t border-white/10 py-14 md:grid-cols-2 lg:py-20">
        <section aria-labelledby="build">
          <h2 id="build" className="text-2xl font-bold text-white">{L.build}</h2>
          <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
            {p.build.map((b) => (
              <li key={b} className="border-b border-white/10 py-3 text-silver">{b}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="questions">
          <h2 id="questions" className="text-2xl font-bold text-white">{L.questions}</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-silver marker:text-steel">
            {p.questions.map((q) => <li key={q}>{q}</li>)}
          </ul>
          {p.styles && (
            <div className="mt-10">
              <h3 className="text-lg font-bold text-white">{p.styles.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.styles.items.map((s) => (
                  <li key={s} className="rounded-full border border-white/20 px-4 py-2 text-[0.92rem] text-silver">{s}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </Container>

      <section className="border-t border-white/10 py-12">
        <Container>
          <p className="text-[0.92rem] text-steel">{L.others}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {INDUSTRIES.filter((i) => i !== industry).map((i) => (
              <li key={i}>
                <Link href={href(lang, `/${i}`)} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 text-silver hover:border-white hover:text-white">
                  {names[i]}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
