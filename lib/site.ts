/**
 * Company facts used across the site.
 * Anything marked PLACEHOLDER is not yet approved and renders with a visible "pending" label.
 * Do not replace a placeholder with a guess. Replace it only with a confirmed value from management.
 */
export const site = {
  company: "Enoxin Development Sdn. Bhd.",
  /** SSM registration number. Confirmed by Aufa, December 2026. */
  ssm: "202501038295" as string | null,
  /** PLACEHOLDER: canonical production domain. Used for sitemap, canonical URLs and hreflang. */
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** WhatsApp, international format without "+". Confirmed by Aufa, December 2026. */
  whatsapp: "601158547313" as string | null,
  /** The same number as Malaysians write it. */
  whatsappDisplay: "011-5854 7313",
  /** Office line, as published on enoxin.my (December 2026). */
  phone: "03-8657 7987" as string | null,
  phoneHref: "tel:+60386577987",
  /** As published on enoxin.my (contact page). */
  email: "info@enoxin.my" as string | null,
  /** Office, as published on enoxin.my. The CIDB certificate lists a different registered address (Puchong). */
  address: "No. 58, Jalan Hillpark 11/2, Pusat Perdagangan Hillpark, 42300 Bandar Puncak Alam, Selangor" as string | null,
  /** CIDB registration certificate (Perakuan Pendaftaran), published on enoxin.my. */
  cidb: {
    grade: "G3",
    number: "0120260622-SL173308",
    specialisations: ["B04", "CE21"],
    validUntil: "2028-06-24",
  },
  /** Year Enoxin says it started work, as stated on enoxin.my (about page and FAQ). */
  since: 2015,
  social: {
    instagram: "https://www.instagram.com/enoxin.fitout/",
    instagramHandle: "@enoxin.fitout",
    tiktok: "https://www.tiktok.com/@enoxinfitout",
    tiktokHandle: "@enoxinfitout",
  },
  /** Set only if e.cabinet moves to its own domain. Until then it lives at /ecabinet (public/ecabinet/index.html). */
  ecabinetUrl: null as string | null,
  /** From the blueprint. Status: pending final confirmation of terms and geographical edge cases. */
  siteVisitFee: { klangValley: 100, outside: 250, confirmed: false },
  /** "ezclinic" is a working name pending owner approval, trademark and domain checks. */
  healthcareBrandConfirmed: false,
} as const;

/** wa.me link, optionally with a prefilled message. Returns null while the number is unset. */
export function whatsappLink(message?: string): string | null {
  if (!site.whatsapp) return null;
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Link to the e.cabinet page, opened in the visitor's language. It is a static page, so use a plain <a>, not next/link. */
export const ecabinetHref = (lang: "en" | "ms") => site.ecabinetUrl ?? `/ecabinet?lang=${lang}`;
