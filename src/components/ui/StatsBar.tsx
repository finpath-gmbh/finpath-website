import type { Stat } from "@/content/types";
import { Reveal } from "./Reveal";

export function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <Reveal key={stat.label} delay={i * 0.06}>
          <div className="flex flex-col-reverse border-l-2 border-brand-gold py-1 pl-5">
            <dt className="mt-1 text-sm text-brand-ink/60">{stat.label}</dt>
            <dd className="text-3xl font-bold tracking-tight text-brand-ink sm:text-[2.6rem]">{stat.value}</dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}
