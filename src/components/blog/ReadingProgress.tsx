"use client";

import { useEffect, useState } from "react";

/** Thin bar at the top of the window that fills while the article (#post-body) is read. */
export function ReadingProgress({ targetId, label }: { targetId: string; label: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const read = total > 0 ? -rect.top / total : rect.top < 0 ? 1 : 0;
      setProgress(Math.min(1, Math.max(0, read)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetId]);

  const percent = Math.round(progress * 100);
  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-1 bg-brand-purple/10"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <div className="h-full origin-left bg-linear-to-r from-brand-purple to-brand-gold" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
