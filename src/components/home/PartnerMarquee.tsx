import { partners } from "@/content/approach";
import { partnersMarqueeText } from "@/content/home";

/** Endless band of partner names. Pure CSS animation; it stops when the visitor prefers reduced motion. */
export function PartnerMarquee() {
  return (
    <section className="fp-lines overflow-hidden border-y border-brand-purple/10 bg-brand-mist py-8">
      <p className="mb-5 text-center text-sm font-medium text-brand-ink/55">{partnersMarqueeText}</p>
      <div className="fp-marquee flex w-max gap-10">
        <ul className="flex gap-10">
          {partners.map((partner) => (
            <li key={partner} className="text-lg font-semibold whitespace-nowrap text-brand-ink/35">
              {partner}
            </li>
          ))}
        </ul>
        {/* Second copy for a seamless loop; hidden from screen readers. */}
        <ul className="flex gap-10" aria-hidden="true">
          {partners.map((partner) => (
            <li key={partner} className="text-lg font-semibold whitespace-nowrap text-brand-ink/35">
              {partner}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
