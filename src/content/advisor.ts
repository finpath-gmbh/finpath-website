/** Texts of the advisor (Berater) pages: /berater, /berater/warum, /berater/technologie, /berater/ueber-uns and /career. */
import { portalStatusNote } from "./customer-pages";
import { company, links } from "./company";
import type { PfaediProps } from "@/components/pfaedi/Pfaedi";
import { photos, systemImages } from "./images";
import type { PhotoStripItem } from "@/components/ui/PhotoStrip";
import type { CtaBannerContent, Feature, PageHeroContent, PageMeta, SectionContent, Stat, TitledText } from "./types";

/* ------------------------------------------------------------------ */
/* /berater                                                            */
/* ------------------------------------------------------------------ */

export const advisorHomeMeta: PageMeta = {
  title: "Karriere als Finanzberater/in",
  description: "Es braucht eine neue Generation von Beratern. Gehörst du dazu?",
};

export const advisorHero = {
  eyebrow: "Karriere bei Finpath · Start 2027",
  title: "Es braucht eine neue Generation von Beratern.",
  highlight: "Gehörst du dazu?",
  text: "Fixlohn plus Beteiligung bis zu 60 %, warme Leads statt Kaltakquise und eine KI, die dir knapp 80 % der Admin-Arbeit abnimmt. Bei uns berätst du – den Rest erledigen wir.",
  badges: ["Fixum + Beteiligung bis 60 %", "Homeoffice", "Eigene KI & Software"],
  primary: { label: "Jetzt bewerben", href: links.apply },
  secondary: { label: "Warum Finpath?", href: "/berater/warum" },
  image: { ...photos.team, alt: "Das Finpath-Team" },
  card: { label: "Dein Arbeitsplatz", status: "~80 % automatisiert" },
  figure: { value: ">90 %", label: "Abschlussquote – mit unter 2 % Storno" },
};

export const advisorStats: Stat[] = [
  { value: ">90 %", label: "Abschlussquote" },
  { value: "<2 %", label: "Stornoquote" },
  { value: "~80 %", label: "der Admin-Arbeit automatisiert" },
  { value: "6–8", label: "neue Berater gesucht für 2027" },
];

export const advisorFeaturesHead: SectionContent = {
  eyebrow: "Warum Finpath",
  title: "Du berätst. Den Rest erledigen wir.",
  text: "Wir sind ein eingespieltes Team mit klarem Fokus auf Wachstum – und dem Ziel, der führende Anbieter für digitale und nachhaltige Beratung in der Schweiz zu werden.",
};

export const advisorFeatures: Feature[] = [
  { icon: "Wallet", title: "Sicherheit + Leistung", text: "Monatliches Fixum, Bonus bei erreichtem Ziel und eine Beteiligung von bis zu 60 % an deinem Erfolg." },
  { icon: "Flame", title: "Warme Leads dazu", text: "Leads aus Partnern und eigenen Kampagnen ergänzen deinen Kundenstamm – keine Kaltakquise." },
  { icon: "Bot", title: "KI im Alltag", text: "Mails, WhatsApp, Protokolle und Anträge bereitet unsere Support-KI vor. Du gibst nur noch frei." },
  { icon: "MapPin", title: "Arbeiten von überall", text: "Homeoffice ab Start, Büro in Glattbrugg für den Austausch – früher oder später von überall." },
];

export const advisorHomePhotos: PhotoStripItem[] = [
  { image: photos.team, caption: "Unser Team – digital und trotzdem nah", pfaedi: { place: "floor-right", size: "h-[44%]", look: { pose: "jump", mood: "grin", scarf: "purple" } } },
  { image: photos.dev, caption: "Wir bauen unsere Software selbst", pfaedi: { place: "peek-bottom", size: "h-[70%]", look: { mood: "surprised", hat: "grey", look: "up" } } },
  { image: photos.audience, caption: "Weiterbildung & Events", pfaedi: { place: "floor-right", look: { pose: "think", hat: "grad", mood: "neutral" } } },
  { image: photos.office2, caption: "Büro in Glattbrugg", pfaedi: { place: "floor-left", look: { pose: "hold", prop: "coffee", mood: "happy", hat: "purple" } } },
  { image: photos.speaker, position: "50% 18%", caption: "Wissen teilen auf der Bühne", pfaedi: { place: "floor-right", look: { pose: "wave", prop: "megaphone", mood: "grin" } } },
];

