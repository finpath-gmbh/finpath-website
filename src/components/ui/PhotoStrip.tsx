import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/content/types";
import { PhotoFrame, type PfaediPlacement } from "./PhotoFrame";
import { Reveal } from "./Reveal";

export interface PhotoStripItem {
  image: ImageAsset;
  /** Shown on the photo and used as its alt text. */
  caption: string;
  pfaedi?: PfaediPlacement;
  /** CSS object-position, to keep faces in view when the photo is cropped. */
  position?: string;
}

/** Photo grid from everyday life at Finpath. The first photo is large. */
export function PhotoStrip({ photos }: { photos: PhotoStripItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {photos.map((photo, i) => (
        <Reveal key={photo.image.src + i} delay={i * 0.06} className={i === 0 ? "col-span-2 row-span-2 lg:col-span-2" : undefined}>
          <figure className="h-full">
            <PhotoFrame
              image={photo.image}
              alt={photo.caption}
              pfaedi={photo.pfaedi}
              objectPosition={photo.position}
              sizes={i === 0 ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 320px, 50vw"}
              className="h-full min-h-44"
            >
              <figcaption
                className={cn(
                  "absolute top-3 z-10 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-brand-ink backdrop-blur",
                  photo.pfaedi?.place === "floor-left" ? "right-3" : "left-3",
                )}
              >
                {photo.caption}
              </figcaption>
            </PhotoFrame>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
