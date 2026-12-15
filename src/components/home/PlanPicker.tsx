"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { cn } from "@/lib/cn";
import type { Plan } from "@/content/home";

const chf = (value: number) =>
  value.toLocaleString("de-CH", { minimumFractionDigits: value % 1 ? 2 : 0, maximumFractionDigits: 2 });

/** Subscription cards with a single/family price switch. */
export function PlanPicker({ plans, bookingHref }: { plans: Plan[]; bookingHref: string }) {
  const [family, setFamily] = useState(false);
  return (
    <>
      <div className="mb-10 flex justify-center">
        <div className="flex rounded-full bg-brand-purple-soft p-1 text-sm font-semibold" role="group" aria-label="Abo-Art">
          {[false, true].map((isFamily) => (
            <button
              key={String(isFamily)}
              type="button"
              aria-pressed={family === isFamily}
              onClick={() => setFamily(isFamily)}
              className={cn("rounded-full px-5 py-2 transition", family === isFamily ? "bg-brand-purple text-white" : "text-brand-purple")}
            >
              {isFamily ? "Familie" : "Einzel"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.07}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-2xl p-8",
                plan.highlight ? "bg-brand-purple text-white shadow-2xl shadow-brand-purple/30" : "card-s",
              )}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-8 rounded-full bg-brand-gold px-3 py-1 text-xs font-bold text-brand-ink">Beliebt</span>
              )}
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-bold">CHF {chf(family ? plan.priceFamily : plan.priceSingle)}</span>
                <span className={cn("mb-1 text-sm", plan.highlight ? "text-white/70" : "text-brand-ink/55")}>/ Monat</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", plan.highlight ? "text-brand-gold" : "text-brand-purple")} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <SmartLink href={bookingHref} className={cn("mt-8", plan.highlight ? "btn-gold" : "btn-secondary")}>
                {plan.name} wählen
              </SmartLink>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
