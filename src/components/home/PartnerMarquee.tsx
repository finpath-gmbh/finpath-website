import Image from "next/image";
import { partnerLogos } from "@/content/approach";
import { partnersMarqueeText } from "@/content/home";
import { cn } from "@/lib/cn";

/** One run of all logos. The trailing padding equals the gap, so two runs in a row loop without a jump. */
function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-14 pr-14" aria-hidden={hidden || undefined}>
      {partnerLogos.map(({ name, src, width, height, keepContrast }) => (
        <li key={name} className="shrink-0">
          <Image
            src={src}
            alt={hidden ? "" : name}
            width={width}
            height={height}
            unoptimized
            // Lazy loading would let logos pop in while the band moves.
            loading="eager"
            fetchPriority="low"
            className={cn("max-w-none", keepContrast ? "opacity-55 grayscale" : "opacity-45 brightness-0")}
            style={{ width, height }}
          />
        </li>
      ))}
    </ul>
  );
}

/** Endless band of partner logos in one grey. Pure CSS animation; it stops when the visitor prefers reduced motion. */
export function PartnerMarquee() {
  return (
    <section className="fp-lines overflow-hidden border-y border-brand-purple/10 bg-brand-mist py-8">
      <p className="mb-6 text-center text-sm font-medium text-brand-ink/55">{partnersMarqueeText}</p>
      <div className="fp-marquee flex w-max">
        <LogoRow />
        {/* Second copy for a seamless loop; hidden from screen readers. */}
        <LogoRow hidden />
      </div>
    </section>
  );
}
