import type { Metadata } from "next";
import {
  Briefcase,
  Trophy,
  Hamburger,
  GraduationCap,
  Heart,
  ForkKnife,
  ArrowRight,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { CATERING_OFFERINGS } from "@/lib/content";
import { BIZ } from "@/lib/business";
import { Container, Section, Button, Eyebrow } from "@/components/ui";
import { PageHeader } from "@/components/page-header";
import { FoodImage, type FoodTone } from "@/components/food-image";
import { HowItWorks } from "@/components/sections/how-it-works";
import { QuoteSection } from "@/components/sections/quote-section";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "Full-service catering in West Boylston, MA — corporate breakfasts & lunches, college team boxed lunches, BBQs, graduations, bereavement meals and more across Greater Worcester. Get a fast quote.",
  alternates: { canonical: "/catering" },
};

type Feature = {
  id: string;
  icon: Icon;
  tone: FoodTone;
  title: string;
  body: string;
  points: string[];
};

const FEATURES: Feature[] = [
  {
    id: "corporate",
    icon: Briefcase,
    tone: "forest",
    title: "Corporate Breakfast & Lunch",
    body: "Our specialty. Hot or cold spreads for meetings, all-hands and office mornings — delivered, set up and ready before your team walks in.",
    points: [
      "Continental or full hot breakfasts",
      "Hot or cold corporate luncheons",
      "Delivery, setup & on-time service",
    ],
  },
  {
    id: "boxed-lunches",
    icon: Trophy,
    tone: "green",
    title: "College Team Boxed Lunches",
    body: "The top choice for home and visiting sports teams — including squads at Holy Cross and WPI — on quality, price and prompt service. Order from the menu or build a custom box.",
    points: [
      "Individually boxed & labeled",
      "Bulk orders for whole rosters",
      "Build-your-own boxes for a quote",
    ],
  },
  {
    id: "bbq",
    icon: Hamburger,
    tone: "warm",
    title: "Company & Family Barbecues",
    body: "Staff appreciation days, family events, tailgates and concessions — we bring the cookout to you.",
    points: [
      "Company & family barbecues",
      "Tailgates & game-day spreads",
      "Concession service for events",
    ],
  },
  {
    id: "celebrations",
    icon: GraduationCap,
    tone: "tomato",
    title: "Graduations & Reunions",
    body: "Celebrate the moment instead of working the kitchen. We handle grad parties and class reunions end to end.",
    points: [
      "Graduation parties",
      "Class reunions",
      "Menus scaled to your headcount",
    ],
  },
  {
    id: "bereavement",
    icon: Heart,
    tone: "deli",
    title: "Bereavement Meals",
    body: "Thoughtful, comforting meals delivered on time, so families can focus on what matters during hard days.",
    points: [
      "Delivered with care",
      "Comforting, familiar food",
      "On-time, every time",
    ],
  },
];

export default function CateringPage() {
  return (
    <>
      <PageHeader
        eyebrow="Full-service catering"
        title="Catering that makes you look good."
        intro="From corporate breakfasts to college team lunches, BBQs and celebrations — built to your budget and headcount, delivered fresh and set up across the Greater Worcester area."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#quote" size="lg">
            Get a quote <ArrowRight weight="bold" />
          </Button>
          <Button href={BIZ.toastUrl} variant="onForest" size="lg">
            <ForkKnife weight="fill" /> Order online
          </Button>
        </div>
      </PageHeader>

      {/* Offerings grid */}
      <Section>
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Everything we cater</Eyebrow>
            <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
              One kitchen for every occasion
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATERING_OFFERINGS.map((o) => (
              <StaggerItem key={o.title}>
                <div className="h-full rounded-3xl bg-card p-6 ring-1 ring-line shadow-[var(--shadow-card)]">
                  <CheckCircle weight="fill" size={26} className="text-green" />
                  <h3 className="mt-3 font-display text-lg font-bold">
                    {o.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">
                    {o.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Anchored use-case detail rows */}
      <Section className="pt-0">
        <Container>
          <div className="flex flex-col gap-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              const reverse = i % 2 === 1;
              return (
                <Reveal
                  key={f.id}
                  as="article"
                  className="scroll-mt-24"
                >
                  <div
                    id={f.id}
                    className="grid items-center gap-6 overflow-hidden rounded-[1.75rem] bg-card p-4 ring-1 ring-line shadow-[var(--shadow-card)] lg:grid-cols-2 lg:gap-10 lg:p-5"
                  >
                    <FoodImage
                      alt={`${f.title} catering from TEE's Deli`}
                      tone={f.tone}
                      icon={Icon}
                      className={`aspect-[16/10] w-full lg:aspect-[4/3] ${
                        reverse ? "lg:order-2" : ""
                      }`}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className={`px-3 pb-4 lg:px-6 ${reverse ? "lg:order-1" : ""}`}>
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest/8 text-forest">
                        <Icon weight="duotone" size={26} />
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold">
                        {f.title}
                      </h3>
                      <p className="mt-3 text-muted leading-relaxed">{f.body}</p>
                      <ul className="mt-5 space-y-2.5">
                        {f.points.map((p) => (
                          <li key={p} className="flex items-start gap-2.5">
                            <CheckCircle
                              weight="fill"
                              size={20}
                              className="mt-0.5 shrink-0 text-green"
                            />
                            <span className="text-sm font-medium text-ink">
                              {p}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <HowItWorks />
      <QuoteSection />
    </>
  );
}
