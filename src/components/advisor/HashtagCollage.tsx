import Image from "next/image";
import { SmartLink } from "@/components/ui/SmartLink";
import { hashtagCollage } from "@/content/advisor";
import { cn } from "@/lib/cn";

/** Where each hashtag floats over the collage. */
const spots = ["left-[4%] top-[18%]", "left-[28%] bottom-[14%]", "right-[26%] top-[12%]", "right-[4%] bottom-[20%]"];

/** Full-width photo collage with floating hashtags, at the end of /berater. */
export function HashtagCollage() {
  const { tiles, hashtags, primary, secondary } = hashtagCollage;
  return (
    <section className="relative w-full overflow-hidden">
      <div className="grid h-[520px] grid-cols-2 gap-2 sm:h-[460px] lg:grid-cols-4">
        {tiles.map((tile, i) => (
          <div key={i} className={cn("relative overflow-hidden", tile.position === "contain" && "bg-brand-purple-soft")}>
            <Image
              src={tile.image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className={tile.position === "contain" ? "object-contain p-6" : cn("object-cover", tile.position)}
            />
            <div className="absolute inset-0 bg-brand-purple/35 mix-blend-multiply" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-brand-purple/80 via-brand-purple/10 to-transparent" />
      <ul>
        {hashtags.map((tag, i) => (
          <li
            key={tag}
            className={cn(
              "fp-float absolute rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-brand-purple shadow-xl backdrop-blur sm:text-base",
              spots[i % spots.length],
            )}
            style={{ animationDuration: `${4 + i}s` }}
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-0 bottom-8 flex flex-wrap justify-center gap-3 px-5">
        <SmartLink href={primary.href} className="btn-gold">
          {primary.label}
        </SmartLink>
        <SmartLink
          href={secondary.href}
          className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
        >
          {secondary.label}
        </SmartLink>
      </div>
    </section>
  );
}
