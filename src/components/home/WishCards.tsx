import { ArrowRight, Check } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import type { Wish } from "@/content/home";

/** What customers want most, each with what we do for it and a link to read on. */
export function WishCards({ items }: { items: Wish[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.06}>
          <div className="card-s card-s-hover group flex h-full flex-col p-7">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-purple-soft text-brand-purple transition group-hover:bg-brand-purple group-hover:text-white">
              <Icon name={item.icon} />
            </div>
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-brand-ink/65">{item.text}</p>
            <ul className="mt-5 mb-6 space-y-2.5">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-sm text-brand-ink/80">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <SmartLink href={item.cta.href} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-brand-purple underline-offset-4 hover:underline">
              {item.cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SmartLink>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
