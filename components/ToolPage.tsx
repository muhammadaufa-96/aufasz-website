import type { ReactNode } from "react";
import { Container } from "./ui";

/** Light "drawing sheet" layout shared by every tool page. */
export function ToolPage({ title, lead, kicker, children }: { title: string; lead: string; kicker?: ReactNode; children: ReactNode }) {
  return (
    <div className="theme-clinic">
      <Container className="pb-8 pt-10 lg:pt-14">
        {kicker}
        <h1 className="text-display font-extrabold">{title}</h1>
        <p className="mt-4 max-w-[62ch] text-lg text-midnight/80">{lead}</p>
      </Container>
      <Container className="pb-20">{children}</Container>
    </div>
  );
}
