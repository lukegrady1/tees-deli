import {
  MapPin,
  Clock,
  Phone,
  NavigationArrow,
  Info,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { BIZ, HOURS } from "@/lib/business";
import { Container, Section, Eyebrow, Button } from "@/components/ui";
import { Reveal } from "@/components/reveal";

const HOUR_ROWS: { icon: Icon; data: (typeof HOURS)[keyof typeof HOURS] }[] = [
  { icon: Clock, data: HOURS.walkIn },
  { icon: Clock, data: HOURS.catering },
  { icon: Phone, data: HOURS.consults },
];

export function HoursLocation() {
  return (
    <Section id="visit" className="scroll-mt-24">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Hours & location</Eyebrow>
          <h2 className="mt-3 [font-size:var(--text-h2)] [line-height:var(--text-h2--line-height)] [letter-spacing:var(--text-h2--letter-spacing)] font-bold">
            Find us in West Boylston
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Hours + address */}
          <Reveal className="flex flex-col gap-5">
            {/* Moved notice */}
            <div className="flex items-start gap-3 rounded-2xl bg-yellow/15 p-4 ring-1 ring-yellow/40">
              <Info weight="fill" className="mt-0.5 shrink-0 text-yellow" />
              <p className="text-sm font-medium text-ink">{BIZ.movedNote}</p>
            </div>

            <ul className="divide-y divide-line rounded-3xl bg-card p-2 ring-1 ring-line shadow-[var(--shadow-card)]">
              {HOUR_ROWS.map(({ icon: Icon, data }) => (
                <li key={data.label} className="flex gap-4 p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest/8 text-forest">
                    <Icon weight="duotone" size={22} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="font-display font-bold">{data.label}</h3>
                      <span className="font-semibold text-tomato">
                        {data.summary}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{data.note}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="rounded-3xl bg-forest p-6 text-cream">
              <div className="flex items-start gap-3">
                <MapPin weight="fill" className="mt-1 shrink-0 text-yellow" />
                <div>
                  <p className="font-display text-lg font-bold">
                    {BIZ.address.street}
                  </p>
                  <p className="text-cream/80">
                    {BIZ.address.city}, {BIZ.address.state} {BIZ.address.zip}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  href={BIZ.mapUrl}
                  variant="onForest"
                  size="md"
                >
                  <NavigationArrow weight="fill" /> Get directions
                </Button>
                <a
                  href={BIZ.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 font-semibold text-cream ring-1 ring-cream/30 transition-colors hover:bg-cream/10"
                >
                  <Phone weight="fill" /> {BIZ.phone}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.05}>
            <div className="h-full min-h-[360px] overflow-hidden rounded-3xl ring-1 ring-line shadow-[var(--shadow-card)]">
              <iframe
                title={`Map to ${BIZ.name} in West Boylston, MA`}
                src={BIZ.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                style={{ minHeight: 360 }}
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
