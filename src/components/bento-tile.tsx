"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const MotionLink = motion.create(Link);

/**
 * Whole-card tappable tile with a snappy spring lift on hover/tap.
 * Reduced-motion users get a plain link with no transform animation.
 */
export function BentoTile({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const classes = cn(
    "group relative block overflow-hidden rounded-3xl shadow-[var(--shadow-card)] focus-visible:outline-offset-4",
    className,
  );

  if (reduce) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <MotionLink
      href={href}
      className={classes}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 400, damping: 26 }}
    >
      {children}
    </MotionLink>
  );
}
