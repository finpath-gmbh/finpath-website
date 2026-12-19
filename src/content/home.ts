/** Texts of the customer home page (/). */
import { customerCount, links } from "./company";
import { photos } from "./images";
import type { PhotoStripItem } from "@/components/ui/PhotoStrip";
import type { CtaBannerContent, Feature, PageMeta, SectionContent, Stat } from "./types";

export const homeMeta: PageMeta = {
  title: "Finpath – Unabhängige Finanzberatung, 100 % digital",
  description:
    "Versicherungen, Vorsorge, Steuern, Eigenheim und Vermögen: Finpath bringt deine Finanzen in Ordnung und bleibt danach an deiner Seite.",
};

export const homeHero = {
  eyebrow: "Unabhängige Finanzberatung · 100 % digital",
  title: "Ein letztes Mal über Finanzen sprechen –",
  highlight: "aber richtig.",
  text: "Versicherungen, Vorsorge, Steuern, Eigenheim und Vermögen: Wir bringen deine Finanzen in Ordnung und bleiben danach an deiner Seite. Ein Ansprechpartner, ein Plan, ein Leben lang.",
  badges: ["Mit Erfolgsgarantie", "100 % digital", "Expertengeprüft"],
  primary: { label: "Kostenloses Erstgespräch buchen", href: links.booking },
  primaryNote: "15 Minuten per Videocall · kostenlos und unverbindlich",
  secondary: { label: "Leistungen ansehen", href: "/services" },
  referral: { label: "Schon Kunde? Empfiehl uns weiter", href: links.referral },
  image: { ...photos.stage, alt: "Finpath auf der Bühne" },
  card: { label: "Deine Übersicht in Finly", status: "Alles geprüft" },
  figure: { value: customerCount.value, label: "Kundinnen und Kunden – 95 % davon rein digital betreut, egal wo auf der Welt" },
};

export const homeStats: Stat[] = [
  { value: customerCount.value, label: "Kundinnen und Kunden" },
  { value: "20+", label: "Partner in der ganzen Schweiz" },
  { value: "100 %", label: "digital – von überall" },
  { value: "1", label: "Ansprechpartner, ein Leben lang" },
];

export const homeFeaturesHead: SectionContent = {
  eyebrow: "Bekomme deine Finanzen in den Griff",
  title: "Wir prüfen alles – und begleiten dich Schritt für Schritt",
};

export const homeFeatures: Feature[] = [
  { icon: "RefreshCw", title: "Lebenslange Prüfung", text: "Eine Analyse – danach prüfen wir laufend und erinnern dich rechtzeitig an jeden nötigen Schritt." },
  { icon: "Globe", title: "Zeit- & ortsunabhängig", text: "Beratung per Video, Chat und digitaler Unterschrift. Wann und wo es dir passt." },
  { icon: "LayoutGrid", title: "Keine Bereiche off-limit", text: "Von der ersten Anlage bis zur letzten Zusatzversicherung: Wir schauen uns alles an." },
  { icon: "HeartHandshake", title: "Kalkuliert und doch menschlich", text: "Ein ernstes Thema – mit einem persönlichen Gegenüber, das zuhört und Klartext spricht." },
];

export const partnersMarqueeText = "Täglich im Austausch mit über 20 Partnern in der ganzen Schweiz";

export const homeWhy = {
  head: { eyebrow: "Warum Finpath?", title: "Ein Ansprechpartner. Alle Themen. Ein Leben lang." } satisfies SectionContent,
  items: [
    { icon: "UserRound", title: "Dein Personal Assistant", text: "Ein persönlicher Berater, der dich und deine Situation kennt – und erreichbar bleibt." },
    { icon: "BadgePercent", title: "Beste Konditionen", text: "Wir vergleichen über 20 Partner und empfehlen das passende Produkt zum richtigen Zeitpunkt – ohne Pauschalverkauf." },
    { icon: "ShieldCheck", title: "Sorgenfreiheit", text: "Eine Lösung für jedes Szenario und einen Sparplan für jedes Ziel. Damit du nicht mehr daran denken musst." },
  ] satisfies Feature[],
  allServicesLabel: "Alle 18 Leistungen →",
};

