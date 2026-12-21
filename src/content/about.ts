/** Texts of /about (Über uns, for customers). */
import { company, customerCount } from "./company";
import { photos } from "./images";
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
  text: `Finpath ist ein unabhängiges Schweizer Beratungsunternehmen aus Glattbrugg. Über ${customerCount.value.replace("+", "")} Kundinnen und Kunden vertrauen uns – 95 % davon betreuen wir rein digital, egal wo auf der Welt sie gerade sind.`,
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
    text: "Die Pfädis zeigen, wofür wir stehen: Bei uns kommt kein Finanzbereich zu kurz – von der Krankenkasse bis zum Eigenheim.",
  } satisfies SectionContent,
  crew: [
    { title: "Die Vorsorgerin", text: "Denkt heute an morgen.", look: { pose: "hold", prop: "coin", mood: "happy", trait: "ponytail" } },
    { title: "Der Beschützer", text: "Versicherungen ohne Lücken.", look: { pose: "wave", prop: "shield", hat: "purple", mood: "grin", trait: "beard" } },
    { title: "Die Detektivin", text: "Findet jede Sparmöglichkeit.", look: { pose: "point", prop: "magnifier", mood: "surprised", look: "right", trait: "bob" } },
    { title: "Der Hausbauer", text: "Begleitet dich ins Eigenheim.", look: { pose: "cheer", prop: "house", hat: "grey", mood: "happy", trait: "moustache" } },
    { title: "Die Digitale", text: "Alles in Finly – immer dabei.", look: { pose: "hold", prop: "laptop", hat: "purple", mood: "happy", trait: "braids" } },
    { title: "Der Kluge", text: "Erklärt Finanzen verständlich.", look: { pose: "think", hat: "grad", mood: "neutral", look: "up", trait: "goatee" } },
    { title: "Die Schadenhelferin", text: "Wenn es regnet, ist sie da.", look: { pose: "wave", prop: "umbrella", mood: "wink", trait: "curls" } },
    { title: "Der Herzliche", text: "Ein Ansprechpartner, ein Leben lang.", look: { pose: "hold", prop: "heart", hat: "white", mood: "grin", trait: "whitemoustache" } },
    { title: "Die Sparerin", text: "Jeder Franken zählt.", look: { pose: "hold", prop: "piggy", mood: "happy", scarf: "purple", trait: "longhair" } },
    { title: "Der Schweizer", text: "Unabhängig und von hier.", look: { pose: "wave", prop: "flag", mood: "grin", scarf: "gold", trait: "redbeard" } },
    { title: "Die Analystin", text: "Zahlen, die du verstehst.", look: { pose: "hold", prop: "chart", hat: "purple", mood: "happy", trait: "pixie" } },
    { title: "Der Sprinter", text: "Schnell da, wenn es pressiert.", look: { pose: "run", mood: "grin", hat: "grey", scarf: "purple", trait: "stubble" } },
    { title: "Die Gewinnerin", text: "Beste Konditionen für dich.", look: { pose: "jump", prop: "trophy", mood: "grin", scarf: "gold", trait: "highponytail" } },
    { title: "Der Selfie-Profi", text: "100 % digital, von überall.", look: { pose: "selfie", prop: "phone", mood: "wink", hat: "purple", trait: "curledmoustache" } },
    { title: "Die Gärtnerin", text: "Lässt dein Vermögen wachsen.", look: { pose: "hold", prop: "plant", mood: "happy", hat: "white", scarf: "purple", trait: "redbraids" } },
    { title: "Der Autofahrer", text: "Gut versichert unterwegs.", look: { pose: "hold", prop: "car", mood: "happy", scarf: "gold", trait: "sunglasses" } },
  ] satisfies { title: string; text: string; look: PfaediProps }[],
};

export const partnersSectionHead: SectionContent = { eyebrow: "Partner", title: "Täglich im Austausch mit über 20 Partnern" };

export const aboutCta: CtaBannerContent = {
  title: "Lust, selbst Teil von Finpath zu werden?",
  text: "Wir suchen Beraterinnen und Berater, die Finanzberatung neu denken wollen.",
  primary: { label: "Zur Karriere-Seite", href: "/berater" },
  secondary: { label: "Kontakt aufnehmen", href: `mailto:${company.email}` },
};
