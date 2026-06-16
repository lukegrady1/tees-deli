import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";

/**
 * Compact forest header band for inner pages. One <h1> per page lives here.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-forest text-cream">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green/40 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-tomato/25 blur-3xl"
      />
      <Container className="relative pb-14 pt-28 sm:pb-16 sm:pt-32">
        <Reveal>
          <Eyebrow tone="cream">{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display [font-size:var(--text-h1)] [line-height:var(--text-h1--line-height)] [letter-spacing:var(--text-h1--letter-spacing)] font-extrabold">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-lg text-cream/85">{intro}</p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