export const homePeople = {
  head: {
    eyebrow: "Echte Menschen, echte Beratung",
    title: "Digital – aber nie anonym.",
    text: "Hinter jeder Analyse steht ein persönlicher Ansprechpartner aus unserem Team in Glattbrugg.",
  } satisfies SectionContent,
  photos: [
    { image: photos.talk, caption: "Beratung auf Augenhöhe", pfaedi: { place: "floor-right", size: "h-[42%]", look: { pose: "hold", prop: "chart", mood: "happy", scarf: "purple" } } },
    { image: photos.speaker, position: "50% 18%", caption: "Money Masterclass live", pfaedi: { place: "peek-bottom", size: "h-[70%]", look: { mood: "happy", hat: "purple", look: "up" } } },
    { image: photos.office, caption: "Unser Büro in Glattbrugg", pfaedi: { place: "floor-left", look: { pose: "hello", mood: "happy", scarf: "gold" } } },
    { image: photos.team, caption: "Das Finpath-Team", pfaedi: { place: "floor-right", look: { pose: "selfie", prop: "phone", mood: "wink", hat: "grey" } } },
    { image: photos.laptop, caption: "100 % digital beraten", pfaedi: { place: "floor-left", look: { pose: "hold", prop: "laptop", mood: "happy", hat: "purple" } } },
  ] satisfies PhotoStripItem[],
};

export const plansSection = {
  head: {
    eyebrow: "Abos 2027",
    title: "Laufende Betreuung zum fairen Fixpreis",
    text: "Kein Provisionsdruck: Mit einem Abo sind wir das ganze Jahr für dich da. Familienabos gelten für dich, deine Partnerin oder deinen Partner und eure Kinder.",
  } satisfies SectionContent,
  note: "Preise 2027, monatlich verrechnet. Bestehende Abos verwaltest du im Kundenportal.",
};

export interface Plan {
  name: string;
  /** CHF per month */
  priceSingle: number;
  /** CHF per month */
  priceFamily: number;
  highlight?: boolean;
  features: string[];
}

export const plans: Plan[] = [
  { name: "Bronze", priceSingle: 10, priceFamily: 15, features: ["Erstkonzept deiner Produkte & Vertragsadministration", "1 Jahresgespräch inklusive", "Sichere Verwaltung deiner Daten"] },
  { name: "Silber", priceSingle: 16, priceFamily: 24, highlight: true, features: ["Alles aus Bronze", "Unlimitierte Anfragen", "Regelmässige Checks & Reminder"] },
  { name: "Gold", priceSingle: 29, priceFamily: 43.5, features: ["Alles aus Silber", "Steuererklärung inklusive", "10–20 % Rabatt bei unseren Experten"] },
];

export const referralSection = {
  eyebrow: "Weiterempfehlen",
  title: "Zufrieden mit uns? Sag es weiter.",
  text: "Kennst du jemanden, der seine Finanzen endlich in den Griff bekommen will? Mit wenigen Klicks empfiehlst du uns weiter.",
  cta: { label: "Finpath weiterempfehlen", href: links.referral },
};

export const blogTeaserHead: SectionContent = { eyebrow: "Wissen", title: "Finanzwissen, kurz und verständlich" };

export const homeCta: CtaBannerContent = {
  title: "Hol dir die Kontrolle über deine Finanzen.",
  text: "Starte mit einem kostenlosen und unverbindlichen Erstgespräch: 15 Minuten per Videocall.",
  primary: { label: "Erstgespräch buchen", href: links.booking },
  secondary: { label: "Kontakt", href: "/contact" },
};
