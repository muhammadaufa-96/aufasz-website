import { Container, Pending } from "@/components/ui";
import { pages } from "@/content/pages";
import { isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/projects", pages[l].projects.metaTitle, pages[l].projects.metaDescription);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = pages[lang].projects;
  return (
    <Container className="py-14 lg:py-20">
      <h1 className="text-display font-extrabold text-white">{t.title}</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-silver">{t.lead}</p>
      <ul className="mt-8 flex flex-wrap gap-2" aria-label={t.title}>
        {t.filters.map((f) => (
          <li key={f} className="rounded-full border border-white/20 px-4 py-2 text-[0.92rem] text-steel">{f}</li>
        ))}
      </ul>
      <p className="mt-10 max-w-[60ch] text-silver">{t.empty}</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, n) => (
          <li key={n} className="flex aspect-[4/3] items-end rounded-xl border border-dashed border-silver/30 p-5">
            <Pending>{t.slot}</Pending>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[0.95rem] text-steel">{t.beforeAfter}</p>
    </Container>
  );
}
