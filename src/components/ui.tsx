import Link from "next/link";
import type { ComponentProps, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ Container */

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------- Section */

export function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      {children}
    </section>
  );
}

/* ---------------------------------------------------------------------- Eyebrow */

export function Eyebrow({
  children,
  className,
  tone = "forest",
}: {
  children: ReactNode;
  className?: string;
  tone?: "forest" | "tomato" | "cream";
}) {
  const tones = {
    forest: "text-green",
    tomato: "text-tomato",
    cream: "text-yellow",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]",
        tones[tone],
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-current opacity-60" />
      {children}
    </span>
  );
}

/* ----------------------------------------------------------------------- Button */

type Variant = "primary" | "secondary" | "ghost" | "onForest";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold tracking-tight " +
  "transition-[transform,background-color,color,box-shadow] duration-150 ease-out " +
  "active:scale-[0.97] focus-visible:outline-offset-4 select-none";

const sizes: Record<Size, string> = {
  // min-h keeps tap targets >= 44px
  md: "min-h-[44px] px-5 py-2.5 text-[0.95rem]",
  lg: "min-h-[52px] px-7 py-3 text-base sm:text-lg",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-tomato text-cream shadow-[0_8px_24px_-8px_rgba(230,58,46,0.6)] hover:bg-tomato-deep hover:-translate-y-0.5",
  secondary:
    "bg-card text-ink ring-1 ring-line hover:ring-forest hover:-translate-y-0.5 shadow-sm",
  ghost: "text-ink hover:bg-ink/5",
  onForest:
    "bg-cream text-forest hover:bg-yellow hover:text-ink hover:-translate-y-0.5 shadow-sm",
};

type ButtonOwn = { variant?: Variant; size?: Size; className?: string };

// Polymorphic-ish: render as Next <Link> when `href` is internal, <a> for
// external, or <button> otherwise.
export function Button({
  variant = "primary",
  size = "lg",
  className,
  href,
  external,
  children,
  ...rest
}: ButtonOwn & {
  href?: string;
  external?: boolean;
  children: ReactNode;
} & Partial<ComponentProps<"button">> &
  Partial<ComponentProps<"a">>) {
  const classes = cn(base, sizes[size], variants[variant], className);

  if (href && (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:"))) {
    return (
      <a
        href={href}
        className={classes}
        {...(external || href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...(rest as ComponentProps<"a">)}
      >
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes} {...(rest as object)}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...(rest as ComponentProps<"button">)}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------------- Card */

export function Card({
  as: Tag = "div",
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
} & Record<string, unknown>) {
  return (
    <Tag
      className={cn(
        "rounded-3xl bg-card ring-1 ring-line shadow-[var(--shadow-card)]",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------------ Badge */

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-yellow/15 px-3 py-1 text-sm font-semibold text-ink ring-1 ring-yellow/40",
        className,
      )}
    >
      {children}
    </span>
  );
}
