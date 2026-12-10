import { Container, Pending } from "@/components/ui";
import { common } from "@/content/common";
import { pages } from "@/content/pages";
import { isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/privacy", pages[l].privacy.metaTitle, pages[l].privacy.metaDescription);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = pages[lang].privacy;
  return (
    <Container className="max-w-3xl py-14 lg:py-20">
      <h1 className="text-display font-extrabold text-white">{t.title}</h1>
      <p className="mt-6"><Pending>{common[lang].pendingApproval}</Pending></p>
      <p className="mt-4 text-lg text-silver">{t.pending}</p>
      <h2 className="mt-10 text-xl font-bold text-white">{t.now}</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-silver">{t.nowItems.map((x) => <li key={x}>{x}</li>)}</ul>
    </Container>
  );
}
