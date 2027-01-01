import type { IconName } from "@/components/ui/Icon";

/** An image in public/images with its intrinsic size, ready for next/image. */
export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

/** A video in public/videos with its cover picture. */
export interface VideoAsset {
  src: string;
  poster: string;
}

/** Page title and description for search engines and link previews. */
export interface PageMeta {
  title: string;
  description: string;
}

/** A heading with an optional highlighted ending, rendered in brand colour. */
export interface Headline {
  title: string;
  highlight?: string;
}

export interface PageHeroContent extends Headline {
  eyebrow: string;
  text?: string;
}

export interface SectionContent {
  eyebrow?: string;
  title: string;
  text?: string;
}

export interface CallToAction {
  label: string;
  /** Internal path ("/contact") or external URL ("https://…", "mailto:…"). */
  href: string;
}

export interface CtaBannerContent {
  title: string;
  text: string;
  primary: CallToAction;
  secondary?: CallToAction;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  icon: IconName;
  title: string;
  text: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: ImageAsset;
  text: string;
}

/** A frequently asked question with its answer (plain text). */
export interface FaqItem {
  question: string;
  answer: string;
}

/** Where a figure or statement comes from. */
export interface SourceLink {
  label: string;
  href: string;
}