export const advisorPaths: { title: string; text: string; href: string; pfaedi: PfaediProps }[] = [
  { title: "Warum Finpath", text: "Ehrlicher Vergleich mit Grossbrokern – und was du bei uns bekommst.", href: "/berater/warum", pfaedi: { pose: "point", mood: "grin", hat: "gold", look: "right" } },
  { title: "Unsere Technologie", text: "Finly, Advisely, Kundenportal und die Support-KI im Alltag.", href: "/berater/technologie", pfaedi: { pose: "hold", prop: "laptop", mood: "happy", hat: "purple" } },
  { title: "Offene Stellen", text: "Finanzberater/in und Junior Advisor – Start ab Februar 2027.", href: "/career", pfaedi: { pose: "wave", prop: "flag", mood: "grin", hat: "grey", scarf: "gold" } },
];

export const advisorPathsLinkLabel = "Ansehen";

/** Floating hashtags over the photo collage on /berater. */
export const hashtagCollage = {
  hashtags: ["#Arbeiten von Überall", "#Nachhaltige Beratung", "#Digitalisierung", "#Faire Entschädigung"],
  tiles: [
    { image: photos.stage, position: "object-[50%_30%]" },
    { image: photos.team, position: "object-[30%_50%]" },
    { image: systemImages.finly, position: "contain" },
    { image: photos.stage, position: "object-[95%_15%]" },
  ],
  primary: { label: "Offene Stellen ansehen", href: "/career" },
  secondary: { label: "Direkt bewerben", href: links.apply },
};

/* ------------------------------------------------------------------ */
/* /berater/warum                                                      */
/* ------------------------------------------------------------------ */

export const advisorWhyMeta: PageMeta = {
  title: "Warum Finpath – Karriere",
  description: "Ehrlicher Vergleich mit Grossbrokern und was du bei Finpath bekommst.",
};

export const advisorWhyHero: PageHeroContent = {
  eyebrow: "Warum Finpath",
  title: "Ehrlich gesagt:",
  highlight: "Das bekommst du bei uns.",
  text: "Beim reinen Lohn können wir die grossen Gesellschaften nicht ganz schlagen. Dafür bieten wir Dinge, die du dort nicht bekommst – und einen Lohn, der fair und transparent mit deiner Leistung wächst.",
};

export const comparison = {
  head: { eyebrow: "Vergleich", title: "Grossbroker vs. Finpath" } satisfies SectionContent,
  columns: { them: "Gesellschaft / Grossbroker", us: "Finpath" },
  rows: [
    { label: "Lohn", them: "hoch, oft über Einheitensysteme", us: "marktfähig: Fixum + Bonus + Beteiligung bis zu 60 %" },
    { label: "Arbeitsort", them: "Büro und Aussendienst", us: "Homeoffice – früher oder später von überall" },
    { label: "Technologie", them: "Standardsoftware vom Konzern", us: "eigene Systeme + KI, du redest mit" },
    { label: "Admin", them: "viel selbst erledigen", us: "~80 % automatisiert + Innendienst" },
    { label: "Kunden", them: "Kaltakquise, Termindruck", us: "Weiterempfehlungen + warme Leads dazu" },
    { label: "Hierarchie", them: "viele Stufen, lange Wege", us: "2 Stufen, direkte Kommunikation" },
    { label: "Perspektive", them: "ein Rad im Getriebe", us: "Teil des Aufbaus, Anteile möglich" },
  ],
};

