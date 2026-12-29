import { company, links } from "./company";
import type { NavLink } from "./types";

/** The site has two audiences. Each one has its own pages and its own home page. */
export type Audience = "kunden" | "berater";

export const audienceHome: Record<Audience, string> = { kunden: "/", berater: "/berater" };

export const audienceLabels: Record<Audience, string> = { kunden: "Für Kunden", berater: "Für Berater" };

/** Paths that belong to the advisor (Berater) audience. Everything else is for customers. */
const advisorPrefixes = ["/berater", "/career"];

export function audienceOf(pathname: string): Audience {
  return advisorPrefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`)) ? "berater" : "kunden";
}

export const mainNav: Record<Audience, NavLink[]> = {
  kunden: [
    { label: "Leistungen", href: "/services" },
    { label: "Abos", href: "/#abos" },
    { label: "Über uns", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Kontakt", href: "/contact" },
  ],
  berater: [
    { label: "Warum Finpath", href: "/berater/warum" },
    { label: "Technologie", href: "/berater/technologie" },
    { label: "Über uns", href: "/berater/ueber-uns" },
    { label: "Offene Stellen", href: "/career" },
  ],
};

export const headerCta: Record<Audience, NavLink> = {
  kunden: { label: "Erstgespräch", href: links.booking },
  berater: { label: "Jetzt bewerben", href: links.apply },
};

export const footer = {
  text: "Unabhängige, digitale Finanzberatung für Versicherungen, Vorsorge, Steuern, Eigenheim und Vermögen.",
  columns: [
    {
      title: "Für Kunden",
      links: [
        { label: "Leistungen", href: "/services" },
        { label: "Abos", href: "/#abos" },
        { label: "Über uns", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Unser Versprechen", href: "/additional-advantages" },
        { label: "Kundenportal", href: "/app" },
        { label: "Partner", href: "/partner" },
        { label: "Schaden melden", href: "/report-damage" },
        { label: "Weiterempfehlen", href: links.referral },
      ],
    },
    {
      title: "Für Berater",
      links: [
        { label: "Warum Finpath", href: "/berater/warum" },
        { label: "Technologie", href: "/berater/technologie" },
        { label: "Über uns", href: "/berater/ueber-uns" },
        { label: "Offene Stellen", href: "/career" },
        { label: "Finly: CRM für Broker", href: links.finly },
      ],
    },
    {
      title: "Kontakt",
      links: [
        { label: company.email, href: `mailto:${company.email}` },
        { label: company.phone, href: company.phoneHref },
        { label: `${company.street}, ${company.city}`, href: "/contact" },
        { label: "LinkedIn", href: company.linkedin },
        { label: "Instagram", href: company.instagram },
      ],
    },
  ] satisfies { title: string; links: NavLink[] }[],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ] satisfies NavLink[],
};

export const notFoundTexts = {
  title: "Seite nicht gefunden",
  text: "Diese Seite gibt es nicht (mehr). Vielleicht hilft dir einer dieser Links weiter.",
  home: "Zur Startseite",
  services: "Alle Leistungen",
};
