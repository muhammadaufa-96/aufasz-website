import { ButtonLink, Container, Pending } from "@/components/ui";
import { pages } from "@/content/pages";
import { href, isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/ecabinet", pages[l].ecabinet.metaTitle, pages[l].ecabinet.metaDescription);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = pages[lang].ecabinet;
  return (
    <>
      <section className="bg-midnight-2">
        <Container className="py-14 lg:py-20">
          <Pending>{t.interim}</Pending>
          <div className="mt-8 border-l-2 border-timber pl-6">
            <p className="font-display font-semibold text-silver">{t.brand}</p>
            <h1 className="mt-2 text-hero font-extrabold text-white">{t.title}</h1>
            <p className="mt-6 max-w-[56ch] text-lg text-silver">{t.lead}</p>
          </div>
        </Container>
      </section>
      <Container className="py-14 lg:py-20">
        <ul className="grid gap-4 md:grid-cols-2">
          {t.priorities.map((p, i) => (
            <li key={p.title} className={`rounded-2xl border p-7 ${i === 0 ? "border-silver/50 bg-white/[0.03]" : "border-white/12"}`}>
              <h2 className="text-xl font-bold text-white">{p.title}</h2>
              <p className="mt-2 text-silver">{p.text}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-16 text-2xl font-bold text-white">{t.flowTitle}</h2>
        <ol className="mt-6 grid gap-y-6 md:grid-cols-5 md:gap-x-5">
          {t.flow.map((s, i) => (
            <li key={s} className="border-t border-timber/70 pt-4">
              <span className="font-display text-sm font-bold text-steel">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 text-silver">{s}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href={href(lang, "/contact?industry=office")}>{t.quoteCta}</ButtonLink>
          <ButtonLink href={href(lang, "/contact")} variant="ghost">{t.tradeCta}</ButtonLink>
        </div>
      </Container>
    </>
  );
}
