import { Phone, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { BIZ } from "@/lib/business";
import { Container, Section, Eyebrow } from "@/components/ui";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";

const ASSURANCES = [
  "Custom menus to your budget & headcount",
  "Delivery, setup & on-time service",
  "Dietary needs handled — just ask",
];

export function QuoteSection({ id = "quote" }: { id?: string }) {
  return (
    <Section id={id} className="scroll-mt-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Form first on mobile — the lead is the goal */}
          <Reveal className="order-1 lg:order-2">
            <QuoteForm />
          </Reveal>

          <Reveal delay={0.05} className="order-2 lg:order-1 lg:self-center">
            <Eyebrow>Get a catering quote</Eyebrow>
            <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
              Tell us about your event
            </h2>
            <p className="mt-4 max-w-md text-lg text-muted">
              A few quick details and we&apos;ll build a menu that fits. No
              obligation — just a fast, friendly quote.
            </p>
            <ul className="mt-6 space-y-3">
              {ASSURANCES.map((a) => (
                <li key={a} className="flex items-start gap-3">
                  <CheckCircle
                    weight="fill"
                    size={22}
                    className="mt-0.5 shrink-0 text-green"
                  />
                  <span className="font-medium text-ink">{a}</span>
                </li>
              ))}
            </ul>
            <a
              href={BIZ.phoneHref}
              className="mt-8 inline-flex items-center gap-2 font-display text-2xl font-bold text-forest transition-colors hover:text-tomato"
            >
              <Phone weight="fill" className="text-tomato" /> {BIZ.phone}
            </a>
            <p className="mt-1 text-sm text-muted">
              Real person, 6am–10pm, any day.
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
