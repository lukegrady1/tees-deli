import Link from "next/link";
import {
  Phone,
  EnvelopeSimple,
  MapPin,
  ForkKnife,
  FacebookLogo,
  Clock,
} from "@phosphor-icons/react/dist/ssr";
import { BIZ, HOURS } from "@/lib/business";
import { Container } from "@/components/ui";
import { Logo } from "@/components/site-header";

const NAV = [
  { label: "Catering", href: "/catering" },
  { label: "Menu", href: "/menu" },
  { label: "Breakfast Pizza", href: "/breakfast-pizza" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="mt-8 bg-forest text-cream">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand + pitch */}
          <div className="md:col-span-5">
            <Logo onForest />
            <p className="mt-4 max-w-sm text-cream/75 leading-relaxed">
              Full-service catering and a fresh deli in West Boylston, MA —
              feeding offices, college teams and families across the Greater
              Worcester area.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BIZ.toastUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-cream px-4 font-semibold text-forest transition-colors hover:bg-yellow"
              >
                <ForkKnife weight="fill" /> Order on Toast
              </a>
              <a
                href={BIZ.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 font-semibold text-cream ring-1 ring-cream/30 transition-colors hover:bg-cream/10"
              >
                <FacebookLogo weight="fill" /> Facebook
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav className="md:col-span-3" aria-label="Footer">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-cream/60">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 font-medium text-cream/85 transition-colors hover:text-yellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit / contact */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-cream/60">
              Visit & contact
            </h2>
            <ul className="mt-4 space-y-3.5 text-cream/85">
              <li>
                <a
                  href={BIZ.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-yellow"
                >
                  <MapPin weight="fill" className="mt-0.5 shrink-0 text-yellow" />
                  <span>{BIZ.address.full}</span>
                </a>
              </li>
              <li>
                <a
                  href={BIZ.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-yellow"
                >
                  <Phone weight="fill" className="shrink-0 text-yellow" />
                  {BIZ.phone}
                </a>
              </li>
              <li>
                <a
                  href={BIZ.emailHref}
                  className="flex items-center gap-3 break-all transition-colors hover:text-yellow"
                >
                  <EnvelopeSimple weight="fill" className="shrink-0 text-yellow" />
                  {BIZ.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock weight="fill" className="mt-0.5 shrink-0 text-yellow" />
                <span>
                  {HOURS.walkIn.label}: {HOURS.walkIn.summary}
                  <br />
                  <span className="text-cream/65">
                    Catering {HOURS.catering.summary.toLowerCase()}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/15 pt-6 text-sm text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BIZ.name}. All rights reserved.
          </p>
          <p>{BIZ.movedNote}</p>
        </div>
      </Container>
    </footer>
  );
}
