/** How Finpath works: Money Masterclass, our own systems and partners. Used on several pages. */
import { portalStatusNote } from "./customer-pages";
import { links } from "./company";
import { charts, systemImages } from "./images";
import type { Feature, ImageAsset, SectionContent, TitledText } from "./types";

export type SystemKey = keyof typeof systemImages;

export const masterclass = {
  head: {
    eyebrow: "Money Masterclass",
    title: "Deine Finanzen in 180 Minuten auf Kurs",
    text: "Vier Schritte – und du weisst genau, wo du stehst und was zu tun ist. Bei jedem Schritt siehst du, mit welchem unserer Systeme wir arbeiten.",
  } satisfies SectionContent,
  cta: { label: "Jetzt starten", href: links.booking },
  steps: [
    { step: "01", title: "Analyse", duration: "ca. 90 Min.", text: "Wir erfassen gemeinsam deinen Ist-Stand und deine Wünsche – digital und in Ruhe.", system: "Finly", systemText: "Über 100 Datenpunkte pro Person – sicher an einem Ort statt in Ordnern.", visual: "finly" },
    { step: "02", title: "Auswertung", duration: "im Hintergrund", text: "Unser Team erstellt einen vollständigen Bericht mit allen Verbesserungen für dich.", system: "Finly + KI", systemText: "Vorsorgelücke, Steuern, Versicherungen: Alles wird automatisch durchgerechnet und von uns geprüft.", visual: "charts" },
    { step: "03", title: "Beratung", duration: "ca. 90 Min.", text: "Wir erklären dir jede Empfehlung verständlich. Du entscheidest, was umgesetzt wird.", system: "Advisely", systemText: "Interaktive Beratung statt statischer PDFs – du siehst live, was jede Entscheidung bewirkt.", visual: "advisely" },
    { step: "04", title: "Betreuung", duration: "lebenslang", text: "Ein Ansprechpartner für alles – wir melden uns, bevor etwas fällig wird.", system: "Kundenportal", systemText: "Deine Versicherungen, Dokumente und dein Status jederzeit auf dem Handy.", systemNote: portalStatusNote, visual: "app" },
  ] satisfies MasterclassStep[],
};

export interface MasterclassStep {
  step: string;
  title: string;
  duration: string;
  text: string;
  system: string;
  systemText: string;
  /** Fine print, shown small with an asterisk. */
  systemNote?: string;
  visual: "finly" | "charts" | "advisely" | "app";
}

/** Images per Masterclass step. */
export const masterclassVisuals = {
  finly: [{ ...systemImages.finly, alt: "Finly – unser Kundensystem" }],
  advisely: [{ ...systemImages.adviselyMac, alt: "Advisely – interaktive Beratung" }],
  app: [{ ...systemImages.app, alt: "Kundenportal von Finpath auf dem Handy" }],
  charts: [
    { ...charts.vorsorge, alt: "Auswertung: Vorsorgelücke in der Pension" },
    { ...charts.saeulen, alt: "Auswertung: Das 3-Säulen-System" },
    { ...charts.zins, alt: "Auswertung: Zinseszinseffekt" },
  ],
} satisfies Record<MasterclassStep["visual"], (ImageAsset & { alt: string })[]>;

/** Our systems, explained for customers. */
export const systemsSection = {
  head: {
    eyebrow: "Unsere Systeme",
    title: "Eigene Technologie – damit du den Überblick behältst",
    text: "Wir arbeiten nicht mit Excel und Ordnern, sondern mit eigener Software und KI. So sehen unsere Systeme aus:",
  } satisfies SectionContent,
  systems: [
    { key: "finly", name: "Finly", tagline: "Dein digitales Dossier", text: "Unser eigenes System: alle Verträge, Dokumente und Aufgaben an einem Ort. Unterschreiben kannst du digital – ganz ohne Papier.", points: ["100+ Datenpunkte pro Person", "Digitale Signatur", "Lückenloses Protokoll jeder Anfrage"] },
    { key: "advisely", name: "Advisely", tagline: "Interaktive Beratung", text: "Statt 40 Seiten PDF zeigen wir dir deine Finanzen interaktiv: Vorsorge, Steuern und Vergleiche verständlich auf einen Blick.", points: ["Vergleiche live im Gespräch", "Klare Empfehlungen", "Bericht jederzeit abrufbar"] },
    { key: "app", name: "Kundenportal", tagline: "Alles auf dem Handy", text: "Alle Verträge in einer App und eine KI, die deine Fragen dazu beantwortet. Wird es wichtig, weiss dein Berater Bescheid.", points: ["Alle Verträge und Fristen", "Antworten aus Police und AVB, mit Quelle", "Direkter Draht zu deinem Berater"], note: portalStatusNote },
  ] satisfies { key: SystemKey; name: string; tagline: string; text: string; points: string[]; note?: string }[],
  notes: [
    { title: "Deine Daten sind geschützt", text: "Bearbeitet nach Schweizer Datenschutzgesetz auf Servern in der Schweiz und der EU, mit digitaler Signatur und klaren Freigaben. Details in der Datenschutzerklärung." },
    { title: "KI bereitet vor – Menschen entscheiden", text: "Die Technik spart Zeit. Jede Empfehlung prüft und erklärt dir dein persönlicher Berater." },
  ] satisfies TitledText[],
};

