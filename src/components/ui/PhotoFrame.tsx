import Image from "next/image";
import type { ReactNode } from "react";
import { Pfaedi, type PfaediProps } from "@/components/pfaedi/Pfaedi";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/content/types";

export type PfaediPlace = "floor-left" | "floor-right" | "peek-bottom" | "sit-top" | "peek-side";

/** Where a Pfädi appears on a photo and how it looks. */
export interface PfaediPlacement {
  place: PfaediPlace;
  /** Tailwind height class relative to the photo, for example "h-[44%]". */
  size?: string;
  look: PfaediProps;
}

/** A photo with an optional Pfädi standing on the floor, peeking in from below or sitting on the frame. */
export function PhotoFrame({
  image,
  alt,
  pfaedi,
  sizes,
  preload = false,
  className,
  rounded = "rounded-[1.75rem]",
  objectPosition,
  children,
}: {
  image: ImageAsset;
  alt: string;
  pfaedi?: PfaediPlacement;
  sizes: string;
  preload?: boolean;
  className?: string;
  rounded?: string;
  /** CSS object-position, for example "50% 15%" to keep a face in view. */
  objectPosition?: string;
  children?: ReactNode;
}) {
  const place = pfaedi?.place;
  const size = pfaedi?.size ?? "h-[62%]";
  const inside = place === "floor-left" || place === "floor-right" || place === "peek-bottom";
  return (
    <div className={cn("group relative", className)}>
      {place === "peek-side" && pfaedi && (
        <div className={cn("absolute top-[18%] -right-[18%] z-0 aspect-[260/300] transition duration-500 group-hover:-right-[24%]", size)}>
          <Pfaedi {...pfaedi.look} pose="peek" className="h-full w-auto" />
        </div>
      )}
      <div className={cn("relative z-10 h-full overflow-hidden", rounded)}>
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          style={objectPosition ? { objectPosition } : undefined}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        {inside && pfaedi && (
          <div
            className={cn(
              "absolute bottom-0",
              place === "floor-left" ? "left-[6%]" : "right-[6%]",
              size,
              place === "peek-bottom" ? "translate-y-[38%] transition duration-500 group-hover:translate-y-[22%]" : "translate-y-[4%]",
            )}
          >
            {place !== "peek-bottom" && (
              <span className="absolute bottom-[3%] left-1/2 h-[9%] w-[80%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-[6px]" />
            )}
            <Pfaedi
              {...pfaedi.look}
              pose={place === "peek-bottom" ? "peek" : pfaedi.look.pose}
              className="relative h-full w-auto [filter:drop-shadow(0_6px_8px_rgba(0,0,0,0.35))_saturate(0.92)_brightness(0.97)]"
            />
          </div>
        )}
        {children}
      </div>
      {place === "sit-top" && pfaedi && (
        <div className={cn("absolute -top-[22%] right-[10%] z-20", size)}>
          <Pfaedi {...pfaedi.look} pose="sit" className="h-full w-auto drop-shadow-lg" />
        </div>
      )}
    </div>
  );
}
