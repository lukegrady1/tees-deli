import { ForkKnife, ArrowRight, Confetti } from "@phosphor-icons/react/dist/ssr";
import { BIZ } from "@/lib/business";
import { Container, Button } from "@/components/ui";
import { FoodImage } from "@/components/food-image";
import { HoursChip } from "@/components/hours-chip";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100dvh] flex-col justify-end overflow-hidden">
      {/* Full-bleed catering photo (designed placeholder until a real photo is dropped in) */}
      <FoodImage
        alt="A full spread of TEE's catering — sandwiches, salads and breakfast pizza laid out for an office event"
        tone="warm"
        icon={ForkKnife}
        priority
        rounded="rounded-none"
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full"
      />
      {/* Legibility wash — keeps white text well above AA on the photo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/95 via-forest/70 to-forest-deep/40"
      />

      <Container className="pb-28 pt-28 sm:pb-24 lg:pb-32">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1.5 text-sm font-semibold text-cream ring-1 ring-cream/25 backdrop-blur">
              <Confetti weight="fill" className="text-yellow" />
              Catering across {BIZ.serviceArea.split(" / ")[0]}
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 font-display text-cream [font-size:var(--text-display)] [line-height:var(--text-display--line-height)] [letter-spacing:var(--text-display--letter-spacing)]">
              Catering that
              <br />
              makes you{" "}
              <span className="relative whitespace-nowrap text-yellow">
                look good
                <svg
                  aria-hidden
                  viewBox="0 0 300 14"
                  className="absolute -bottom-2 left-0 w-full text-tomato"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9 C 80 2, 220 2, 298 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-lg text-cream/85 sm:text-xl">
              Fresh breakfasts and lunches for offices, college teams and
              parties — built to your headcount, delivered on time, set up and
              ready to serve.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/contact" size="lg" className="w-full sm:w-auto">
                Get a Catering Quote
                <ArrowRight weight="bold" />
              </Button>
              <Button
                href={BIZ.toastUrl}
                variant="onForest"
                size="lg"
                className="w-full sm:w-auto"
              >
                <ForkKnife weight="fill" />
                Order Online
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8">
              <HoursChip />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
