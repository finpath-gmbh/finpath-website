import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SectionContent } from "@/content/types";
import { Reveal } from "./Reveal";

interface SectionHeadProps extends Omit<SectionContent, "title"> {
  title: ReactNode;
  center?: boolean;
  /** White text for dark backgrounds. */
  light?: boolean;
  /** Optional illustration shown to the right on larger screens. */
  mascot?: ReactNode;
  /** Heading level. Sections use h2; a page's only h1 lives in its hero. */
  as?: "h2" | "h3";
}

export function SectionHead({ eyebrow, title, text, center = false, light = false, mascot, as: Heading = "h2" }: SectionHeadProps) {
  const head = (
    <>
      {eyebrow && <p className={cn("eyebrow mb-3", light && "text-brand-gold!")}>{eyebrow}</p>}
      <Heading className={cn("h-section", light && "text-white")}>{title}</Heading>
      {text && <p className={cn("mt-4", light ? "text-lg leading-relaxed text-white/75" : "lead")}>{text}</p>}
    </>
  );
  if (mascot) {
    return (
      <Reveal className="mb-12 flex items-end justify-between gap-8">
        <div className="max-w-3xl">{head}</div>
        <div className="hidden shrink-0 sm:block">{mascot}</div>
      </Reveal>
    );
  }
  return <Reveal className={cn("mb-12 max-w-3xl", center && "mx-auto text-center")}>{head}</Reveal>;
}
