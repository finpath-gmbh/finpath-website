/** Blog posts and texts of /blog. Post bodies are Markdown. */
import { links } from "./company";
import { archivedPosts } from "./blog-archive";
import { blogImages } from "./images";
import type { ImageAsset, PageHeroContent, PageMeta } from "./types";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  readingMinutes: number;
  image: ImageAsset;
  body: string;
}

/** New posts for the relaunch. TODO(Fynn): these are drafts; have them checked by an expert before launch. */
const newPosts: BlogPost[] = [
  {
    slug: "saeule-3a-richtig-nutzen",
    title: "Säule 3a: So holst du jedes Jahr mehr heraus",
    excerpt: "Die Säule 3a ist das einfachste Steuersparinstrument der Schweiz. Trotzdem nutzen viele nur einen Teil davon.",
    category: "Vorsorge",
    date: "2026-11-18",
    readingMinutes: 4,
    image: blogImages.saeule3a,
    body: `Die Säule 3a ist für viele das erste Vorsorgeprodukt – und gleichzeitig eines der meistunterschätzten.

## Warum sich die Säule 3a lohnt

Jeder Franken, den du einzahlst, kannst du vom steuerbaren Einkommen abziehen. Je höher dein Einkommen, desto mehr sparst du direkt bei den Steuern.

## Drei häufige Fehler

1. **Zu spät einzahlen:** Wer erst Ende Dezember einzahlt, verschenkt Rendite. Ein Dauerauftrag ab Januar wirkt sich über die Jahre deutlich aus.
2. **Nur ein Konto:** Mit mehreren 3a-Konten kannst du die Bezüge später staffeln und so Steuern beim Bezug sparen.
3. **Nur Zins statt Anlage:** Bei einem langen Zeithorizont kann eine passende Anlagelösung mehr bringen als ein reines Sparkonto.

## Unser Tipp

Lass deine 3a-Strategie einmal prüfen – sie hängt eng mit Pensionskasse, Steuern und deinen Zielen zusammen. Im kostenlosen Erstgespräch (15 Minuten per Videocall) schauen wir gemeinsam darauf.`,
  },
  {
    slug: "steuererklaerung-ohne-stress",
    title: "Steuererklärung ohne Stress – und mit mehr Abzügen",
    excerpt: "Diese Abzüge gehen am häufigsten vergessen – und so delegierst du die Steuererklärung ganz einfach.",
    category: "Steuern",
    date: "2026-10-30",
    readingMinutes: 3,
    image: blogImages.steuern,
    body: `Die Steuererklärung ist kein Hexenwerk – aber sie kostet Zeit und Nerven. Und oft auch Geld, weil Abzüge vergessen gehen.

## Oft vergessene Abzüge

- Einzahlungen in die Säule 3a und freiwillige Einkäufe in die Pensionskasse
- Berufskosten wie Fahrkosten, auswärtige Verpflegung oder Weiterbildung
- Krankheitskosten über dem Selbstbehalt
- Kinderbetreuungskosten

## So einfach geht es bei uns

Du lädst deine Unterlagen digital hoch, unsere Steuerexperten erstellen die Erklärung und optimieren sie. Mit dem Gold-Abo ist die Steuererklärung bereits inklusive.`,
  },
  {
    slug: "vergessene-freizuegigkeitsgelder",
    title: "Vergessene Freizügigkeitsgelder: Hast du noch Geld irgendwo liegen?",
    excerpt: "Nach einem Stellenwechsel bleiben Vorsorgegelder oft liegen. So findest du sie wieder.",
    category: "Vorsorge",
    date: "2026-09-22",
    readingMinutes: 3,
    image: blogImages.freizuegigkeit,
    body: `Bei jedem Stellenwechsel wird dein Pensionskassenguthaben übertragen. Klappt das nicht, landet es auf einem Freizügigkeitskonto – und gerät schnell in Vergessenheit.

## Woran du erkennst, dass Geld fehlen könnte

- Du hattest Lücken zwischen zwei Anstellungen
- Du warst eine Zeit lang im Ausland
- Dein Vorsorgeausweis zeigt weniger, als du erwartet hast

## So gehst du vor

Über die Zentralstelle 2. Säule kannst du nach nicht gemeldeten Guthaben suchen. Gefundenes Geld lässt sich in die aktuelle Pensionskasse einbringen oder sinnvoll anlegen.

## Wir helfen dir dabei

Im Rahmen unseres Freizügigkeits-Checks übernehmen wir die Suche und zeigen dir, was mit dem Geld am meisten Sinn macht.`,
  },
];

/** All posts, newest first. */
export const blogPosts: BlogPost[] = [...newPosts, ...archivedPosts].sort((a, b) => b.date.localeCompare(a.date));

export const getBlogPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

export const formatPostDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("de-CH", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" });

export const blogMeta: PageMeta = {
  title: "Blog",
  description: "Wissen rund um Vorsorge, Steuern, Versicherungen und Eigenheim – verständlich erklärt.",
};

export const blogHero: PageHeroContent = {
  eyebrow: "Blog",
  title: "Wissen, das sich",
  highlight: "auszahlt.",
  text: "Tipps zu Vorsorge, Steuern und Versicherungen – kurz erklärt und direkt umsetzbar.",
};

export const blogPostTexts = {
  back: "Alle Beiträge",
  readingTime: (minutes: number) => `${minutes} Min. Lesezeit`,
};

export const blogPostCta = {
  title: "Willst du das für dich prüfen lassen?",
  text: "15 Minuten per Videocall – kostenlos und unverbindlich.",
  cta: { label: "Kostenloses Erstgespräch (15 Min.)", href: links.booking },
};
