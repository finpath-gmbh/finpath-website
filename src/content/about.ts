/** Texts of /about (Über uns, for customers). */
import { company, customerCount } from "./company";
import { photos, pfaediScenes } from "./images";
import type { PfaediProps } from "@/components/pfaedi/Pfaedi";
import type { PhotoStripItem } from "@/components/ui/PhotoStrip";
import type { CtaBannerContent, Feature, PageHeroContent, PageMeta, SectionContent } from "./types";

export const aboutMeta: PageMeta = {
  title: "Über uns",
  description: "Finpath ist ein unabhängiges Schweizer Beratungsunternehmen aus Glattbrugg. Lerne unser Team kennen.",
};

export const aboutHero: PageHeroContent = {
  eyebrow: "Über uns",
  title: "Wir machen Finanzberatung",
  highlight: "so, wie sie sein sollte.",
  text: `Finpath ist ein unabhängiges Schweizer Beratungsunternehmen aus Glattbrugg. Über ${customerCount.value.replace("+", "")} Kundinnen und Kunden vertrauen uns – die meisten davon haben wir nie persönlich getroffen.`,
};

export const aboutVideoTitle = "Finpath in 80 Sekunden";

export const mission = {
  title: "Unsere Mission",
  text: "Gute Finanzberatung für alle zugänglich machen: unabhängig, digital und auf lange Beziehungen ausgerichtet statt auf schnelle Abschlüsse.",
  points: [
    { icon: "ShieldCheck", title: "Unabhängig", text: "Kein Produktgeber im Rücken – wir vergleichen über 20 Partner." },
    { icon: "Sparkles", title: "Expertengeprüft", text: "Jeder Fall wird intern geprüft, bei Spezialthemen ziehen wir Experten bei." },
    { icon: "Users", title: "Ein Team", text: "Berater, Innendienst und Experten arbeiten eng zusammen – für dich." },
  ] satisfies Feature[],
};

export const aboutPhotos: PhotoStripItem[] = [
  { image: photos.talk, caption: "Wissen teilen – an Workshops und Events", pfaedi: { place: "floor-right", size: "h-[44%]", look: { pose: "wave", prop: "megaphone", mood: "grin", scarf: "purple" } } },
  { image: photos.office, caption: "Unser Büro in Glattbrugg", pfaedi: { place: "floor-left", look: { pose: "hold", prop: "coffee", mood: "happy", hat: "purple" } } },
  { image: photos.laptop, caption: "Eigene Software, eigenes Team", pfaedi: { place: "peek-bottom", size: "h-[70%]", look: { mood: "surprised", look: "up" } } },
  { image: photos.audience, caption: "Finanzwissen für alle", pfaedi: { place: "floor-right", look: { pose: "think", hat: "grad", mood: "neutral", look: "left" } } },
  { image: photos.team, caption: "Teamarbeit statt Einzelkampf", pfaedi: { place: "floor-left", look: { pose: "cheer", mood: "grin", scarf: "gold" } } },
];

export const teamSection = { head: { eyebrow: "Team", title: "Die Menschen hinter Finpath" } satisfies SectionContent, expertsTitle: "Unsere Experten" };

export const pfaediSection = {
  head: {
    eyebrow: "Die Pfädis",
    title: "Klein, rund und immer auf dem richtigen Pfad.",
    text: "Die Pfädis sind unsere Maskottchen. Sie begleiten dich durch jedes Finanzthema – von der Krankenkasse bis zum Eigenheim.",
  } satisfies SectionContent,
  scenes: [
    { image: pfaediScenes.stopp, alt: "Pfädi hält Geldscheine fest, die zum Fenster hinausfliegen", caption: "Stopp, kein Steuergeld verschenken" },
    { image: pfaediScenes.laptop, alt: "Pfädi mit Barett und Schal am Laptop", caption: "Säule 3a in fünf Minuten geprüft" },
    { image: pfaediScenes.sparen, alt: "Pfädi wirft eine Münze ins Sparglas", caption: "CHF 200 im Monat sparen" },
  ],
  crew: [
    { title: "Die Vorsorgerin", text: "Denkt heute an morgen.", look: { pose: "hold", prop: "coin", mood: "happy" } },
    { title: "Der Beschützer", text: "Versicherungen ohne Lücken.", look: { pose: "wave", prop: "shield", hat: "purple", mood: "grin" } },
    { title: "Die Detektivin", text: "Findet jede Sparmöglichkeit.", look: { pose: "point", prop: "magnifier", mood: "surprised", look: "right" } },
    { title: "Der Hausbauer", text: "Begleitet dich ins Eigenheim.", look: { pose: "cheer", prop: "house", hat: "grey", mood: "happy" } },
    { title: "Die Digitale", text: "Alles in Finly – immer dabei.", look: { pose: "hold", prop: "laptop", hat: "purple", mood: "happy" } },
    { title: "Der Kluge", text: "Erklärt Finanzen verständlich.", look: { pose: "think", hat: "grad", mood: "neutral", look: "up" } },
    { title: "Die Schadenhelferin", text: "Wenn es regnet, ist sie da.", look: { pose: "wave", prop: "umbrella", mood: "wink" } },
    { title: "Der Herzliche", text: "Ein Ansprechpartner, ein Leben lang.", look: { pose: "hold", prop: "heart", hat: "white", mood: "grin" } },
    { title: "Die Sparerin", text: "Jeder Franken zählt.", look: { pose: "hold", prop: "piggy", mood: "happy", scarf: "purple" } },
    { title: "Der Schweizer", text: "Unabhängig und von hier.", look: { pose: "wave", prop: "flag", mood: "grin", scarf: "gold" } },
    { title: "Die Analystin", text: "Zahlen, die du verstehst.", look: { pose: "hold", prop: "chart", hat: "purple", mood: "happy" } },
    { title: "Der Sprinter", text: "Schnell da, wenn es pressiert.", look: { pose: "run", mood: "grin", hat: "grey", scarf: "purple" } },
    { title: "Die Gewinnerin", text: "Beste Konditionen für dich.", look: { pose: "jump", prop: "trophy", mood: "grin", scarf: "gold" } },
    { title: "Der Selfie-Profi", text: "100 % digital, von überall.", look: { pose: "selfie", prop: "phone", mood: "wink", hat: "purple" } },
    { title: "Die Gärtnerin", text: "Lässt dein Vermögen wachsen.", look: { pose: "hold", prop: "plant", mood: "happy", hat: "white", scarf: "purple" } },
    { title: "Der Autofahrer", text: "Gut versichert unterwegs.", look: { pose: "hold", prop: "car", mood: "happy", scarf: "gold" } },
  ] satisfies { title: string; text: string; look: PfaediProps }[],
};

export const partnersSectionHead: SectionContent = { eyebrow: "Partner", title: "Täglich im Austausch mit über 20 Partnern" };

export const aboutCta: CtaBannerContent = {
  title: "Lust, selbst Teil von Finpath zu werden?",
  text: "Wir suchen Beraterinnen und Berater, die Finanzberatung neu denken wollen.",
  primary: { label: "Zur Karriere-Seite", href: "/berater" },
  secondary: { label: "Kontakt aufnehmen", href: `mailto:${company.email}` },
};
