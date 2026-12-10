import { AssistantTool } from "@/components/tools/AssistantTool";
import { ToolPage } from "@/components/ToolPage";
import { healthcare } from "@/content/healthcare";
import { tools } from "@/content/tools";
import { isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/healthcare/assistant", `${tools[l].assistant.title} | ezclinic by Enoxin`, healthcare[l].tools.assistant.does);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = tools[lang].assistant;
  return (
    <ToolPage title={t.title} lead={t.lead}>
      <AssistantTool lang={lang} />
    </ToolPage>
  );
}
