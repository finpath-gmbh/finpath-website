/**
 * Texts of the pages that exist on the current finpath.ch and keep their paths:
 * /app (Kundenportal), /partner and /additional-advantages (Unser Versprechen).
 */
import { links } from "./company";
import type { CtaBannerContent, Feature, PageHeroContent, PageMeta, SectionContent } from "./types";

const booking = { label: "Kostenloses Erstgespräch", href: links.booking };

export const portalMeta: PageMeta = {
  title: "Finpath-App: alle Verträge und eine KI, die sie kennt",
  description: "In Entwicklung: die Finpath-App mit all deinen Verträgen, einer KI für Fragen zu Police und Bedingungen und deinem Berater, wenn es wichtig wird.",
};

export const portalHero: PageHeroContent = {
  eyebrow: "Finpath-App · in Entwicklung",
  title: "Alle deine Verträge.",
  highlight: "Und eine KI, die sie kennt.",
  text: "Wir bauen eine App, der du jede Frage zu deinen Versicherungen stellen kannst. Sie sucht die Antwort in deiner Police und in den Versicherungsbedingungen (AVB). Wird es wichtig, weiss dein Berater Bescheid.",
};

/** Fine print wherever the Kundenportal app appears (Fynn, 18.12.2026). */
export const portalStatusNote = "Die App ist in Entwicklung und kommt voraussichtlich 2027.";

/** Shown under every app mockup: names, contracts and answers are made up. */
export const appSampleNote = "Beispielansicht mit erfundenen Daten.";

export const appOverviewHead: SectionContent = {
  eyebrow: "Endlich Überblick",
  title: "Was habe ich, was kostet es, was läuft ab?",
  text: "Drei Fragen, auf die du künftig in der App eine Antwort hast, ohne Ordner und ohne Kundenhotline.",
};

export const appFeatures: Feature[] = [
  { icon: "FileStack", title: "Alle Verträge an einem Ort", text: "Krankenkasse, Haushalt, Auto, Rechtsschutz und Vorsorge, mit Prämie, Selbstbehalt und Ablauf." },
  { icon: "MessageCircle", title: "Frag in deinen Worten", text: "Du schreibst, was passiert ist oder was du wissen willst. Die passende Police findet die KI." },
  { icon: "Hourglass", title: "Fristen im Griff", text: "Die App erinnert dich, bevor eine Kündigungsfrist oder ein Vertrag abläuft." },
  { icon: "ShieldCheck", title: "Datenschutz nach DSG", text: "Wir bearbeiten deine Daten nach dem Schweizer Datenschutzgesetz. Details stehen in der Datenschutzerklärung." },
];

/** The contract list in the phone mockup (made-up sample data). */
export const appSampleContracts: { icon: Feature["icon"]; name: string; detail: string; price: string }[] = [
  { icon: "Stethoscope", name: "Krankenkasse", detail: "Franchise CHF 2’500", price: "412.–/Mt." },
  { icon: "Sofa", name: "Haushalt", detail: "Selbstbehalt CHF 200", price: "318.–/Jahr" },
  { icon: "Car", name: "Auto", detail: "Kündbar bis 30. September", price: "946.–/Jahr" },
  { icon: "PiggyBank", name: "Säule 3a", detail: "Läuft bis 2058", price: "300.–/Mt." },
];

export interface AppChat {
  title: string;
  text: string;
  question: string;
  answer: string;
  /** Where the answer comes from, or what happens next. */
  footer: { icon: Feature["icon"]; text: string };
  highlight?: boolean;
}

export const appChatsHead: SectionContent = {
  eyebrow: "So antwortet die KI",
  title: "Einfaches sofort. Wichtiges mit deinem Berater.",
  text: "Die KI zeigt dir, woher ihre Antwort stammt. Findet sie keine klare Stelle, sagt sie das und fragt deinen Berater.",
};

export const appChats: AppChat[] = [
  {
    title: "Die KI antwortet",
    text: "Bei Fragen, die in deinem Vertrag klar geregelt sind.",
    question: "Mein Velo wurde am Bahnhof gestohlen. Zahlt das meine Versicherung?",
    answer: "Ja. Diebstahl auswärts ist in deiner Hausratversicherung bis CHF 2’000 gedeckt. CHF 200 zahlst du selbst.",
    footer: { icon: "ScrollText", text: "Quelle: Police Seite 2, AVB Ziffer B4" },
  },
  {
    title: "Die KI antwortet und informiert",
    text: "Wenn sich in deinem Leben etwas ändert.",
    question: "Wir ziehen im Mai zusammen. Muss ich etwas melden?",
    answer: "Ja, deine neue Adresse. Vielleicht braucht ihr künftig nur noch eine Hausratversicherung. Das schaut dein Berater mit euch an.",
    footer: { icon: "UserRound", text: "Dein Berater ist informiert" },
    highlight: true,
  },
  {
    title: "Dein Berater übernimmt",
    text: "Bei Entscheiden mit Folgen, zum Beispiel einer Kündigung.",
    question: "Soll ich meine Zusatzversicherung kündigen?",
    answer: "Das entscheide ich nicht für dich. Nach einer Kündigung kann dich eine neue Kasse ablehnen. Bitte sprich zuerst mit deinem Berater.",
    footer: { icon: "Phone", text: "Rückruf angefragt, mit Zusammenfassung" },
  },
];

export const appRolesHead: SectionContent = {
  eyebrow: "KI und Mensch",
  title: "Die KI kennt die Verträge. Dein Berater kennt dich.",
};

export const appRoles: { title: string; icon: Feature["icon"]; points: string[] }[] = [
  { title: "Das macht die KI", icon: "Sparkles", points: ["Verträge und Bedingungen durchsuchen", "Fragen verständlich beantworten, mit Quelle", "An Fristen erinnern", "Deinen Berater informieren, wenn es wichtig ist"] },
  { title: "Das macht dein Berater", icon: "UserRound", points: ["Empfehlungen prüfen und dir erklären", "Vorsorge, Steuern und Eigenheim mit dir planen", "Im Schadenfall helfen", "Da sein, wenn du lieber mit einem Menschen sprichst"] },
];

/** Short version of the app on the home page. */
export const appTeaser = {
  head: {
    eyebrow: "Finpath-App · in Entwicklung",
    title: "Frag deine Versicherungen einfach selbst",
    text: "Alle Verträge in einer App und eine KI, die deine Policen und die Bedingungen dazu kennt. Wird es wichtig, weiss dein Berater Bescheid.",
  } satisfies SectionContent,
  cta: { label: "So wird die App", href: "/app" },
};

export const portalCta: CtaBannerContent = {
  title: "Starte heute mit dem Überblick.",
  text: "Im kostenlosen Erstgespräch schauen wir in 15 Minuten per Videocall, wo du stehst. Unverbindlich.",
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

export const promiseVideoTitle = "Finpath in 95 Sekunden";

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
