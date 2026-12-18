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
    title: "Eigene Technologie – damit du mehr Beratung und weniger Papier bekommst",
    text: "Wir arbeiten nicht mit Excel und Ordnern, sondern mit eigener Software und KI. So sehen unsere Systeme aus:",
  } satisfies SectionContent,
  systems: [
    { key: "finly", name: "Finly", tagline: "Dein digitales Dossier", text: "Unser eigenes System: alle Verträge, Dokumente und Aufgaben an einem Ort. Unterschreiben kannst du digital – ganz ohne Papier.", points: ["100+ Datenpunkte pro Person", "Digitale Signatur", "Lückenloses Protokoll jeder Anfrage"] },
    { key: "advisely", name: "Advisely", tagline: "Interaktive Beratung", text: "Statt 40 Seiten PDF zeigen wir dir deine Finanzen interaktiv: Vorsorge, Steuern und Vergleiche verständlich auf einen Blick.", points: ["Vergleiche live im Gespräch", "Klare Empfehlungen", "Bericht jederzeit abrufbar"] },
    { key: "app", name: "Kundenportal", tagline: "Alles auf dem Handy", text: "Deine Versicherungsübersicht, dein Status und was als Nächstes ansteht – immer dabei.", points: ["Versicherungsübersicht", "Erinnerungen vor Fristen", "Direkter Draht zu deinem Berater"], note: portalStatusNote },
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
  "Liechtenstein Life", "Elipse Life", "CSS", "Helsana", "SWICA", "Sympany", "Visana", "Concordia", "ÖKK", "Groupe Mutuel",
  "Emmental", "Smile", "Dextra", "Protekta", "Everon", "neon", "Interactive Brokers",
];
