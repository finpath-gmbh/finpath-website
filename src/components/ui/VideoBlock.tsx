"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import type { VideoAsset } from "@/content/types";

/**
 * Portrait (9:16) video from public/videos, served by our own server, so no third-party content loads.
 * The file is only downloaded once the visitor presses play. Subtitles are part of the picture.
 */
export function VideoBlock({ video, title }: { video: VideoAsset; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <figure className="mx-auto w-full max-w-[20rem] sm:max-w-[22rem]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-brand-purple shadow-2xl shadow-brand-purple/20">
        <video
          ref={ref}
          className="h-full w-full object-cover"
          src={video.src}
          poster={video.poster}
          aria-label={title}
          preload="none"
          controls={started}
          playsInline
          onPlay={() => setStarted(true)}
        />
        {!started && (
          <button
            type="button"
            onClick={() => void ref.current?.play()}
            aria-label={`Video abspielen: ${title}`}
            className="group absolute inset-0 flex cursor-pointer items-center justify-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-brand-purple shadow-xl transition-transform group-hover:scale-110">
              <Play className="ml-1 h-7 w-7" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 text-center text-sm font-medium text-brand-ink/70">{title}</figcaption>
    </figure>
  );
}