export const advisorWhyCta: CtaBannerContent = {
  title: "Klingt nach dir?",
  text: "Schreib uns direkt – wir melden uns für ein erstes digitales Kennenlernen.",
  primary: { label: "Jetzt bewerben", href: links.apply },
  secondary: { label: "Offene Stellen", href: "/career" },
};

/* ------------------------------------------------------------------ */
/* /berater/technologie                                                */
/* ------------------------------------------------------------------ */

export const advisorTechMeta: PageMeta = {
  title: "Technologie – Karriere bei Finpath",
  description: "Finly, Advisely, Kundenportal und unsere Support-KI im Alltag.",
};

export const advisorTechHero: PageHeroContent = {
  eyebrow: "Technologie",
  title: "Knapp 80 % der Routine",
  highlight: "macht die Technik.",
  text: "Eigene Software plus KI: Die KI bereitet vor, du entscheidest. Jeder Schritt wird freigegeben und lückenlos dokumentiert.",
};

export const techBanner = { text: "Eigene Entwickler. Eigene Systeme. Für Berater gebaut.", imageAlt: "Entwicklung unserer eigenen Software" };

export const techTools = [
  { name: "Finly", tagline: "CRM & Analyse", text: "Über 100 Datenpunkte pro Kunde, Aufgaben, Dokumente, digitale Signatur und Rechnungen – alles an einem Ort.", image: systemImages.finly, link: { label: "Mehr über Finly", href: links.finly } },
  { name: "Advisely", tagline: "Beratungstool", text: "Finanzplanungen, Vergleiche und klare Empfehlungen in einem Bruchteil der üblichen Zeit.", image: systemImages.advisely },
  { name: "Kundenportal", tagline: "App für deine Kunden", text: "Deine Kunden sehen Policen, Dokumente und ihren Status auf dem Handy – und erreichen dich direkt.", image: systemImages.app, note: portalStatusNote },
];

export const supportAi = {
  head: {
    eyebrow: "Finpath Support-KI",
    title: "Deine Assistenz, die nie Feierabend hat",
    text: "Unsere zentrale KI arbeitet für das ganze Team in Mail, WhatsApp und Finly – immer mit deiner Freigabe.",
  } satisfies SectionContent,
  steps: [
    { icon: "MessageSquareText", title: "Nachricht kommt rein", text: "Die KI fasst zusammen und macht einen Antwortvorschlag." },
    { icon: "ClipboardCheck", title: "Du gibst frei", text: "Die KI antwortet in deinem Namen und protokolliert in Finly." },
    { icon: "FileCheck2", title: "Antrag unterschrieben", text: "Erfassung in Finly und Aufgabe für den Innendienst – automatisch." },
    { icon: "Bot", title: "Police da", text: "Status «Policiert», Kunde wird informiert. Fertig." },
  ] satisfies Feature[],
};

/** Internal estimate of admin hours per advisor and week. */
export const timeSavings = {
  eyebrow: "Zeitersparnis",
  title: (hoursSaved: number) => `~${hoursSaved} Stunden mehr pro Woche für Beratung`,
  /** Bars are drawn relative to this many hours. */
  scaleHours: 6,
  text: "Interne Schätzung der Admin-Zeit pro Berater und Woche: klassisch bei einem Broker vs. bei Finpath.",
  legend: { before: "Klassisch", after: "Finpath" },
  rows: [
    { task: "E-Mails lesen, beantworten, weiterleiten", before: 6, after: 1 },
    { task: "WhatsApp & Kundenkommunikation inkl. Protokoll", before: 6, after: 1.5 },
    { task: "Offerten, Vergleiche, Analysen vorbereiten", before: 5, after: 1.5 },
    { task: "Protokolle, Aufgaben, Terminierung", before: 4, after: 0.5 },
    { task: "Anträge erfassen, Policierung", before: 4, after: 1 },
    { task: "Lead-Vorqualifizierung & Termine", before: 3, after: 0.5 },
    { task: "Kündigungen, Briefe, Willensäusserungen", before: 2, after: 0.25 },
    { task: "Rechnungen & Abo-Verwaltung", before: 1.5, after: 0.25 },
  ],
};

