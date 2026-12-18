/** Texts of /impressum and /datenschutz. */
import { company, links } from "./company";
import type { PageHeroContent, PageMeta } from "./types";

export const impressumMeta: PageMeta = {
  title: "Impressum",
  description: "Impressum der Finpath GmbH, Glattbrugg.",
};

export const impressumHero: PageHeroContent = { eyebrow: "Rechtliches", title: "Impressum" };

/** Rows of the Impressum table. Values are rendered as links when they have an href. */
export const impressumDetails: { label: string; lines: string[]; href?: string }[] = [
  { label: "Betreiberin", lines: [company.legalName] },
  { label: "Sitz", lines: [company.seat] },
  { label: "Adresse", lines: [company.street, company.city, company.country] },
  { label: "Telefon", lines: [company.phone], href: company.phoneHref },
  { label: "E-Mail", lines: [company.email], href: `mailto:${company.email}` },
  { label: "UID", lines: [company.uid] },
  { label: "FINMA-Registernummer", lines: [`${company.finma} (Versicherungsvermittlerin)`] },
  { label: "Datenschutz", lines: ["Datenschutzerklärung"], href: "/datenschutz" },
];

export const impressumSections = [
  {
    title: "Haftungsausschluss",
    text: "Die Inhalte dieser Website dienen der allgemeinen Information und ersetzen keine persönliche Beratung. Wir prüfen sie sorgfältig, übernehmen aber keine Gewähr für Vollständigkeit, Richtigkeit und Aktualität. Für Inhalte verlinkter Websites sind ausschliesslich deren Betreiber verantwortlich.",
  },
  {
    title: "Urheberrecht",
    text: `Texte, Bilder und Grafiken auf dieser Website gehören der ${company.legalName} oder den genannten Rechteinhabern. Jede Verwendung ausserhalb dieser Website braucht unsere schriftliche Zustimmung.`,
  },
];

export const datenschutzMeta: PageMeta = {
  title: "Datenschutz",
  description: "Datenschutzerklärung der Finpath GmbH, Glattbrugg.",
};

export const datenschutzHero: PageHeroContent = {
  eyebrow: "Rechtliches",
  title: "Datenschutz",
  text: "Wie wir Personendaten bearbeiten: unsere Datenschutzerklärung zum Lesen auf dieser Seite und als PDF.",
};

export const datenschutzDocument = {
  title: "Datenschutzerklärung",
  version: "Version 2.1 · Stand 18. Dezember 2026",
  label: "Als PDF herunterladen",
  href: links.privacyPolicyPdf,
};
