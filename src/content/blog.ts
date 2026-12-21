/** Blog posts and texts of /blog. Post bodies are Markdown. */
import { links } from "./company";
import { archivedPosts } from "./blog-archive";
import { newPosts } from "./blog-posts";
import type { ImageAsset, PageHeroContent, PageMeta } from "./types";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  readingMinutes: number;
  image: ImageAsset;
  /** ISO date of the last real content change, if any. */
  updated?: string;
  /** "Das Wichtigste in Kürze": 3–5 short sentences shown above the text. */
  keyPoints?: string[];
  body: string;
  /** Frequently asked questions, shown below the text and marked up for search engines. */
  faq?: { question: string; answer: string }[];
  /** Where the figures in the post come from. */
  sources?: { label: string; href: string }[];
}

/** All posts, newest first. */
export const blogPosts: BlogPost[] = [...newPosts, ...archivedPosts].sort((a, b) => b.date.localeCompare(a.date));

export const getBlogPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

export const formatPostDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("de-CH", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" });

export const blogMeta: PageMeta = {
  title: "Blog",
  description: "Wissen rund um Vorsorge, Steuern, Versicherungen und Eigenheim – verständlich erklärt.",
};

export const blogHero: PageHeroContent = {
  eyebrow: "Blog",
  title: "Wissen, das sich",
  highlight: "auszahlt.",
  text: "Tipps zu Vorsorge, Steuern und Versicherungen – kurz erklärt und direkt umsetzbar.",
};

export const blogPostTexts = {
  back: "Alle Beiträge",
  readingTime: (minutes: number) => `${minutes} Min. Lesezeit`,
  updated: "Aktualisiert am",
  keyPoints: "Das Wichtigste in Kürze",
  toc: "Inhalt",
  faq: "Häufige Fragen",
  sources: "Quellen",
  related: "Das könnte dich auch interessieren",
  progress: "Lesefortschritt",
};

/**
 * Up to `count` other posts: same category first (newest first), then the newest of the rest.
 */
export function relatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const others = blogPosts.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  return [...same, ...rest].slice(0, count);
}

export const blogPostCta = {
  title: "Willst du das für dich prüfen lassen?",
  text: "15 Minuten per Videocall – kostenlos und unverbindlich.",
  cta: { label: "Kostenloses Erstgespräch (15 Min.)", href: links.booking },
};
