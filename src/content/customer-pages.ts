/**
 * Texts of the pages that exist on the current finpath.ch and keep their paths:
 * /app (Kundenportal), /partner and /additional-advantages (Unser Versprechen).
 */
import { links } from "./company";
import type { CtaBannerContent, Feature, PageHeroContent, PageMeta, SectionContent } from "./types";

const booking = { label: "Kostenloses Erstgespräch", href: links.booking };

export const portalMeta: PageMeta = {
  title: "Kundenportal",
  description: "Dein persönlicher Finanzkompass: alle Verträge auf einen Blick.",
};

export const portalHero: PageHeroContent = {
  eyebrow: "Kundenportal",
  title: "Dein persönlicher",
  highlight: "Finanzkompass.",
  text: "Alle Verträge auf einen Blick, Antworten auf deine Fragen und ein Plan zu deinen Zielen – immer dabei auf deinem Handy.",
};

/** Fine print wherever the Kundenportal app appears (Fynn, 18.12.2026). */
export const portalStatusNote = "Die App ist in Entwicklung und kommt voraussichtlich 2027.";

export const portalImageAlt = "Das Finpath-Kundenportal auf dem Handy";

export const portalFeatures: Feature[] = [
  { icon: "FileStack", title: "Alle Verträge auf einen Blick", text: "Schluss mit dem Sammeln von Verträgen und langen AGB: Alles Wichtige steht übersichtlich auf einer Seite." },
  { icon: "MessageCircle", title: "Für jede Frage eine Antwort", text: "Unsere Support-KI kennt deine Daten und beantwortet Fragen sofort – dein Berater ist trotzdem immer erreichbar." },
  { icon: "Route", title: "Der Plan zu deinen Zielen", text: "Du träumst, wir planen: Für jedes Szenario werden deine individuellen Zahlen ausgewertet." },
  { icon: "ShieldCheck", title: "Datenschutz nach DSG", text: "Strikte Datenschutzrichtlinien – deine Daten bleiben sicher." },
];

export const portalCta: CtaBannerContent = {
  title: "Interesse geweckt?",
  text: "Buche ein kostenloses Erstgespräch: 15 Minuten per Videocall, unverbindlich.",
  primary: booking,
  secondary: { label: "Kontakt", href: "/contact" },
};

export const partnerMeta: PageMeta = {
  title: "Partner",
  description: "Geprüfte Partner mit Finpath-Rabatt und über 20 Versicherer und Banken.",
};

export const partnerHero: PageHeroContent = {
  eyebrow: "Partner",
  title: "Die Besten jeder Branche –",
  highlight: "für dich.",
  text: "Fairer Handel hört nicht bei Versicherungen auf. Darum begleitet dich ein Netzwerk aus geprüften Partnern bei jeder grossen Ausgabe.",
};

export const partnerFeatures: Feature[] = [
  { icon: "ShieldCheck", title: "Geprüfte Qualität", text: "Jeder Partner wird vorab geprüft und regelmässig mit dem Markt verglichen. Bei unfairen Preisen oder schlechtem Service ersetzen wir ihn." },
  { icon: "BadgePercent", title: "Finpath-Rabatt", text: "Partner sparen dank uns Marketingkosten. Diese Ersparnis geht als Rabatt direkt an dich." },
  { icon: "HeartHandshake", title: "Immer an deiner Seite", text: "Nicht zufrieden? Melde uns dein Problem – wir kümmern uns um den Rest." },
];

export const partnerListHead: SectionContent = { eyebrow: "Versicherer und Banken", title: "Täglich im Austausch mit über 20 Partnern" };

export const partnerCta: CtaBannerContent = {
  title: "Sichere dir den Zugang zum Netzwerk.",
  text: "Starte mit einem kostenlosen Erstgespräch: 15 Minuten per Videocall, unverbindlich.",
  primary: booking,
};

export const promiseMeta: PageMeta = {
  title: "Unser Versprechen: 100 % Unabhängigkeit",
  description: "Warum Finpath unabhängig berät und wie unser digitaler Prozess funktioniert.",
};

export const promiseHero: PageHeroContent = {
  eyebrow: "Unser Versprechen",
  title: "100 %",
  highlight: "Unabhängigkeit.",
  text: "Klassische Finanzberatung setzt auf Verkauf – gewählt wird, was die höchste Provision bringt. Diese Abhängigkeit gibt es bei uns nicht.",
};

export const promiseVideoTitle = "Finpath in 80 Sekunden";

export const promisePoints: Feature[] = [
  { icon: "Handshake", title: "Unabhängiger Vermittler", text: "Finpath bleibt zu 100 % unabhängig und vergleicht über 20 Partner." },
  { icon: "Search", title: "Laufende Prüfung", text: "Ein durchgängiges System prüft deine Finanzen laufend. Dein Berater bleibt dein persönlicher Ansprechpartner." },
  { icon: "BadgePercent", title: "Digitalisierung für dich", text: "Kein Datenverkauf, Werbe-Messung nur mit deiner Zustimmung – wir nutzen Technologie, damit du profitierst." },
];

export const promiseCta: CtaBannerContent = {
  title: "Hol dir die Kontrolle über deine Finanzen.",
  text: "Starte mit einem kostenlosen Erstgespräch: 15 Minuten per Videocall, unverbindlich.",
  primary: booking,
};
