import { Pizza, ArrowRight, Users } from "@phosphor-icons/react/dist/ssr";
import { PIZZA } from "@/lib/content";
import { Container, Section, Button, Badge } from "@/components/ui";
import { FoodImage } from "@/components/food-image";
import { Reveal } from "@/components/reveal";

export function PizzaFeature() {
  return (
    <Section className="scroll-mt-24">
      <Container>
        <div className="overflow-hidden rounded-[2rem] bg-tomato text-cream shadow-[var(--shadow-lift)]">
          <div className="grid items-stretch gap-0 lg:grid-cols-2">
            {/* Copy */}
            <div className="order-2 p-8 sm:p-10 lg:order-1 lg:p-14">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1.5 text-sm font-bold uppercase tracking-wider ring-1 ring-cream/25">
                  <Pizza weight="fill" className="text-yellow" /> Signature
                </span>
                <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl">
                  Breakfast Pizza
                </h2>
                <p className="mt-4 max-w-md text-lg text-cream/90">
                  {PIZZA.pitch}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Badge className="bg-cream/15 text-cream ring-cream/25">
                    <Users weight="fill" /> {PIZZA.feeds}
                  </Badge>
                  <Badge className="bg-yellow text-ink ring-yellow">
                    {PIZZA.startingPrice}
                  </Badge>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {PIZZA.varieties.slice(0, 6).map((v) => (
                    <li
                      key={v.name}
                      className="rounded-full bg-cream/10 px-3 py-1 text-sm font-medium text-cream ring-1 ring-cream/20"
                    >
                      {v.name}
                    </li>
                  ))}
                  <li className="rounded-full bg-cream/10 px-3 py-1 text-sm font-medium text-cream/70 ring-1 ring-cream/20">
                    + more
                  </li>
                </ul>

                <div className="mt-8">
                  <Button
                    href="/breakfast-pizza"
                    variant="onForest"
                    className="bg-cream text-tomato hover:bg-yellow hover:text-ink"
                  >
                    Explore the pizza <ArrowRight weight="bold" />
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Photo */}
            <div className="order-1 min-h-[280px] lg:order-2 lg:min-h-0">
              <FoodImage
                alt="Top-down view of TEE's half-sheet focaccia Breakfast Pizza loaded with eggs, cheese, peppers and sausage"
                tone="yellow"
                icon={Pizza}
                rounded="rounded-none"
                className="h-full w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
