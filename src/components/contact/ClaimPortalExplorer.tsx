"use client";

import { ArrowUpRight, Search } from "lucide-react";
import { useDeferredValue, useState } from "react";
import { cn } from "@/lib/cn";

type Portal = { name: string; url: string; type: string };
type Texts = { allLabel: string; searchLabel: string; filterLabel: string; searchPlaceholder: string; empty: string };

/**
 * Search and type filter for the claim portals. All portals are rendered on the server;
 * filtering only hides links in the browser.
 */
export function ClaimPortalExplorer({ portals, types, texts }: { portals: Portal[]; types: readonly string[]; texts: Texts }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());
  const visible = portals.filter((p) => (!type || p.type === type) && p.name.toLowerCase().includes(deferredQuery));

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative w-full sm:max-w-sm">
          <span className="sr-only">{texts.searchLabel}</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-brand-ink/40" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={texts.searchPlaceholder}
            className="w-full rounded-full border border-brand-purple/15 bg-white py-3 pr-4 pl-11 text-sm outline-none focus:border-brand-purple"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label={texts.filterLabel}>
          {[null, ...types].map((t) => (
            <button
              key={t ?? "all"}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                type === t ? "bg-brand-purple text-white" : "bg-brand-purple-soft text-brand-purple hover:bg-brand-purple/15",
              )}
            >
              {t ?? texts.allLabel}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((portal) => (
            <li key={portal.name}>
              <a
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-brand-purple/10 bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:border-brand-purple/30 hover:shadow-lg"
              >
                <span>
                  <span className="block font-semibold">{portal.name}</span>
                  <span className="text-xs text-brand-ink/50">{portal.type}</span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-brand-purple transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
        {visible.length === 0 && <p className="rounded-2xl bg-brand-purple-soft p-6 text-sm text-brand-purple">{texts.empty}</p>}
      </div>
    </>
  );
}
