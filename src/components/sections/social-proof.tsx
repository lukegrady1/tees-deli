import { Star, Quotes } from "@phosphor-icons/react/dist/ssr";
import { STATS, REVIEW_SENTIMENTS } from "@/lib/business";
import { Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function SocialProof() {
  const review = REVIEW_SENTIMENTS[0];
  return (
    <section className="bg-forest text-cream">
      <Container className="py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <Eyebrow tone="cream">Trusted around Worcester</Eyebrow>
            <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
              Feeding teams at{" "}
              <span className="text-yellow">Holy Cross</span> &{" "}
              <span className="text-yellow">WPI</span>
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-extrabold text-yellow">
                    {STATS.recommend}
                  </span>
                  <div
                    className="flex gap-0.5 text-yellow"
                    aria-hidden
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} weight="fill" size={18} />
                    ))}
                  </div>
                </div>
                <p className="mt-1 max-w-[18ch] text-sm text-cream/75">
                  {STATS.recommendLabel}
                </p>
              </div>
              <div className="h-12 w-px bg-cream/20" aria-hidden />
              <p className="max-w-[22ch] text-sm text-cream/75">
                Listed on Facebook, Yelp, Toast & MenuPix — and proud of it.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="rounded-3xl bg-forest-deep/60 p-7 ring-1 ring-cream/10 sm:p-9">
              <Quotes weight="fill" size={36} className="text-tomato" />
              <blockquote className="mt-4 font-display text-xl font-semibold leading-snug text-cream sm:text-2xl">
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm font-medium text-cream/60">
                — {review.attribution}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
