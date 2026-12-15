import { cn } from "@/lib/cn";
import type { Feature } from "@/content/types";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

/** A vertical list of icon + title + text, used next to images and videos. */
export function IconPoints({
  items,
  variant = "soft",
  animate = false,
  className = "space-y-6",
}: {
  items: Feature[];
  /** "solid": purple tile with white icon. "soft": light tile with purple icon. */
  variant?: "solid" | "soft";
  /** Fade each item in on scroll. */
  animate?: boolean;
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item, i) => {
        const row = (
          <div className="flex gap-4">
            <span
              className={cn(
                "flex shrink-0 items-center justify-center rounded-2xl",
                variant === "solid" ? "h-12 w-12 bg-brand-purple text-white" : "h-11 w-11 bg-brand-purple-soft text-brand-purple",
              )}
            >
              <Icon name={item.icon} />
            </span>
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-brand-ink/65">{item.text}</p>
            </div>
          </div>
        );
        return <li key={item.title}>{animate ? <Reveal delay={i * 0.06}>{row}</Reveal> : row}</li>;
      })}
    </ul>
  );
}
