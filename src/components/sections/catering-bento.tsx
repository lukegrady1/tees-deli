import {
  Briefcase,
  Trophy,
  Pizza,
  Hamburger,
  GraduationCap,
  Heart,
  ArrowUpRight,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { USE_CASE_TILES } from "@/lib/content";
import type { FoodTone } from "@/components/food-image";
import { Container, Section, Eyebrow, Badge } from "@/components/ui";
import { FoodImage } from "@/components/food-image";
import { BentoTile } from "@/components/bento-tile";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";

const META: Record<string, { icon: Icon; tone: FoodTone }> = {
  corporate: { icon: Briefcase, tone: "forest" },
  "boxed-lunches": { icon: Trophy, tone: "green" },
  "breakfast-pizza": { icon: Pizza, tone: "yellow" },
  bbq: { icon: Hamburger, tone: "warm" },
  celebrations: { icon: GraduationCap, tone: "tomato" },
  bereavement: { icon: Heart, tone: "deli" },
};

export function CateringBento() {
  return (
    <Section id="catering-uses" className="scroll-mt-24">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <Eyebrow>What we cater</Eyebrow>
            <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
              From Monday stand-ups to game-day spreads
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-sm text-muted">
              One kitchen, every occasion. Tap a category to see how we&apos;d
              feed your crowd.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[214px] lg:grid-cols-6">
          {USE_CASE_TILES.map((tile) => {
            const meta = META[tile.slug];
            const Icon = meta.icon;
            return (
              <StaggerItem
                key={tile.slug}
                className={`${tile.span} min-h-[210px] lg:min-h-0`}
              >
                <BentoTile href={tile.href} className="h-full">
                  <FoodImage
                    alt={`${tile.title} catering from TEE's Deli`}
                    tone={meta.tone}
                    icon={Icon}
                    iconLayout="corner"
                    rounded="rounded-3xl"
                    className="h-full w-full"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  >
                    {/* readability scrim + content */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/5" />
                    <div className="absolute inset-0 flex flex-col justify-end p-5">
                      {tile.featured && (
                        <Badge className="mb-2 self-start bg-yellow text-ink ring-yellow">
                          <Pizza weight="fill" /> Signature
                        </Badge>
                      )}
                      <h3 className="font-display text-xl font-bold text-cream sm:text-2xl">
                        {tile.title}
                      </h3>
                      <p className="mt-1 max-w-sm text-sm text-cream/80">
                        {tile.blurb}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-yellow opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        See details <ArrowUpRight weight="bold" />
                      </span>
                    </div>
                  </FoodImage>
                </BentoTile>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