export const advisorTechCta: CtaBannerContent = {
  title: "Du arbeitest gerne mit neuer Technologie?",
  text: "Dann wirst du dich bei uns sofort zuhause fühlen – und deine Ideen werden umgesetzt.",
  primary: { label: "Offene Stellen", href: "/career" },
};

/* ------------------------------------------------------------------ */
/* /berater/ueber-uns                                                  */
/* ------------------------------------------------------------------ */

export const advisorAboutMeta: PageMeta = {
  title: "Über uns – Karriere bei Finpath",
  description: "Ein modernes Modell für Beraterinnen und Berater.",
};

export const advisorAboutHero: PageHeroContent = {
  eyebrow: "Über uns · für Berater",
  title: "Ein modernes Modell für",
  highlight: "moderne Berater.",
  text: "Statt klassischem Strukturvertrieb setzen wir auf ein schlankes Franchise-Modell: wenige Stufen, maximale Eigenbeteiligung und eine Zentrale, die dir Technologie, Verträge, Marketing und Innendienst bereitstellt.",
};

export const advisorVideoTitle = "Film ansehen: Finanzberatung neu gedacht";

export const advisorBenefits = {
  title: "Deine 5 grössten Vorteile",
  items: [
    { title: "Faire Entschädigung", text: "Fixum, Bonus und Beteiligung bis zu 60 % – ohne Einheitensystem, abgerechnet jeden Monat." },
    { title: "Knapp 80 % weniger Admin", text: "Finly, Advisely und unsere Support-KI erledigen die Routine. Du hast ~25 Stunden mehr pro Woche für Kunden." },
    { title: "Warme Leads", text: "Mehr vorqualifizierte Leads, als unser Team heute bearbeiten kann – als Ergänzung zu deinem Stamm." },
    { title: "Freiheit", text: "Homeoffice, flexible Zeiten und die Perspektive, früher oder später von überall zu arbeiten." },
    { title: "Teil von etwas Grossem", text: "Die Basis steht. Wer früh einsteigt, wächst mit – bis zu Teamleitung, Partnerschaft oder eigenem Franchise." },
  ] satisfies TitledText[],
};

export const advisorTeamSection = {
  head: {
    eyebrow: "Team",
    title: "Ein eingespieltes Team, das zusammensteht",
    text: "Alle Berater sind dipl. Finanzberater IAF, teils mit Finanzplaner-Ausbildung. Wer Hilfe braucht, bekommt sie – vom Kundenfall bis zur Technik.",
  } satisfies SectionContent,
  expertsTitle: "Experten im Netzwerk",
};

export const advisorAboutCta: CtaBannerContent = {
  title: "Wir bauen für 2027 aus – 6 bis 8 neue Berater.",
  text: "Wer früh einsteigt, gestaltet die nächste Phase von Finpath aktiv mit: bis zu Teamleitung, Partnerschaft oder eigenem Franchise.",
  primary: { label: "Offene Stellen", href: "/career" },
  secondary: { label: "Technologie", href: "/berater/technologie" },
};

/* ------------------------------------------------------------------ */
/* /career                                                             */
/* ------------------------------------------------------------------ */

export const careerMeta: PageMeta = {
  title: "Offene Stellen",
  description: "Werde Finanzberater/in bei Finpath: Fixum, Beteiligung bis 60 %, Homeoffice und eigene Software.",
};

export const careerHero: PageHeroContent = {
  eyebrow: "Offene Stellen",
  title: "Finanzberatung neu gedacht:",
  highlight: "100 % digital, 100 % nachhaltig.",
  text: "Genug von Provisionsdruck, Kaltakquise und Papierbergen? Bei uns stehst du als Berater im Zentrum – mit Fixum, warmen Leads und einem Team, das dir den Rücken freihält.",
};

