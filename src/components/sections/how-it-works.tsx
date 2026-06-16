import { PhoneCall, NotePencil, Truck } from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { CATERING_STEPS } from "@/lib/content";
import { Container, Section, Eyebrow } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";

const ICONS: Icon[] = [PhoneCall, NotePencil, Truck];

export function HowItWorks() {
  return (
    <Section>
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>How catering works</Eyebrow>
          <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
            Three steps, zero stress
          </h2>
          <p className="mt-3 text-muted">
            First time ordering for the office? We make it easy.
          </p>
        </Reveal>

        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {CATERING_STEPS.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <StaggerItem key={step.n}>
                <div className="relative h-full rounded-3xl bg-card p-7 ring-1 ring-line shadow-[var(--shadow-card)]">
                  <span
                    aria-hidden
                    className="absolute right-6 top-5 font-display text-5xl font-extrabold text-line"
                  >
                    {step.n}
                  </span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-cream">
                    <Icon weight="duotone" size={28} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-muted leading-relaxed">{step.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
