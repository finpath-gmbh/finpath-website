import type { Metadata } from "next";
import { ogImage } from "@/content/images";
import type { ImageAsset, PageMeta } from "@/content/types";
import { site } from "./site";

/**
 * Builds a page's metadata: title, description, canonical URL and link preview (Open Graph).
 * Every page uses this, so none of them can forget the canonical URL.
 */
export function pageMetadata(
  meta: PageMeta,
  path: string,
  options: {
    /** Use the title as is, without the " – Finpath" suffix from the root layout. */
    absoluteTitle?: boolean;
    /** Preview image for this page. Without one, the site-wide image (ogImage) is used. */
    image?: ImageAsset & { alt: string };
    type?: "website" | "article";
    publishedTime?: string;
  } = {},
): Metadata {
  const fullTitle = options.absoluteTitle ? meta.title : `${meta.title} – ${site.name}`;
  const image = options.image ?? ogImage;
  return {
    title: options.absoluteTitle ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: meta.description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: options.type ?? "website",
      ...(options.publishedTime ? { publishedTime: options.publishedTime } : {}),
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
  };
}
