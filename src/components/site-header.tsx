"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, List, X } from "@phosphor-icons/react";
import { BIZ } from "@/lib/business";
import { Container, Button } from "@/components/ui";
import { cn } from "@/lib/cn";

const NAV = [
  { label: "Catering", href: "/catering" },
  { label: "Menu", href: "/menu" },
  { label: "Breakfast Pizza", href: "/breakfast-pizza" },
  { label: "Contact", href: "/contact" },
];

export function Logo({ onForest = false }: { onForest?: boolean }) {
  return (
    <span className="font-display text-xl font-extrabold tracking-tight leading-none">
      <span className={onForest ? "text-cream" : "text-ink"}>TEE&apos;s</span>
      <span className="text-tomato">.</span>{" "}
      <span className="text-green">Deli</span>
      <span className={cn("font-semibold", onForest ? "text-cream/70" : "text-muted")}>
        {" "}
        &amp; Catering
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu on route change — adjust state during render
  // (React's recommended alternative to an effect for derived resets).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-cream/90 backdrop-blur-md ring-1 ring-line/80"
          : "bg-cream/0",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link href="/" aria-label="TEE's Deli & Catering — home" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm font-semibold transition-colors",
                  active ? "text-tomato" : "text-ink/80 hover:text-ink hover:bg-ink/5",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={BIZ.toastUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl px-3 py-2 text-sm font-semibold text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            Order
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={BIZ.phoneHref}
            className="hidden h-11 items-center gap-2 rounded-2xl px-3 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-forest sm:inline-flex"
            aria-label={`Call ${BIZ.name} at ${BIZ.phone}`}
          >
            <Phone weight="fill" className="text-tomato" />
            <span className="hidden md:inline">{BIZ.phone}</span>
          </a>
          <Button href="/contact" size="md" className="hidden sm:inline-flex">
            Get a Quote
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-2xl text-ink ring-1 ring-line lg:hidden"
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </Container>

      {/* Mobile dropdown panel */}
      {open && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-cream/98 backdrop-blur-md border-t border-line"
        >
          <Container className="flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-base font-semibold text-ink hover:bg-ink/5"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={BIZ.toastUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl px-3 py-3 text-base font-semibold text-ink hover:bg-ink/5"
            >
              Order on Toast ↗
            </a>
            <a
              href={BIZ.phoneHref}
              className="mt-2 inline-flex items-center gap-2 rounded-xl px-3 py-3 text-base font-semibold text-tomato"
            >
              <Phone weight="fill" /> {BIZ.phone}
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
