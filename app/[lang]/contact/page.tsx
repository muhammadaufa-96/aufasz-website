import { ContactForm } from "@/components/tools/ContactForm";
import { ToolPage } from "@/components/ToolPage";
import { Pending } from "@/components/ui";
import { common } from "@/content/common";
import { pages } from "@/content/pages";
import { tools } from "@/content/tools";
import { isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : "en") as Lang;
  return pageMeta(l, "/contact", pages[l].contact.metaTitle, pages[l].contact.metaDescription);
}

export default async function Page({ params }: Props) {
  const lang = (await params).lang as Lang;
  const t = tools[lang].contact;
  const p = pages[lang].contact;
  const pending = common[lang].footer.pending;
  const row = (label: string, value: string | null, link?: string | null) => (
    <div className="border-b border-midnight/10 py-3">
      <dt className="text-[0.88rem] text-midnight/70">{label}</dt>
      <dd className="mt-1">
        {value === null ? (
          <Pending tone="light">{pending}</Pending>
        ) : link ? (
          <a href={link} className="font-semibold text-clinic-deep underline underline-offset-4" {...(/^https?:/.test(link) ? { rel: "noopener noreferrer", target: "_blank" } : {})}>
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
  return (
    <ToolPage title={t.title} lead={t.lead}>
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <ContactForm lang={lang} />
        <aside>
          <h2 className="text-xl font-bold">{p.direct}</h2>
          <dl className="mt-3">
            {row("WhatsApp", site.whatsapp ? site.whatsappDisplay : null, whatsappLink())}
            {row(p.phone, site.phone, site.phoneHref)}
            {row(p.email, site.email, site.email ? `mailto:${site.email}` : null)}
            {row(p.address, site.address)}
          </dl>
          <p className="mt-4 text-[0.92rem] text-midnight/70">{p.hours}</p>
          <p className="mt-6 text-[0.85rem] text-midnight/70">
            {site.company}
            <br />
            {common[lang].footer.cidb}
          </p>
        </aside>
      </div>
    </ToolPage>
  );
}
