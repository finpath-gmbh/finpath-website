import { blogPosts } from "@/content/blog";
import { services } from "@/content/services";

/**
 * Every public page of the site. sitemap.xml is generated from this list.
 * Add a path here whenever a page is added; remove it when a page is removed.
 * Service and blog pages are added automatically from src/content.
 */
export const publicRoutes: string[] = [
  "/",
  "/services",
  ...services.map((service) => `/services/${service.slug}`),
  "/about",
  "/blog",
  ...blogPosts.map((post) => `/blog/${post.slug}`),
  "/contact",
  "/report-damage",
  "/app",
  "/partner",
  "/additional-advantages",
  "/berater",
  "/berater/warum",
  "/berater/technologie",
  "/berater/ueber-uns",
  "/career",
  "/impressum",
  "/datenschutz",
];
