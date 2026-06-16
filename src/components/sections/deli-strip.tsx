import { ForkKnife, ArrowRight, Hamburger } from "@phosphor-icons/react/dist/ssr";
import { DELI_HIGHLIGHTS } from "@/lib/content";
import { BIZ } from "@/lib/business";
import { Container, Section, Eyebrow, Button } from "@/components/ui";
import { FoodImage } from "@/components/food-image";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";

export function DeliStrip() {
  return (
    <Section className="scroll-mt-24">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-xl">
            <Eyebrow tone="tomato">Walk in & order</Eyebrow>
            <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
              Not catering today? The deli&apos;s got you.
            </h2>
            <p className="mt-3 text-muted">
              Made-to-order breakfast & lunch — order ahead on Toast or swing by
              the counter.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="flex flex-wrap gap-3">
              <Button href={BIZ.toastUrl} size="md">
                <ForkKnife weight="fill" /> Order on Toast
              </Button>
              <Button href="/menu" variant="secondary" size="md">
                Full menu <ArrowRight weight="bold" />
              </Button>
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-10 grid gap-5 sm:grid-cols-3">
          {DELI_HIGHLIGHTS.map((item) => (
            <StaggerItem key={item.name}>
              <article className="group h-full overflow-hidden rounded-3xl bg-card ring-1 ring-line shadow-[var(--shadow-card)]">
                <FoodImage
                  alt={`${item.name} from TEE's Deli`}
                  tone="deli"
                  icon={Hamburger}
                  rounded="rounded-none"
                  className="aspect-[4/3] w-full"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold">{item.name}</h3>
                  <p className="mt-1 text-sm text-muted">{item.desc}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
