import { CheckTool } from "@/components/tools/CheckTool";
import { ToolPage } from "@/components/ToolPage";
import { healthcare } from "@/content/healthcare";
import { tools } from "@/content/tools";
import { isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/healthcare/ckaps", `${tools[l].check.title} | ezclinic by Enoxin`, healthcare[l].tools.ckaps.does);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = tools[lang].check;
  return (
    <ToolPage title={t.title} lead={t.lead}>
      <CheckTool lang={lang} />
    </ToolPage>
  );
}
