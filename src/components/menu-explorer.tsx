"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { MENU } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Real-text, searchable menu (replaces the old image-only menus).
 * Filtering is client-side over the static MENU data.
 */
export function MenuExplorer() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("all");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU.map((group) => {
      if (active !== "all" && group.id !== active) return null;
      const items = q
        ? group.items.filter(
            (it) =>
              it.name.toLowerCase().includes(q) ||
              it.desc?.toLowerCase().includes(q),
          )
        : group.items;
      if (items.length === 0) return null;
      return { ...group, items };
    }).filter(Boolean) as typeof MENU;
  }, [query, active]);

  const hasResults = groups.length > 0;

  return (
    <div>
      {/* Controls */}
      <div className="sticky top-16 z-20 -mx-5 mb-8 bg-cream/90 px-5 py-4 backdrop-blur sm:top-20 sm:mx-0 sm:rounded-3xl sm:px-5">
        <div className="relative">
          <MagnifyingGlass
            weight="bold"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            size={20}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the menu — try “turkey”, “boxed”, “egg”…"
            aria-label="Search the menu"
            className="h-12 w-full rounded-2xl border border-line bg-card pl-11 pr-11 text-base text-ink shadow-sm placeholder:text-muted/60 focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-xl text-muted hover:bg-ink/5"
            >
              <X size={18} weight="bold" />
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Chip active={active === "all"} onClick={() => setActive("all")}>
            All
          </Chip>
          {MENU.map((g) => (
            <Chip
              key={g.id}
              active={active === g.id}
              onClick={() => setActive(g.id)}
            >
              {g.title}
            </Chip>
          ))}
        </div>
      </div>

      {/* Results */}
      {hasResults ? (
        <div className="flex flex-col gap-10">
          {groups.map((group) => (
            <section key={group.id} id={group.id} className="scroll-mt-44">
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <h2 className="font-display text-2xl font-bold">
                  {group.title}
                </h2>
                <span className="text-sm font-semibold text-muted">
                  {group.items.length} item{group.items.length === 1 ? "" : "s"}
                </span>
              </div>
              {group.note && (
                <p className="mt-3 text-sm text-muted">{group.note}</p>
              )}
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {group.items.map((it) => (
                  <li
                    key={it.name}
                    className="rounded-2xl bg-card p-4 ring-1 ring-line"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-base font-bold">
                        {it.name}
                      </h3>
                      {it.price && (
                        <span className="shrink-0 font-semibold text-tomato">
                          {it.price}
                        </span>
                      )}
                    </div>
                    {it.desc && (
                      <p className="mt-1 text-sm text-muted">{it.desc}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className="rounded-3xl bg-card p-8 text-center text-muted ring-1 ring-line">
          No menu items match “{query}”. Try a different word — or just{" "}
          <a
            href="tel:+19787292337"
            className="font-semibold text-forest underline underline-offset-4"
          >
            call us
          </a>
          .
        </p>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-[40px] rounded-full px-4 text-sm font-semibold transition-colors",
        active
          ? "bg-forest text-cream"
          : "bg-card text-ink ring-1 ring-line hover:ring-forest",
      )}
    >
      {children}
    </button>
  );
}
