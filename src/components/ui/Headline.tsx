import type { Headline as HeadlineContent } from "@/content/types";

/** Renders "title highlight" with the highlight in brand purple. */
export function Headline({ title, highlight }: HeadlineContent) {
  if (!highlight) return <>{title}</>;
  return (
    <>
      {title} <span className="text-brand-purple">{highlight}</span>
    </>
  );
}
