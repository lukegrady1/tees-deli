"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Phone, ForkKnife } from "@phosphor-icons/react";
import { BIZ } from "@/lib/business";

/**
 * Persistent mobile action bar (phones only). Slides in after the hero scrolls
 * out of view and retracts near the footer so it never overlaps footer CTAs.
 * Reduced-motion users get an instant show/hide with no transform animation.
 */
export function MobileActionBar() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearBottom =
        window.innerHeight + y >= document.body.offsetHeight - 140;
      // Show after the hero (~70vh) is scrolled past, hide right at the footer.
      setVisible(y > window.innerHeight * 0.7 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduce ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: 80, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 lg:hidden"
          style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-3 mb-2 flex items-center gap-2 rounded-2xl bg-forest p-2 shadow-[var(--shadow-lift)] ring-1 ring-forest-deep">
            <a
              href={BIZ.phoneHref}
              aria-label={`Call ${BIZ.phone}`}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest-deep text-cream"
            >
              <Phone weight="fill" size={20} />
            </a>
            <Link
              href="/contact"
              className="flex h-12 flex-1 items-center justify-center rounded-xl bg-tomato px-3 text-[0.95rem] font-bold text-cream active:scale-[0.98]"
            >
              Get a Quote
            </Link>
            <a
              href={BIZ.toastUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-xl bg-cream px-3 text-[0.95rem] font-bold text-forest active:scale-[0.98]"
            >
              <ForkKnife weight="fill" size={18} /> Order
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
