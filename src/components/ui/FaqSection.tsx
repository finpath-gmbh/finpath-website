import type { FaqItem, SourceLink } from "@/content/types";

/** Questions to click open. The answers are always in the HTML, also when closed. */
export function FaqSection({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section aria-labelledby="faq" className="mt-14">
      <h2 id="faq" className="scroll-mt-28 text-2xl font-semibold">
        {title}
      </h2>
      <div className="mt-6 divide-y divide-brand-purple/10 rounded-3xl border border-brand-purple/10 bg-white">
        {items.map((item) => (
          <details key={item.question} className="group p-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-brand-ink">
              <h3 className="text-base">{item.question}</h3>
              <span className="text-xl leading-none text-brand-purple transition group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 text-brand-ink/75">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function SourceList({ title, sources }: { title: string; sources: SourceLink[] }) {
  return (
    <section aria-labelledby="sources" className="mt-12 text-sm text-brand-ink/60">
      <h2 id="sources" className="font-semibold text-brand-ink">
        {title}
      </h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {sources.map((source) => (
          <li key={source.href}>
            <a href={source.href} className="underline decoration-brand-purple/30 underline-offset-2 hover:text-brand-purple" rel="noopener" target="_blank">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
