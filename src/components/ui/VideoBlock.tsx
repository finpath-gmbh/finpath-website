import Image from "next/image";
import { Play } from "lucide-react";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import type { ImageAsset } from "@/content/types";

/**
 * Embedded video, or a cover image with a play symbol while no video URL is set.
 * Note: a YouTube or Vimeo embed loads third-party content. Check with the CTO before adding a URL.
 */
export function VideoBlock({ url, poster, title }: { url: string; poster: ImageAsset; title: string }) {
  if (url) {
    return (
      <div className="aspect-video overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-purple/20">
        <iframe className="h-full w-full" src={url} title={title} allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      </div>
    );
  }
  return (
    <div className="relative aspect-video overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-purple/20">
      <Image src={poster.src} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-brand-purple/80 via-brand-purple/20 to-transparent" />
      <div className="absolute right-[8%] bottom-0 h-[42%] translate-y-[30%]">
        <Pfaedi pose="peek" mood="surprised" look="up" className="h-full w-auto" />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-brand-purple shadow-xl">
          <Play className="ml-1 h-7 w-7" aria-hidden="true" />
        </span>
        <span className="text-sm font-medium">{title}</span>
      </div>
    </div>
  );
}
