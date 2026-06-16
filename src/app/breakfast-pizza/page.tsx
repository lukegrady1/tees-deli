import type { Metadata } from "next";
import {
  Pizza,
  Users,
  ForkKnife,
  ArrowRight,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import { PIZZA } from "@/lib/content";
import { BIZ } from "@/lib/business";
import { Container, Section, Button, Badge, Eyebrow } from "@/components/ui";
import { PageHeader } from "@/components/page-header";
import { FoodImage } from "@/components/food-image";
import { QuoteSection } from "@/components/sections/quote-section";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Breakfast Pizza",
  description:
    "TEE's signature Breakfast Pizza — a half-sheet focaccia pizza that feeds 8–12. Varieties from $29.99, House Special $32.99. The office-meeting upgrade. Ready-to-bake or delivered ready-to-serve.",
  alternates: { canonical: "/breakfast-pizza" },
};

export default function BreakfastPizzaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Signature product"
        title="Breakfast Pizza"
        intro={PIZZA.pitch}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Badge className="bg-cream/15 text-cream ring-cream/25">
            <Users weight="fill" /> {PIZZA.feeds}
          </Badge>
          <Badge className="bg-yellow text-ink ring-yellow">
            {PIZZA.startingPrice}
          </Badge>
          <Badge className="bg-cream/15 text-cream ring-cream/25">
            {PIZZA.base}
          </Badge>
        </div>
      </PageHeader>

      {/* Hero image + intro */}
      <Section>
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <FoodImage
                alt="TEE's half-sheet focaccia Breakfast Pizza, loaded with eggs, cheese, peppers, sausage and bacon"
                tone="yellow"
                icon={Pizza}
                priority
                className="aspect-[4/3] w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
            <Reveal delay={0.05}>
              <Eyebrow tone="tomato">Why it works</Eyebrow>
              <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
                The office-meeting upgrade
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                A thick-crust, half-sheet-pan focaccia pizza built for a crowd.
                One pizza feeds 8–12 people — hearty, warm and a welcome change
                from the same old bagels and muffins. Get it{" "}
                <strong className="text-ink">ready-to-bake</strong> or have it{" "}
                <strong className="text-ink">delivered ready-to-serve</strong>.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="#quote" size="lg">
                  Order for your event <ArrowRight weight="bold" />
                </Button>
                <Button href={BIZ.toastUrl} variant="secondary" size="lg">
                  <ForkKnife weight="fill" /> Order online
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Varieties */}
      <Section className="pt-0">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Pick your pizza</Eyebrow>
            <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
              {PIZZA.varieties.length} varieties
            </h2>
            <p className="mt-3 text-muted">
              Known prices are shown; everything else is priced on call — no
              surprises.
            </p>
          </Reveal>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PIZZA.varieties.map((v) => {
              const onCall = v.price.toLowerCase().includes("call");
              return (
                <StaggerItem key={v.name}>
                  <div className="flex h-full flex-col rounded-3xl bg-card p-6 ring-1 ring-line shadow-[var(--shadow-card)]">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold">
                        {v.name}
                      </h3>
                      <Pizza
                        weight="duotone"
                        size={24}
                        className="shrink-0 text-tomato"
                      />
                    </div>
                    <p className="mt-1.5 flex-1 text-sm text-muted">{v.desc}</p>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span
                        className={
                          onCall
                            ? "text-sm font-semibold text-muted"
                            : "font-display text-xl font-extrabold text-tomato"
                        }
                      >
                        {v.price}
                      </span>
                      {"note" in v && v.note && (
                        <span className="text-sm font-medium text-muted">
                          · {v.note}
                        </span>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </Section>

      {/* Marketed-for use cases */}
      <Section className="pt-0">
        <Container>
          <div className="rounded-[2rem] bg-forest p-8 text-cream sm:p-12">
            <Reveal>
              <Eyebrow tone="cream">Not just for the office</Eyebrow>
              <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
                Great for just about anything
              </h2>
            </Reveal>
            <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PIZZA.marketedFor.map((m) => (
                <StaggerItem key={m}>
                  <div className="flex items-center gap-3 rounded-2xl bg-forest-deep/50 p-4 ring-1 ring-cream/10">
                    <CheckCircle
                      weight="fill"
                      size={22}
                      className="shrink-0 text-yellow"
                    />
                    <span className="font-medium">{m}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>

      <QuoteSection />
    </>
  );
}