export const careerPhotos: PhotoStripItem[] = [
  { image: photos.speaker, position: "50% 18%", caption: "Weiterbildung und Auftritte inklusive", pfaedi: { place: "floor-right", size: "h-[44%]", look: { pose: "wave", prop: "trophy", mood: "grin", scarf: "purple" } } },
  { image: photos.dev, caption: "Deine Ideen werden umgesetzt", pfaedi: { place: "peek-bottom", size: "h-[70%]", look: { mood: "happy", hat: "purple", look: "up" } } },
  { image: photos.office2, caption: "Büro in Glattbrugg – oder Homeoffice", pfaedi: { place: "floor-left", look: { pose: "hold", prop: "plant", mood: "happy" } } },
  { image: photos.team, caption: "Ein Team, das dir den Rücken freihält", pfaedi: { place: "floor-right", look: { pose: "hips", mood: "grin", scarf: "gold" } } },
  { image: photos.laptop, caption: "Moderne Tools ab Tag 1", pfaedi: { place: "floor-left", look: { pose: "hold", prop: "laptop", mood: "happy", hat: "grey" } } },
];

export interface Job {
  title: string;
  workload: string;
  location: string;
  start: string;
  tasks: string[];
  profile: string[];
}

export const jobs: Job[] = [
  {
    title: "Finanzberater/in (VBV)",
    workload: "80–100 %",
    location: "Glattbrugg / Homeoffice",
    start: "Start ab Februar 2027",
    tasks: ["Ganzheitliche Beratung deiner Kundinnen und Kunden – 100 % digital", "Ausbau deines Kundenstamms über Empfehlungen und warme Leads", "Enge Zusammenarbeit mit Innendienst, Experten und unserer KI"],
    profile: ["VBV-Diplom oder vergleichbare Ausbildung (IAF ein Plus)", "Mindestens ca. 1 Jahr Beratungserfahrung", "Nachhaltiges Mindset: loyale Kunden statt schneller Abschlüsse", "Ordentlich Ehrgeiz und Unternehmergeist"],
  },
  {
    title: "Junior Advisor (VBV)",
    workload: "80–100 %",
    location: "Glattbrugg / Homeoffice",
    start: "Start nach Vereinbarung",
    tasks: ["Einstieg mit Fokus auf Lebens- oder Sachthemen", "Beratung mit Unterstützung deines Teamleiters", "Strukturiertes Onboarding und Bootcamp"],
    profile: ["VBV-Diplom (oder kurz vor Abschluss)", "Freude an digitaler Beratung", "Lernbereitschaft und Ehrgeiz"],
  },
];

export const jobLabels = { tasks: "Deine Aufgaben", profile: "Das bringst du mit", apply: { label: "Jetzt bewerben", href: links.apply } };

export const jobBenefits = {
  head: { eyebrow: "Benefits", title: "Was wir dir garantieren" } satisfies SectionContent,
  items: [
    "Fixum + Beteiligung bis 60 %", "Warme Leads gratis dazu", "Persönlicher Innendienst", "Support-KI & eigene Software",
    "Homeoffice", "Vollständige digitale Ausrüstung", "Beteiligung an Weiterbildung", "Teamevents alle drei Monate",
  ],
};

export const applySteps = {
  head: { eyebrow: "Dein Weg zu uns", title: "In drei Schritten zum Start" } satisfies SectionContent,
  steps: [
    { title: "Kennenlernen", text: `Kurzes digitales Gespräch – über LinkedIn oder per Mail an ${company.email}.` },
    { title: "Zweite Runde", text: "Wenn Chemie und Werte passen, triffst du das Partner-Team." },
    { title: "Bootcamp", text: "1–3 Monate: Wir zeigen dir Schritt für Schritt, wie du digital und mit KI arbeitest." },
  ] satisfies TitledText[],
  cta: { label: "Bewerbung senden", href: links.apply },
  alternative: "oder schreib uns an",
};
