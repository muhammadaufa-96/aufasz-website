import Image from "next/image";
import Link from "next/link";
import { common } from "@/content/common";
import { INDUSTRIES } from "@/content/industries";
import { href, type Lang } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";
import { Container, Pending } from "./ui";

export function Footer({ lang, ecabinetHref }: { lang: Lang; ecabinetHref: string }) {
  const t = common[lang];
  const f = t.footer;
  const contactRow = (label: string, value: string | null, link?: string | null, external = true) => (
    <li className="flex flex-wrap items-center gap-2">
      <span className="text-steel">{label}</span>
      {value ? (
        link ? (
          <a href={link} className="text-white underline-offset-4 hover:underline" {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}>
            {value}
          </a>
        ) : (
          <span>{value}</span>
        )
      ) : (
        <Pending>{f.pending}</Pending>
      )}
    </li>
  );

  return (
    <footer className="border-t border-white/10 bg-midnight text-silver">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/brand/enoxin-logo-white.png" alt="Enoxin" width={682} height={177} className="h-12 w-auto" />
          <p className="mt-8 text-[0.85rem] text-steel">{f.divisions}</p>
          <ul className="mt-3 space-y-3 text-[0.95rem]">
            <li><span className="font-semibold text-white">enoxin.fitout</span><br />{f.fitout}</li>
            <li><Link href={href(lang, "/healthcare")} className="font-semibold text-white hover:underline">ezclinic by Enoxin</Link><br />{f.ezclinic}</li>
            <li><Link href={ecabinetHref} className="font-semibold text-white hover:underline">e.cabinet by Enoxin</Link><br />{f.ecabinet}</li>
          </ul>
        </div>
        <nav aria-label={f.explore}>
          <p className="text-[0.85rem] text-steel">{f.explore}</p>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            <li><Link className="hover:text-white" href={href(lang, "/healthcare")}>{t.nav.healthcare}</Link></li>
            {INDUSTRIES.map((i) => (
              <li key={i}><Link className="hover:text-white" href={href(lang, `/${i}`)}>{t.industries[i]}</Link></li>
            ))}
            <li><Link className="hover:text-white" href={href(lang, "/projects")}>{t.nav.projects}</Link></li>
            <li><Link className="hover:text-white" href={href(lang, "/estimate")}>{f.estimate}</Link></li>
          </ul>
        </nav>
        <div>
          <p className="text-[0.85rem] text-steel">{f.contact}</p>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            {contactRow("WhatsApp", site.whatsapp ? site.whatsappDisplay : null, whatsappLink())}
            {contactRow(f.phone, site.phone, site.phoneHref, false)}
            {contactRow(f.email, site.email, site.email ? `mailto:${site.email}` : null, false)}
          </ul>
          <p className="mt-4 max-w-[34ch] text-[0.92rem]">
            <span className="text-steel">{f.office}</span>
            <br />
            {site.address ?? <Pending>{f.pending}</Pending>}
          </p>
          <p className="mt-4 text-[0.92rem]">
            <span className="text-steel">{f.follow}</span>
            <br />
            <a href={site.social.instagram} className="text-white underline-offset-4 hover:underline" rel="noopener noreferrer" target="_blank">Instagram {site.social.instagramHandle}</a>
            <br />
            <a href={site.social.tiktok} className="text-white underline-offset-4 hover:underline" rel="noopener noreferrer" target="_blank">TikTok {site.social.tiktokHandle}</a>
          </p>
          <Link href={href(lang, "/contact")} className="mt-6 inline-block font-semibold text-white underline-offset-4 hover:underline">
            {t.nav.contact}
          </Link>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-[0.82rem] text-steel md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl">
            © 2026 {site.company}
            {" · "}
            {f.ssm} {site.ssm ?? <Pending>{f.pending}</Pending>}
            <br />
            {f.cidb} {f.since}
            <br />
            {f.legal} {site.healthcareBrandConfirmed ? null : f.workingName}
          </p>
          <Link href={href(lang, "/privacy")} className="hover:text-white">{f.privacy}</Link>
        </Container>
      </div>
    </footer>
  );
}
