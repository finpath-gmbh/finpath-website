import { cn } from "@/lib/cn";
import type { Feature } from "@/content/types";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function FeatureGrid({ items, columns = 4 }: { items: Feature[]; columns?: 3 | 4 }) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2", columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.06}>
          <div className="card-s card-s-hover group h-full p-7">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-purple-soft text-brand-purple transition group-hover:bg-brand-purple group-hover:text-white">
              <Icon name={item.icon} />
            </div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-ink/65">{item.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
