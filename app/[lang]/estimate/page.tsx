import { EstimateTool } from "@/components/tools/EstimateTool";
import { ToolPage } from "@/components/ToolPage";
import { pages } from "@/content/pages";
import { tools } from "@/content/tools";
import { isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/estimate", pages[l].estimate.metaTitle, pages[l].estimate.metaDescription);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = tools[lang].estimate;
  return (
    <ToolPage title={t.commercialTitle} lead={t.commercialLead}>
      <EstimateTool lang={lang} mode="commercial" />
    </ToolPage>
  );
}
