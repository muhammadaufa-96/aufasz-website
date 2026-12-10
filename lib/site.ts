/**
 * Company facts used across the site.
 * Anything marked PLACEHOLDER is not yet approved and renders with a visible "pending" label.
 * Do not replace a placeholder with a guess. Replace it only with a confirmed value from management.
 */
export const site = {
  company: "Enoxin Development Sdn. Bhd.",
  /** PLACEHOLDER: SSM registration number */
  ssm: null as string | null,
  /** PLACEHOLDER: canonical production domain. Used for sitemap, canonical URLs and hreflang. */
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** WhatsApp, international format without "+". Confirmed by Aufa, December 2026. */
  whatsapp: "601158547313" as string | null,
  /** The same number as Malaysians write it. */
  whatsappDisplay: "011-5854 7313",
  /** PLACEHOLDER */
  phone: null as string | null,
  /** PLACEHOLDER */
  email: null as string | null,
  /** PLACEHOLDER */
  address: null as string | null,
  /** PLACEHOLDER: e.cabinet standalone website. Until set, links go to the interim /ecabinet page. */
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
