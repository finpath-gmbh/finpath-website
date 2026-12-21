"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { systemImages } from "@/content/images";
import type { SystemKey } from "@/content/approach";

interface System {
  key: SystemKey;
  name: string;
  tagline: string;
  text: string;
  points: string[];
  /** Fine print, shown small with an asterisk. */
  note?: string;
}

/** Tabs that show one of our systems at a time. */
export function SystemsShowcase({ systems }: { systems: System[] }) {
  const [index, setIndex] = useState(0);
  const system = systems[index];
  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Unsere Systeme">
        {systems.map((s, i) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            id={`system-tab-${s.key}`}
            aria-selected={i === index}
            aria-controls="system-panel"
            onClick={() => setIndex(i)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${i === index ? "bg-brand-gold text-brand-ink" : "fp-block bg-white/10 text-white/80 hover:bg-white/20"}`}
          >
            {s.name}
            {s.note && <sup aria-hidden="true">*</sup>}
          </button>
        ))}
      </div>
      <div id="system-panel" role="tabpanel" aria-labelledby={`system-tab-${system.key}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={system.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="fp-frame flex min-h-[18rem] items-center justify-center rounded-[2.5rem] bg-linear-to-br from-white to-brand-purple-soft p-6 sm:min-h-[22rem] sm:p-10">
              <Image
                {...systemImages[system.key]}
                alt={`${system.name} – ${system.tagline}`}
                sizes="(min-width: 1024px) 576px, 100vw"
                className="max-h-[22rem] w-full max-w-xl object-contain drop-shadow-2xl"
              />
            </div>
            <div>
              <p className="eyebrow text-brand-gold!">{system.tagline}</p>
              <h3 className="mt-2 text-3xl font-bold">
                {system.name}
                {system.note && <sup aria-hidden="true">*</sup>}
              </h3>
              <p className="mt-4 text-white/75">{system.text}</p>
              <ul className="mt-6 space-y-3">
                {system.points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-gold text-brand-ink">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              {system.note && <p className="mt-6 text-xs text-white/55">* {system.note}</p>}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