export const digitalSection = {
  head: { eyebrow: "Nachhaltig & digital", title: "Beratung, die bleibt – statt Verkauf, der vorbeigeht." } satisfies SectionContent,
  imageAlt: "Finly – unser eigenes CRM und Analysetool",
  points: [
    { icon: "Leaf", title: "Nachhaltig statt Abschlussdruck", text: "Faire Abos statt versteckter Provisionen. Wir verdienen dann, wenn du langfristig zufrieden bist." },
    { icon: "Cpu", title: "Eigene Technologie", text: "Mit Finly, Advisely und KI-Unterstützung arbeiten wir schneller, genauer und papierlos." },
    { icon: "Lock", title: "Deine Daten sind geschützt", text: "Datenschutz nach Schweizer DSG, Server in der Schweiz und der EU, digitale Signatur und klare Prozesse für jeden Schritt." },
  ] satisfies Feature[],
};

export const partners = [
  "Allianz", "AXA", "Baloise", "Die Mobiliar", "Helvetia", "Zurich", "Generali", "Vaudoise", "PAX", "Swiss Life",
  "Liechtenstein Life", "elipsLife", "CSS", "Helsana", "SWICA", "Sympany", "Visana", "Concordia", "ÖKK", "Groupe Mutuel",
  "Emmental", "Smile", "Dextra", "Protekta", "Everon", "neon", "Interactive Brokers",
];

export interface PartnerLogo extends ImageAsset {
  name: string;
  /** The logo only works with its inner contrast (white on a filled shape), so it is not turned into one flat colour. */
  keepContrast?: boolean;
}

const partnerLogo = (name: string, file: string, width: number, height: number, keepContrast = false): PartnerLogo => ({
  name,
  src: `/images/partners/${file}`,
  width,
  height,
  keepContrast,
});

/**
 * Logos for the band on the home page. Taken from the partners' own websites,
 * only trimmed to their edges; the grey look is pure CSS. No logo for Baloise: the brand became Helvetia in 2026.
 */
export const partnerLogos: PartnerLogo[] = [
  partnerLogo("neon", "neon.svg", 44, 42),
  partnerLogo("Everon", "everon.svg", 145, 17),
  partnerLogo("Interactive Brokers", "interactive-brokers.svg", 131, 19),
  partnerLogo("Die Mobiliar", "mobiliar.svg", 127, 20),
  partnerLogo("Allianz", "allianz.svg", 100, 25),
  partnerLogo("AXA", "axa.svg", 42, 42, true),
  partnerLogo("Helvetia", "helvetia.svg", 115, 22),
  partnerLogo("Zurich", "zurich.png", 61, 41),
  partnerLogo("Maklerzentrum", "maklerzentrum.png", 189, 33, true),
  partnerLogo("Howden", "howden.svg", 109, 23),
  partnerLogo("Generali", "generali.svg", 52, 42),
  partnerLogo("Vaudoise", "vaudoise.svg", 91, 27),
  partnerLogo("PAX", "pax.svg", 89, 28),
  partnerLogo("Swiss Life", "swiss-life.svg", 100, 25, true),
  partnerLogo("Liechtenstein Life", "liechtenstein-life.svg", 116, 22),
  partnerLogo("elipsLife", "elips-life.svg", 92, 27),
  partnerLogo("CSS", "css.svg", 77, 32),
  partnerLogo("Helsana", "helsana.svg", 115, 22),
  partnerLogo("SWICA", "swica.svg", 107, 23),
  partnerLogo("Sympany", "sympany.svg", 86, 29),
  partnerLogo("Visana", "visana.svg", 92, 27),
  partnerLogo("Concordia", "concordia.svg", 104, 24),
  partnerLogo("ÖKK", "oekk.svg", 84, 30),
  partnerLogo("Groupe Mutuel", "groupe-mutuel.svg", 128, 20),
  partnerLogo("Emmental", "emmental.svg", 83, 30),
  partnerLogo("Smile", "smile.svg", 75, 33),
  partnerLogo("Dextra", "dextra.svg", 100, 25),
  partnerLogo("Protekta", "protekta.svg", 109, 23),
];
