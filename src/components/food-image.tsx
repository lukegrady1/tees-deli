import Image from "next/image";
import type { Icon } from "@phosphor-icons/react";
import { ForkKnife } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

/**
 * Food imagery slot.
 *
 * - When a real photo exists, pass `src` (a file under /public) and it renders
 *   an optimized, lazy-loaded next/image with required alt text.
 * - With no `src`, it renders an art-directed, on-brand gradient placeholder so
 *   the layout reads as intentional (never a broken <img>). Drop real photos in
 *   later and the structure stays identical.
 *
 * NOTE: real appetizing photography is the single asset this scaffold can't
 * invent — see README "Adding real photos".
 */

export type FoodTone =
  | "tomato"
  | "forest"
  | "green"
  | "yellow"
  | "warm"
  | "deli";

const toneGradients: Record<FoodTone, string> = {
  tomato: "from-tomato/90 via-tomato to-tomato-deep",
  forest: "from-forest via-forest to-forest-deep",
  green: "from-green via-green to-forest",
  yellow: "from-yellow via-[#f0a000] to-tomato",
  warm: "from-[#f5b34a] via-tomato to-tomato-deep",
  deli: "from-[#e8b04a] via-green to-forest",
};

export function FoodImage({
  src,
  alt,
  tone = "warm",
  icon: IconCmp = ForkKnife,
  iconLayout = "center",
  className,
  imgClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  rounded = "rounded-3xl",
  children,
}: {
  src?: string;
  alt: string;
  tone?: FoodTone;
  icon?: Icon;
  /** "center" = big centered glyph; "corner" = faint watermark for tiles with overlaid text. */
  iconLayout?: "center" | "corner";
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  rounded?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-forest",
        rounded,
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={sizes}
          className={cn("object-cover", imgClassName)}
        />
      ) : (
        // Designed placeholder. role=img + aria-label carries the alt text.
        <div
          role="img"
          aria-label={alt}
          className={cn(
            "absolute inset-0 bg-gradient-to-br",
            toneGradients[tone],
          )}
        >
          <div className="absolute inset-0 bg-grain opacity-60 mix-blend-overlay" />
          {/* soft light bloom */}
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
          {iconLayout === "center" ? (
            <div className="absolute inset-0 grid place-items-center">
              <IconCmp
                weight="duotone"
                className="h-1/3 max-h-24 w-1/3 max-w-24 text-white/85 drop-shadow"
              />
            </div>
          ) : (
            // Faint watermark, anchored top — leaves the bottom clear for text.
            <IconCmp
              weight="duotone"
              className="absolute right-4 top-4 h-20 w-20 text-white/35"
            />
          )}
        </div>
      )}
      {children}
    </div>
  );
}
