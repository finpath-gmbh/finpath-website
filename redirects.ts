import type { NextConfig } from "next";

type Redirect = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number];

/**
 * Old finpath.ch URLs that moved to a new path.
 *
 * Every path in docs/url-contract.md must either exist as a page or appear here.
 * Point each old URL at the closest matching new page. Never send everything to "/".
 * `permanent: true` answers with 308, which search engines treat like a 301.
 */
export const redirects: Redirect[] = [
  // Pages of the current finpath.ch that have no page of their own any more.
  // TODO(Fynn): /more-opinions went to the home page in v2.2 as well; tell us if a closer page fits.
  { source: "/more-opinions", destination: "/", permanent: true },
  { source: "/services/mortgage-calculator", destination: "/services/liegenschaft-finanzieren", permanent: true },

  // German paths used during the v2 preview phase.
  { source: "/leistungen", destination: "/services", permanent: true },
  { source: "/leistungen/:slug", destination: "/services/:slug", permanent: true },
  { source: "/ueber-uns", destination: "/about", permanent: true },
  { source: "/kontakt", destination: "/contact", permanent: true },
  { source: "/schaden-melden", destination: "/report-damage", permanent: true },
  { source: "/berater/stellen", destination: "/career", permanent: true },

  // Blog posts of the relaunch that were removed on 21.12.2026 (AI drafts with made-up dates). Each goes to the closest real post.
  { source: "/blog/saeule-3a-richtig-nutzen", destination: "/blog/saeule-3a-vor-jahresende-checkliste", permanent: true },
  { source: "/blog/steuererklaerung-ohne-stress", destination: "/blog/tipps-und-tricks-fur-tiefere-steuern-4", permanent: true },
  { source: "/blog/vergessene-freizuegigkeitsgelder", destination: "/blog/freizugigkeitskonto-fluch-oder-segen-je-nach-planung.-6", permanent: true },
];
