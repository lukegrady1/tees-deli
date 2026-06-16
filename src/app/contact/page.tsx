import type { Metadata } from "next";
import {
  Phone,
  EnvelopeSimple,
  ForkKnife,
  FacebookLogo,
} from "@phosphor-icons/react/dist/ssr";
import { BIZ } from "@/lib/business";
import { Container, Section } from "@/components/ui";
import { PageHeader } from "@/components/page-header";
import { QuoteSection } from "@/components/sections/quote-section";
import { HoursLocation } from "@/components/sections/hours-location";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact & Quote",
  description:
    "Get a catering quote or reach TEE's Deli & Catering in West Boylston, MA. Call (978) 729-2337 (6am–10pm daily), email, or order online on Toast.",
  alternates: { canonical: "/contact" },
};

const METHODS = [
  {
    label: "Call us",
    value: BIZ.phone,
    sub: "6am–10pm, any day",
    href: BIZ.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    label: "Email",
    value: BIZ.email,
    sub: "We'll reply as soon as we can",
    href: BIZ.emailHref,
    icon: EnvelopeSimple,
    external: false,
  },
  {
    label: "Order online",
    value: "Toast ordering",
    sub: "Breakfast & lunch, ready when you are",
    href: BIZ.toastUrl,
    icon: ForkKnife,
    external: true,
  },
  {
    label: "Facebook",
    value: "@teesdeli",
    sub: "96% of reviewers recommend us",
    href: BIZ.facebookUrl,
    icon: FacebookLogo,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact & quote"
        title="Let's feed your crowd"
        intro="Tell us about your event and we'll build a menu to fit. The fastest answer is always a phone call — we pick up 6am–10pm, any day."
      />

      {/* Quick contact methods */}
      <Section className="pb-0">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METHODS.map((m) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.label}>
                  <a
                    href={m.href}
                    {...(m.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex h-full flex-col rounded-3xl bg-card p-6 ring-1 ring-line shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-cream transition-colors group-hover:bg-tomato">
                      <Icon weight="fill" size={24} />
                    </span>
                    <span className="mt-4 text-sm font-semibold uppercase tracking-wide text-muted">
                      {m.label}
                    </span>
                    <span className="mt-1 font-display text-lg font-bold text-ink break-words">
                      {m.value}
                    </span>
                    <span className="mt-1 text-sm text-muted">{m.sub}</span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <QuoteSection />
      <HoursLocation />
    </>
  );
}
