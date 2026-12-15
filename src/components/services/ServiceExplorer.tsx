"use client";

import { Search } from "lucide-react";
import { useDeferredValue, useState } from "react";
import { cn } from "@/lib/cn";
import { ServiceCard, type ServiceCardData } from "./ServiceCard";

type Texts = {
  allLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  filterLabel: string;
  cardLink: string;
  empty: string;
};

/**
 * Search field and category filter for the service overview.
 * The full list is rendered on the server, so every service is in the HTML for search engines;
 * filtering only hides cards in the browser.
 */
export function ServiceExplorer({
  services,
  categories,
  texts,
}: {
  services: (ServiceCardData & { searchText: string })[];
  categories: readonly string[];
  texts: Texts;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const visible = services.filter(
    (s) => (!category || s.category === category) && (!deferredQuery || s.searchText.includes(deferredQuery)),
  );

  return (
    <>
      <section className="container-fp pb-10">
        <div className="glass-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">{texts.searchLabel}</span>
            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-brand-ink/40" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={texts.searchPlaceholder}
              className="w-full rounded-full border border-brand-purple/15 bg-white py-3 pr-4 pl-11 text-sm outline-none focus:border-brand-purple"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label={texts.filterLabel}>
            {[null, ...categories].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition",
                  category === c ? "bg-brand-purple text-white" : "bg-white text-brand-ink/70 hover:text-brand-purple",
                )}
              >
                {c ?? texts.allLabel}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="container-fp pb-10" aria-live="polite">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((service) => (
            <li key={service.slug}>
              <ServiceCard service={service} linkLabel={texts.cardLink} />
            </li>
          ))}
        </ul>
        {visible.length === 0 && <p className="py-16 text-center text-brand-ink/60">{texts.empty}</p>}
      </section>
    </>
  );
}
