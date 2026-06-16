"use client";

import { useEffect, useState } from "react";
import { Clock } from "@phosphor-icons/react";
import { WALK_IN_WINDOW } from "@/lib/business";
import { cn } from "@/lib/cn";

/**
 * Live "open now"-style chip for the walk-in storefront. Computed from the
 * visitor's clock at mount (no hardcoded date). Catering is bookable far
 * outside these hours, so the copy always points to "call anytime".
 */
export function HoursChip({ className }: { className?: string }) {
  const [state, setState] = useState<{ open: boolean; label: string } | null>(
    null,
  );

  useEffect(() => {
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    const open = h >= WALK_IN_WINDOW.openHour && h < WALK_IN_WINDOW.closeHour;
    // Intentional on-mount client read: the chip reflects the visitor's local
    // clock and must run after hydration to avoid a server/client mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({
      open,
      label: open
        ? "Open now · walk-in till ~2pm"
        : "Walk-in opens ~6:30am · catering 24/7",
    });
  }, []);

  // Render nothing until mounted to avoid hydration mismatch on the clock.
  if (!state) {
    return (
      <span
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-full bg-card/80 px-4 text-sm font-semibold text-muted ring-1 ring-line",
          className,
        )}
      >
        <Clock weight="fill" className="text-green" />
        Hours
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-full bg-card/90 px-4 text-sm font-semibold ring-1 ring-line backdrop-blur",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-2 w-2 rounded-full",
          state.open ? "bg-green animate-pulse" : "bg-yellow",
        )}
      />
      <span className="text-ink">{state.label}</span>
    </span>
  );
}
