import type { ReactNode } from "react";
import { HealthSubnav } from "@/components/HealthSubnav";
import type { Lang } from "@/lib/i18n";

/** ezclinic by Enoxin: the light "clinic" theme and its own navigation, still under the Enoxin header and footer. */
export default async function HealthcareLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <div className="theme-clinic min-h-[70vh]">
      <HealthSubnav lang={lang} />
      {children}
    </div>
  );
}
