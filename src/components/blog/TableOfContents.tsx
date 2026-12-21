"use client";

import { useEffect, useState } from "react";
import type { TocEntry } from "@/lib/blogToc";

/**
 * List of the post's sections. The links work without JavaScript;
 * in the browser the section currently being read is highlighted.
 */
export function TableOfContents({ entries, title }: { entries: TocEntry[]; title: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const headings = entries.map((e) => document.getElementById(e.id)).filter((h): h is HTMLElement => h !== null);
    if (headings.length === 0) return;
    const update = () => {
      // The last heading that has scrolled past the upper third of the window.
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [entries]);

  return (
    <nav aria-label={title}>
      <p className="text-xs font-semibold tracking-widest text-brand-ink/50 uppercase">{title}</p>
      <ol className="mt-3 space-y-1 border-l border-brand-purple/15 text-sm">
        {entries.map((entry) => {
          const isActive = entry.id === active;
          return (
            <li key={entry.id}>
              <a
                href={`#${entry.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-4 leading-snug transition ${
                  isActive ? "border-brand-purple font-semibold text-brand-purple" : "border-transparent text-brand-ink/60 hover:text-brand-purple"
                }`}
              >
                {entry.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
