"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui";
import { common } from "@/content/common";
import { pages } from "@/content/pages";
import { href, type Lang } from "@/lib/i18n";

export default function NotFound() {
  const lang: Lang = /^\/ms(\/|$)/.test(usePathname() ?? "") ? "ms" : "en";
  const t = pages[lang].notFound;
  const c = common[lang];
  const links: Array<[string, string]> = [
    ["/", t.home],
    ["/healthcare", c.nav.healthcare],
    ["/estimate", c.footer.estimate],
    ["/contact", c.nav.contact],
  ];
  return (
    <Container className="py-20 lg:py-28">
      <p className="font-display text-sm font-bold text-steel">404</p>
      <h1 className="mt-2 text-display font-extrabold text-white">{t.title}</h1>
      <p className="mt-4 max-w-[52ch] text-lg text-silver">{t.text}</p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {links.map(([p, label]) => (
          <li key={p}>
            <Link href={href(lang, p)} className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-white hover:border-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
