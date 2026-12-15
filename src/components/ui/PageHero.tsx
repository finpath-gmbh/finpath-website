import type { ReactNode } from "react";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import type { PageHeroContent } from "@/content/types";
import { Headline } from "./Headline";

/**
 * Top of every inner page, with the page's only <h1>.
 * Animated with CSS so the heading is visible before JavaScript loads.
 */
export function PageHero({ eyebrow, title, highlight, text, children, mascot }: PageHeroContent & { children?: ReactNode; mascot?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
      <div className="fp-hero-band fp-mesh -top-[45%]! opacity-90 [mask-image:linear-gradient(to_bottom,black_30%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent_25%,black_75%)]" />
      <div className="container-fp relative grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div className="fp-enter rounded-3xl bg-brand-paper/80 p-1 backdrop-blur-sm lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="max-w-4xl text-4xl leading-[1.06] font-bold tracking-[-0.03em] sm:text-6xl">
            <Headline title={title} highlight={highlight} />
          </h1>
          {text && <p className="lead mt-6 max-w-2xl">{text}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        <div className="fp-enter fp-delay-1 hidden justify-self-end lg:block">
          {mascot ?? <Pfaedi pose="hello" className="h-56 w-auto drop-shadow-xl" />}
        </div>
      </div>
    </section>
  );
}
