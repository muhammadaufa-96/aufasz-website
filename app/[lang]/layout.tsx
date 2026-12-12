import "../globals.css";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { common } from "@/content/common";
import { href, htmlLang, isLang, LANGS } from "@/lib/i18n";
import { ecabinetHref as ecabinetLink, site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  icons: { icon: "/brand/enoxin-mark-grey.png" },
};

export const viewport: Viewport = { themeColor: "#161a38" };

export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = common[lang];
  const ecabinetHref = ecabinetLink(lang);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.company,
    brand: [
      { "@type": "Brand", name: "enoxin.fitout" },
      { "@type": "Brand", name: "ezclinic by Enoxin" },
      { "@type": "Brand", name: "e.cabinet by Enoxin" },
    ],
    url: site.baseUrl,
    logo: `${site.baseUrl}/brand/enoxin-logo-grey.png`,
  };

  return (
    <html lang={htmlLang[lang]}>
      <head>
        {/* Above-the-fold faces: discovered immediately instead of after the CSS */}
        <link rel="preload" href="/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/montserrat-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-midnight"
        >
          {t.skip}
        </a>
        <div className="bg-[#0f1229] py-2 text-center text-[0.8rem] text-silver" role="note">
          <span className="mx-auto block max-w-[1240px] px-5">{t.banner}</span>
        </div>
        <Header lang={lang} ecabinetHref={ecabinetHref} />
        <main id="main">{children}</main>
        <Footer lang={lang} ecabinetHref={ecabinetHref} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
