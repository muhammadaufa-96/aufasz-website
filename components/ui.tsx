import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Tone = "light" | "dark" | "clinic";
const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[0.95rem] font-semibold transition-colors";
const solid: Record<Tone, string> = {
  light: "bg-white text-midnight hover:bg-silver",
  dark: "bg-midnight text-white hover:bg-midnight-3",
  clinic: "bg-clinic text-white hover:bg-clinic-deep",
};
const ghost: Record<Tone, string> = {
  light: "border border-white/40 text-white hover:border-white hover:bg-white/5",
  dark: "border border-midnight/30 text-midnight hover:border-midnight",
  clinic: "border border-clinic/40 text-clinic-deep hover:border-clinic",
};

export function ButtonLink({
  href,
  children,
  tone = "light",
  variant = "solid",
  className = "",
  plain = false,
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  variant?: "solid" | "ghost";
  className?: string;
  /** Use a plain <a> for pages outside the Next router, such as the static e.cabinet page. */
  plain?: boolean;
}) {
  const cls = `${base} ${variant === "solid" ? solid[tone] : ghost[tone]} ${className}`;
  if (plain) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  if (/^https?:/.test(href)) {
    return (
      <a href={href} className={cls} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export const buttonClass = (tone: Tone = "light", variant: "solid" | "ghost" = "solid") =>
  `${base} ${variant === "solid" ? solid[tone] : ghost[tone]}`;

/** Small visible label for anything not approved yet. */
export function Pending({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border border-dashed px-2 py-0.5 text-[0.78rem] font-medium ${
        tone === "dark" ? "border-silver/50 text-silver" : "border-warn/50 text-warn"
      }`}
    >
      <svg aria-hidden width="10" height="10" viewBox="0 0 10 10">
        <circle cx="5" cy="5" r="4" fill="none" stroke="currentColor" strokeDasharray="2 1.5" />
      </svg>
      {children}
    </span>
  );
}
