"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Briefcase, Users } from "lucide-react";
import { cn } from "@/lib/cn";
import { audienceHome, audienceLabels, audienceOf, type Audience } from "@/content/navigation";

const options: { audience: Audience; Icon: typeof Users }[] = [
  { audience: "kunden", Icon: Users },
  { audience: "berater", Icon: Briefcase },
];

/**
 * Switches between the customer site (/) and the advisor site (/berater).
 * Each audience has its own URLs, so search engines see both. The active side follows the current path.
 */
export function AudienceSwitch({ pillId, fullWidth = false, short = false }: { pillId: string; fullWidth?: boolean; short?: boolean }) {
  const active = audienceOf(usePathname());
  return (
    <nav aria-label="Ansicht wählen" className={cn("relative flex rounded-full bg-brand-purple-soft p-1", fullWidth && "w-full")}>
      {options.map(({ audience, Icon }) => {
        const isActive = audience === active;
        const label = audienceLabels[audience];
        return (
          <Link
            key={audience}
            href={audienceHome[audience]}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition sm:text-sm",
              short ? "px-3 py-1.5" : "px-4 py-2",
              isActive ? "text-white" : "text-brand-purple hover:text-brand-purple-dark",
            )}
          >
            {isActive && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 -z-10 rounded-full bg-brand-purple shadow-md"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <Icon className="h-4 w-4" aria-hidden="true" />
            {short ? label.replace("Für ", "") : label}
          </Link>
        );
      })}
    </nav>
  );
}
