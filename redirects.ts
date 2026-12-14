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
  // Example:
  // { source: "/services/kredit", destination: "/kunden/finanzierung", permanent: true },
];
