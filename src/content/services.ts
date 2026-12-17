/**
 * The 18 services. Paths (/services/<slug>) are the same as on the current finpath.ch.
 * Detail texts are based on the previous finpath.ch texts, revised. Factsheets live in the CMS (2023 versions).
 */
import { links } from "./company";
import type { IconName } from "@/components/ui/Icon";
import type { CtaBannerContent, ImageAsset, PageHeroContent, PageMeta } from "./types";

export const serviceCategories = ["Vorsorge", "Versicherungen", "Vermögen & Wohnen", "Steuern & Recht", "Lebensereignisse"] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

export interface Service {
  slug: string;
  title: string;
  category: ServiceCategory;
  icon: IconName;
  summary: string;
  intro: string;
  /** "Das machen wir für dich" */
  points: string[];
  illustration: ImageAsset;
  /** "Wobei hilft Finpath?" */
  help: { title: string; problem: string; solution: string }[];
  /** Optional step sequence, for example for buying a home. */
  steps?: { title: string; text: string }[];
  /** "Gut zu wissen": short, general facts. */
  facts: string[];
  factsheet: string;
}

const factsheet = (path: string) => `https://cms.finpath.ch/assets/${path}`;
const illustration = (slug: string, width: number, height: number): ImageAsset => ({
  src: `/images/services/illustrations/${slug}.webp`,
  width,
  height,
});

export const services: Service[] = [
  {
    slug: "steuererklarung",
    title: "Steuererklärung",
    category: "Steuern & Recht",
    icon: "Receipt",
    summary: "Wir senken deine Steuerlast – legal und ohne Papierkram.",
    intro: "Die Steuererklärung ist für viele das lästigste Formular des Jahres. Wir übernehmen sie für dich und finden dabei die Abzüge, die oft vergessen gehen.",
    points: ["Vollständige Erstellung durch unsere Steuerexperten", "Optimierung über Säule 3a, Einkäufe und Abzüge", "Prüfung der definitiven Veranlagung"],
    illustration: illustration("steuererklarung", 440, 436),
    help: [
      { title: "Nie wieder Mühe", problem: "Die Steuererklärung gehört – wie der Zahnarztbesuch – zu den Dingen, die kaum jemand gerne macht, die aber jedes Jahr wieder anstehen.", solution: "Einmal analysiert, lädst du deine Unterlagen nur noch digital hoch. Wir erstellen die Steuererklärung und verwalten alle Dokumente für dich." },
      { title: "Optimierung", problem: "Noch schmerzhafter als Steuern zu zahlen, ist zu viel Steuern zu zahlen. Wer Abzüge vergisst oder falsch anwendet, zahlt jedes Jahr drauf.", solution: "Wir nutzen alle Möglichkeiten – Säule 3a, PK-Einkäufe, Berufs- und Weiterbildungskosten – damit deine Steuerrechnung so tief wie möglich ausfällt." },
      { title: "Kontrolle der Veranlagung", problem: "Die definitive Veranlagung des Steueramts weicht manchmal von der eingereichten Erklärung ab – und fällt oft niemandem auf.", solution: "Wir prüfen die Veranlagung und erheben bei Fehlern fristgerecht Einsprache." },
    ],
    facts: ["Einzahlungen in die Säule 3a sind vom steuerbaren Einkommen abziehbar – mit Pensionskasse bis CHF 7'258 pro Jahr (2026).", "Freiwillige Einkäufe in die Pensionskasse sind ebenfalls abziehbar – ideal in Jahren mit hohem Einkommen.", "Fristen und Abzüge sind kantonal unterschiedlich. Wir kennen die Regeln in deinem Kanton."],
    factsheet: factsheet("1ed6651f-9d9f-47b0-a33f-b7217185249d/Factsheet_Steuererkl%C3%A4rung_2023.pdf"),
  },
  {
    slug: "altersvorsorge",
    title: "Altersvorsorge",
    category: "Vorsorge",
    icon: "Hourglass",
    summary: "Ein Plan, der sich auch an eine Frühpension anpasst.",
    intro: "AHV, Pensionskasse und 3. Säule greifen ineinander. Wir zeigen dir, wo du stehst und wie du deine Lücke schliesst.",
    points: ["Vorsorgeanalyse über alle drei Säulen", "Strategie für Säule 3a und 3b", "Planung von Pensionierung und Frühpension"],
    illustration: illustration("altersvorsorge", 440, 419),
    help: [
      { title: "Finanzierungskonzept", problem: "Wer angekommen ist, möchte seinen Wohlstand auch im Alter geniessen. Zwischen Wunsch und Wirklichkeit klafft aber oft eine Lücke – und je später man sie angeht, desto teurer wird es.", solution: "Wir berechnen deine Leistungen aus AHV, Pensionskasse und 3. Säule, zeigen deine Vorsorgelücke auf und prüfen passende Lösungen." },
      { title: "Regelmässige Anpassung", problem: "Eine einmalige Lösung zu Beginn des Berufslebens reicht nicht. Lohn, Familie und Pläne ändern sich – die Vorsorge muss mitziehen.", solution: "Wir kontrollieren deine Vorsorge regelmässig und melden uns, wenn eine Anpassung nötig wird." },
      { title: "Pensionierung planen", problem: "Rente oder Kapital? Gestaffelter Bezug? Frühpension? Die Entscheide kurz vor der Pension sind kaum rückgängig zu machen.", solution: "Wir rechnen die Varianten mit dir durch – inklusive Steuern – damit du sicher entscheiden kannst." },
    ],
    facts: ["AHV und Pensionskasse decken zusammen oft nur rund 60 % des letzten Lohns.", "Fehlende AHV-Beitragsjahre kürzen die Rente lebenslang – Lücken lassen sich teils bis 5 Jahre rückwirkend schliessen.", "Die Säule 3a lässt sich auf mehrere Konten verteilen – das ermöglicht einen gestaffelten, steuergünstigeren Bezug."],
    factsheet: factsheet("f5096275-13d8-4071-827b-3abc122fb867/Factsheet_Altersvorsorge_2023_zusammengef%C3%BCgt.pdf"),
  },
  {
    slug: "liegenschaft-finanzieren",
    title: "Liegenschaft finanzieren",
    category: "Vermögen & Wohnen",
    icon: "House",
    summary: "Vom Sparplan bis zur passenden Hypothek.",
    intro: "Ob erstes Eigenheim oder Anschlussfinanzierung: Wir vergleichen den Markt und rechnen ehrlich, was tragbar ist.",
    points: ["Tragbarkeits- und Eigenmittelrechnung", "Vergleich von Hypotheken bei mehreren Anbietern", "Einbezug von Pensionskasse und Säule 3a"],
    illustration: illustration("liegenschaft-finanzieren", 440, 344),
    help: [
      { title: "Tragbarkeit ehrlich rechnen", problem: "Das Eigenheim ist für viele der grösste Vermögenswert und ein zentrales Lebensziel – aber auch der grösste finanzielle Schritt.", solution: "Wir rechnen Eigenmittel und Tragbarkeit sauber durch und zeigen, was realistisch ist – bevor du dich verliebst." },
      { title: "Die passende Hypothek", problem: "Banken, Versicherungen und Pensionskassen bieten unterschiedliche Konditionen. Wer nur bei der Hausbank fragt, verschenkt oft Geld.", solution: "Wir vergleichen Angebote mehrerer Anbieter und finden die Laufzeit-Strategie, die zu dir passt." },
    ],
    steps: [
      { title: "Budget & Planen", text: "Kenne dein Eigenkapital, dein monatliches Budget und deine Möglichkeiten für Fremdkapital. Plane zusätzlich Kaufnebenkosten wie Notar, Grundbuch und allenfalls Makler ein." },
      { title: "Auswahl & Verhandeln", text: "Besichtige gründlich – am besten ein zweites Mal mit einer Fachperson, um versteckte Mängel zu finden. Prüfe das Grundbuch auf Lasten und Rechte und nutze Gutachten als Argumente in der Verhandlung." },
      { title: "Finanzierung & Vertrag", text: "Mit dem Finanzierungsplan holst du die Zusage der Bank. Danach wird der Kaufvertrag beim Notar aufgesetzt – bei Bedarf prüft ihn eine Anwältin oder ein Anwalt." },
      { title: "Kauf & Übertragung", text: "Beim Notartermin wird der Vertrag beurkundet, nach der Zahlung wirst du im Grundbuch eingetragen. Bei der Übergabe hältst du allfällige Mängel im Protokoll fest." },
    ],
    facts: ["Banken verlangen in der Regel mindestens 20 % Eigenmittel, davon mindestens 10 % ohne Pensionskassengeld.", "Für die Tragbarkeit rechnen Banken mit einem kalkulatorischen Zins von rund 5 % – die Wohnkosten sollten höchstens einen Drittel des Einkommens ausmachen.", "Säule 3a und Pensionskasse können für Wohneigentum vorbezogen oder verpfändet werden – mit Folgen für Steuern und Vorsorge."],
    factsheet: factsheet("a830b24a-02ab-492f-93fe-d28f847f4245/Factsheet_Eigenheim_2023_zusammengef%C3%BChrt.pdf"),
  },
  {
    slug: "investieren",
    title: "Investieren",
    category: "Vermögen & Wohnen",
    icon: "TrendingUp",
    summary: "Dein Weg zum Vermögensaufbau.",
    intro: "Wir helfen dir, dein Geld planvoll arbeiten zu lassen – passend zu deinem Ziel, deinem Zeithorizont und deinem Risiko.",
    points: ["Anlagestrategie nach deinem Profil", "Lösungen mit unserem Premium-Partner Everon", "Laufende Begleitung deines Depots"],
    illustration: illustration("investieren", 440, 360),
    help: [
      { title: "Die richtige Anlage", problem: "An den Börsen werden im Sekundentakt tausende Aktien und Fonds gehandelt. Statt Gewinn gibt es schnell auch Verluste – und hohe Gebühren fressen die Rendite.", solution: "Wir finden mit dir Anlagen, die zu deinem Profil, deinem Ziel und deinem Zeithorizont passen – auch mit unserem Premium-Partner Everon." },
      { title: "Regelmässige Anpassung", problem: "Investments lohnen sich meist erst über Jahre. Ohne Kontrolle verschiebt sich die Strategie unbemerkt.", solution: "Wir überwachen deine Anlagen und weisen dich auf Risiken und nötige Anpassungen hin." },
    ],
    facts: ["Je länger der Anlagehorizont, desto besser lassen sich Kursschwankungen aussitzen.", "Breite Streuung über Länder, Branchen und Anlageklassen senkt das Risiko.", "Schon 1 % weniger Kosten pro Jahr macht über 20 Jahre einen grossen Unterschied."],
    factsheet: factsheet("6751d36d-3fb5-4edf-a268-6708818d09eb/Factsheet_Investieren_2023.pdf"),
  },
  {
    slug: "budgetplanung",
    title: "Budgetplanung",
    category: "Lebensereignisse",
    icon: "PiggyBank",
    summary: "Ein Finanzplan, der auf deine Ziele ausgerichtet ist.",
    intro: "Wer seine Zahlen kennt, entscheidet besser. Wir erstellen mit dir ein Budget, das zu deinem Leben passt.",
    points: ["Übersicht über Einnahmen und Ausgaben", "Sparziele mit klarem Plan", "Reserven für Unvorhergesehenes"],
    illustration: illustration("budgetplanung", 440, 437),
    help: [
      { title: "Klare Übersicht", problem: "Wenn der Lohn Mitte Monat schon weg ist, läuft etwas schief. Aber auch sonst lohnt es sich, das Budget regelmässig zu prüfen.", solution: "Wir optimieren dein Budget und stellen alle Einnahmen und Ausgaben verständlich dar." },
      { title: "Automatisches Sparen", problem: "Steuern, Versicherungen und grosse Ausgaben kommen oft auf einmal – und dann fehlt das Geld.", solution: "Wir richten mit dir ein System ein, das jeden Monat automatisch Beträge für Steuern, Versicherungen und Ziele beiseitelegt." },
    ],
    facts: ["Eine Notreserve von drei bis sechs Monatsausgaben schützt vor teuren Krediten.", "Daueraufträge direkt nach dem Zahltag machen Sparen zur Gewohnheit.", "Kleine Abos und Gebühren summieren sich – ein jährlicher Check lohnt sich."],
    factsheet: factsheet("1a466e44-2019-4f0e-8131-a4c2ccc09a36/Factsheet_Budgetplanung_2023.pdf"),
  },
  {
    slug: "krankenkasse",
    title: "Krankenkasse",
    category: "Versicherungen",
    icon: "Stethoscope",
    summary: "Guter Schutz ohne finanzielle Überlastung.",
    intro: "Grundversicherung, Modelle, Franchisen und Zusatzversicherungen: Wir finden die Kombination, die zu dir passt.",
    points: ["Vergleich der Grundversicherung und Modelle", "Prüfung deiner Zusatzversicherungen", "Wechsel inkl. Kündigung – wir erledigen alles"],
    illustration: illustration("krankenkasse", 382, 440),
    help: [
      { title: "Die passende Kasse", problem: "Es gibt Dutzende Krankenversicherer. In der Grundversicherung bieten alle dieselben Leistungen – Unterschiede gibt es bei Preis und Service.", solution: "Wir finden die Krankenkasse mit den besten Konditionen und dem besten Service für dich." },
      { title: "Prämien senken", problem: "Die Prämien steigen fast jedes Jahr. Es gibt mehrere Hebel: Franchise, Versicherungsmodell, Kassenwechsel und die Unfalldeckung.", solution: "Wir zeigen dir, welche Kombination für dich am meisten bringt, und erledigen den Wechsel inklusive Kündigung." },
      { title: "Zusatzversicherungen prüfen", problem: "Bei Zusatzversicherungen bezahlen viele für Leistungen, die sie nie brauchen – oder ihnen fehlt genau das Wichtige.", solution: "Wir prüfen deine Zusatzversicherungen und passen sie an deine Situation an." },
    ],
    facts: ["Die Grundversicherung kannst du jedes Jahr wechseln – die Kündigung muss bis 30. November bei der Kasse sein.", "Wer mindestens 8 Stunden pro Woche angestellt ist, ist über den Arbeitgeber gegen Unfall versichert und kann die Unfalldeckung ausschliessen.", "Für Zusatzversicherungen gilt eine Gesundheitsprüfung – kündige sie erst, wenn die neue Police bestätigt ist."],
    factsheet: factsheet("c98f2fed-d7e9-4ab7-8618-3d7dd53f7a31/Factsheet_Krankenkasse_2023_zusammengef%C3%BCgt.pdf"),
  },
  {
    slug: "autoversicherung",
    title: "Autoversicherung",
    category: "Versicherungen",
    icon: "Car",
    summary: "Sicher und günstig unterwegs.",
    intro: "Haftpflicht, Teil- oder Vollkasko? Wir prüfen, was dein Fahrzeug wirklich braucht.",
    points: ["Marktvergleich bei mehreren Versicherern", "Passende Deckung für dein Fahrzeug", "Unterstützung im Schadenfall"],
    illustration: illustration("autoversicherung", 376, 440),
    help: [
      { title: "Der richtige Schutz", problem: "Haftpflicht, Teilkasko, Vollkasko und viele Zusätze – ganz schön viel für ein Auto.", solution: "Wir stellen den Schutz zusammen, den dein Fahrzeug wirklich braucht, und vergleichen mehrere Anbieter." },
      { title: "Fragen rund um die Deckung", problem: "Was passiert mit meiner Prämie nach einem Unfall? Bin ich versichert, wenn ich kurz aufs Handy schaue?", solution: "Wir beantworten deine Fragen und helfen dir im Schadenfall." },
    ],
    facts: ["Die Haftpflichtversicherung ist obligatorisch, Teil- und Vollkasko sind freiwillig.", "Bei Leasing und Neuwagen verlangen die Leasinggeber meist eine Vollkasko.", "Ein Bonusschutz verhindert, dass die Prämie nach einem Schaden steigt."],
    factsheet: factsheet("35d3fc10-62d6-430a-a21c-9f75ea2b7d32/Factsheet_Autoversicherung_2023.pdf"),
  },
  {
    slug: "hausrat-and-haftpflicht",
    title: "Hausrat & Haftpflicht",
    category: "Versicherungen",
    icon: "Sofa",
    summary: "Schutz gegen Sachschäden und Ansprüche Dritter.",
    intro: "Eine der wichtigsten Versicherungen – und oft falsch eingestellt. Wir prüfen Versicherungssumme und Deckungen.",
    points: ["Richtige Versicherungssumme", "Prüfung auf Über- und Unterversicherung", "Bündelung für bessere Konditionen"],
    illustration: illustration("hausrat-and-haftpflicht", 440, 438),
    help: [
      { title: "Die passende Versicherung", problem: "Hausrat und Privathaftpflicht gehören in der Schweiz zum Grundbedarf. Die Angebote unterscheiden sich vor allem bei Preis und Service.", solution: "Wir finden die Versicherung mit den besten Konditionen und dem besten Service für dich." },
      { title: "Deckung prüfen", problem: "Unterdeckungen können schlimme finanzielle Folgen haben – etwa wenn die Versicherungssumme zu tief angesetzt ist.", solution: "Wir prüfen deine Deckung und weisen dich frühzeitig auf Lücken hin." },
    ],
    facts: ["Bei Unterversicherung kürzt die Versicherung die Leistung im Verhältnis – auch bei kleinen Schäden.", "Viele Vermieter verlangen eine Privathaftpflicht beim Einzug.", "Wertsachen wie Schmuck oder Velos brauchen oft eine separate Zusatzdeckung."],
    factsheet: factsheet("04400d29-dfac-43a9-b5d9-b12eea73a343/Hausrat%20&%20Haftpflicht_2023.pdf"),
  },
  {
    slug: "rechtsschutz",
    title: "Rechtsschutz",
    category: "Steuern & Recht",
    icon: "Scale",
    summary: "Unterstützung, wenn es ernst wird.",
    intro: "Ob Arbeitsrecht, Mietrecht oder Verkehr: Mit der richtigen Rechtsschutzversicherung stehst du nicht alleine da.",
    points: ["Vergleich von Privat- und Verkehrsrechtsschutz", "Prüfung bestehender Deckungen", "Hilfe bei der Meldung eines Falls"],
    illustration: illustration("rechtsschutz", 298, 440),
    help: [
      { title: "Der richtige Schutz", problem: "Die Versicherung für Rechtsfälle ist mindestens so kompliziert wie das Recht selbst.", solution: "Wir prüfen, welche Bereiche – Privat, Verkehr, Arbeit, Miete – sich für dich wirklich lohnen." },
      { title: "Hilfe im Streitfall", problem: "Streitigkeiten bringen Unsicherheit: Lohnt sich ein Anwalt? Habe ich vor Gericht eine Chance?", solution: "Wir helfen dir bei der Meldung und vermitteln dir passende Expertinnen und Experten." },
    ],
    facts: ["Streitfälle, die vor Vertragsbeginn entstanden sind, sind nicht versichert.", "Viele Policen haben Wartefristen, zum Beispiel im Arbeits- oder Vertragsrecht.", "Privat- und Verkehrsrechtsschutz lassen sich meist günstig kombinieren."],
    factsheet: factsheet("36ea6c6f-d575-488b-85f2-7069ab66a084/Factsheet_Rechtschutz_2023.pdf"),
  },
  {
    slug: "gebaudeversicherung",
    title: "Gebäudeversicherung",
    category: "Versicherungen",
    icon: "Building2",
    summary: "Schutz für Haus und Eigentum.",
    intro: "Als Eigentümer brauchst du mehr als die obligatorische Gebäudeversicherung. Wir zeigen dir, wo Lücken bestehen.",
    points: ["Gebäudehaftpflicht und Zusatzdeckungen", "Abstimmung mit Hausrat und Hypothek", "Begleitung im Schadenfall"],
    illustration: illustration("gebaudeversicherung", 376, 440),
    help: [
      { title: "Der richtige Schutz", problem: "Die Gebäudeversicherung ist in den meisten Kantonen obligatorisch. Viele Gefahren sind im Grundschutz aber nicht versichert.", solution: "Wir prüfen, welche Zusatzdeckungen – etwa Gebäudewasser, Glasbruch oder Gebäudehaftpflicht – sich für dein Haus lohnen." },
      { title: "Hilfe im Schadenfall", problem: "Gebäudeschäden kosten Zeit und Nerven: Meldung, Handwerker, Abrechnung.", solution: "Wir stehen an deiner Seite und helfen dir bei jedem Schritt." },
    ],
    facts: ["In 19 Kantonen versichert eine kantonale Gebäudeversicherung Feuer- und Elementarschäden.", "Wasserschäden am Gebäude sind im Obligatorium meist nicht enthalten.", "Als Eigentümer haftest du für Schäden, die dein Gebäude Dritten verursacht – dafür gibt es die Gebäudehaftpflicht."],
    factsheet: factsheet("f55d8dac-f762-4341-95b9-0b1ecef84ac2/Factsheet_Geb%C3%A4udeversicherung_2023.pdf"),
  },
  {
    slug: "kindervorsorge",
    title: "Kindervorsorge",
    category: "Vorsorge",
    icon: "Baby",
    summary: "Sparen und absichern für den Start ins Leben.",
    intro: "Mit einem frühen Start wird aus kleinen Beträgen ein solides Polster – und dein Kind ist gut abgesichert.",
    points: ["Sparpläne für Ausbildung und Start", "Passende Krankenkasse fürs Kind", "Absicherung der Familie"],
    illustration: illustration("kindervorsorge", 424, 440),
    help: [
      { title: "Risiken früh absichern", problem: "Kinder sind für Eltern das Wichtigste. Trotzdem gibt es bei Unfall oder Krankheit oft grosse Deckungslücken.", solution: "Wir erklären dir die Risiken und zeigen passende Lösungen auf." },
      { title: "Sinnvoll sparen", problem: "Studium, erste Wohnung, ein eigener Weg – viele Schritte ins Erwachsenenleben brauchen Geld.", solution: "Wir zeigen dir, wie du mit kleinen Beträgen früh ein solides Polster aufbaust – zum Beispiel mit einem Kindersparplan." },
    ],
    facts: ["Melde dein Kind schon vor der Geburt bei der Krankenkasse an – dann gibt es Zusatzversicherungen ohne Gesundheitsprüfung.", "Bei Invalidität durch Krankheit sind Kinder oft nur über die IV abgesichert.", "Wer früh startet, profitiert am stärksten vom Zinseszinseffekt."],
    factsheet: factsheet("471666fc-74af-4722-8745-c8d272b10c49/Factsheet_Kindervorsorge_2023.pdf"),
  },
  {
    slug: "kredit",
    title: "Kredit",
    category: "Vermögen & Wohnen",
    icon: "Landmark",
    summary: "Hilfe, wenn es kurzfristig eng wird.",
    intro: "Wir schauen uns deine Situation ehrlich an und zeigen Alternativen auf – bevor ein teurer Kredit nötig wird.",
    points: ["Budgetcheck vor jedem Kredit", "Vergleich von Konditionen", "Plan für eine schnelle Rückzahlung"],
    illustration: illustration("kredit", 356, 440),
    help: [
      { title: "Beste Konditionen", problem: "Manchmal braucht es für eine grössere Anschaffung einen Kredit – oder der bestehende Kredit ist viel zu teuer.", solution: "Wir vergleichen die Angebote und finden den Kredit mit den günstigsten Zinsen." },
      { title: "Budget statt Schuldenfalle", problem: "Ein Kredit belastet die Finanzen über Jahre. Ohne Plan droht Überschuldung.", solution: "Wir erarbeiten mit dir einen Budgetplan, damit der Kredit tragbar bleibt und schnell zurückbezahlt ist." },
    ],
    facts: ["Für Konsumkredite gilt in der Schweiz ein gesetzlicher Höchstzins.", "Vor jeder Kreditvergabe muss die Bank deine Kreditfähigkeit prüfen.", "Eine Umschuldung auf einen günstigeren Kredit kann mehrere hundert Franken pro Jahr sparen."],
    factsheet: factsheet("324e033b-8fe0-44de-be4e-8b4864fefce2/Factsheet_Kredit_2023.pdf"),
  },
  {
    slug: "todesfallversicherung",
    title: "Todesfallversicherung",
    category: "Vorsorge",
    icon: "Umbrella",
    summary: "Finanzieller Schutz für deine Liebsten.",
    intro: "Wer eine Familie oder eine Hypothek hat, sollte vorsorgen. Wir berechnen, welche Summe wirklich nötig ist.",
    points: ["Berechnung der Versorgungslücke", "Vergleich von Risikoversicherungen", "Abstimmung mit Pensionskasse und AHV"],
    illustration: illustration("todesfallversicherung", 440, 435),
    help: [
      { title: "Den Bedarf berechnen", problem: "Eine Todesfallversicherung sorgt dafür, dass deine Liebsten genug Geld haben. Doch wie viel ist genug?", solution: "Wir berechnen die Lücke nach Leistungen von AHV und Pensionskasse und finden die passende Summe." },
      { title: "Anpassen in jeder Lebensphase", problem: "Eine Familie mit Neugeborenem braucht anderen Schutz als eine Familie mit erwachsenen Kindern.", solution: "Wir prüfen deine Deckung in jeder Lebensphase und passen sie an." },
    ],
    facts: ["Mit einer abnehmenden Versicherungssumme lässt sich eine Hypothek günstig absichern.", "Reine Risikoversicherungen sind deutlich günstiger als gemischte Lebensversicherungen.", "Konkubinatspaare sind gesetzlich schlechter abgesichert als Ehepaare – hier ist Vorsorge besonders wichtig."],
    factsheet: factsheet("d4804a98-5d4a-4a7c-ac1b-35efb1797351/Factsheet_Todesfallversicherung_2023-zusammengef%C3%BCgt.pdf"),
  },
  {
    slug: "bankkonto",
    title: "Bankkonto",
    category: "Vermögen & Wohnen",
    icon: "CreditCard",
    summary: "Das passende Konto ohne unnötige Gebühren.",
    intro: "Neobank oder klassische Bank? Wir zeigen dir, welches Konto zu deinem Alltag passt.",
    points: ["Gebührenvergleich", "Konto- und Kartenlösungen", "Hilfe bei der Eröffnung"],
    illustration: illustration("bankkonto", 346, 440),
    help: [
      { title: "Das passende Konto", problem: "Bankkonten wirken überall gleich. Versteckte Gebühren, schwache Apps und komplizierte Zahlungen zeigen sich oft erst später.", solution: "Wir finden das Konto, das zu deinem Alltag passt." },
      { title: "Zinsvergleich", problem: "Die Zinsen auf Spar- und Privatkonten unterscheiden sich je nach Anbieter deutlich.", solution: "Wir vergleichen die Anbieter und zeigen dir, wo dein Geld am meisten bringt." },
    ],
    facts: ["Einlagen sind bis CHF 100'000 pro Kunde und Bank durch die Einlagensicherung geschützt.", "Bei Fremdwährungen und Karten im Ausland fallen oft hohe Zusatzgebühren an.", "Neobanken sind im Alltag oft günstiger, klassische Banken bieten mehr Beratung."],
    factsheet: factsheet("ffc72cd6-0554-4b16-b050-25f9c8220880/Factsheet_Bank_2023.pdf"),
  },
  {
    slug: "vorsorgeauftrag",
    title: "Vorsorgeauftrag",
    category: "Steuern & Recht",
    icon: "FileSignature",
    summary: "Hilfe durch deine Liebsten statt durch Behörden.",
    intro: "Mit einem Vorsorgeauftrag bestimmst du, wer für dich entscheidet, wenn du es selbst nicht mehr kannst.",
    points: ["Erklärung der Möglichkeiten", "Vorlagen und Begleitung", "Abstimmung mit Testament und Vorsorge"],
    illustration: illustration("vorsorgeauftrag", 440, 435),
    help: [
      { title: "Erstellen", problem: "Ein Unfall oder eine schwere Krankheit – und plötzlich kannst du nicht mehr selbst entscheiden. Eine Vertrauensperson darf das nur, wenn du es vorher festgelegt hast.", solution: "Wir helfen dir beim Erstellen des Vorsorgeauftrags und klären alle offenen Fragen." },
      { title: "Verwalten", problem: "Es kann Jahrzehnte dauern, bis der Vorsorgeauftrag gebraucht wird. Dann muss er auffindbar und aktuell sein.", solution: "Wir bewahren eine Kopie für dich auf und prüfen den Inhalt regelmässig." },
    ],
    facts: ["Der Vorsorgeauftrag muss vollständig von Hand geschrieben, datiert und unterschrieben oder öffentlich beurkundet sein.", "Ohne Vorsorgeauftrag entscheidet im Ernstfall die KESB, wer dich vertritt.", "Den Hinterlegungsort kannst du beim Zivilstandsamt eintragen lassen."],
    factsheet: factsheet("548528e7-3858-42e7-921f-a311341824de/Factsheet_Vorsorgeauftrag_2023.pdf"),
  },
  {
    slug: "testament",
    title: "Testament",
    category: "Steuern & Recht",
    icon: "ScrollText",
    summary: "Damit dein Vermögen an die richtigen Personen geht.",
    intro: "Ein Testament schafft Klarheit und verhindert Streit. Wir zeigen dir, was du regeln kannst.",
    points: ["Überblick über Pflichtteile", "Begleitung durch unsere Experten", "Abstimmung mit Vorsorge und Begünstigungen"],
    illustration: illustration("testament", 440, 403),
    help: [
      { title: "Erstellen", problem: "Mit dem eigenen Tod befasst sich niemand gerne. Gut geregelt fällt der Abschied leichter – schlecht geregelt wird er zum Albtraum für die Hinterbliebenen.", solution: "Wir helfen dir beim Erstellen des Testaments und ziehen bei Bedarf unsere Rechtsexperten bei." },
      { title: "Verwalten", problem: "Bis ein Testament gebraucht wird, können Jahrzehnte vergehen. Dann muss es auffindbar und aktuell sein.", solution: "Wir bewahren eine Kopie für dich auf und prüfen den Inhalt regelmässig." },
    ],
    facts: ["Ein eigenhändiges Testament muss vollständig von Hand geschrieben, datiert und unterschrieben sein.", "Seit 2023 haben Eltern keinen Pflichtteil mehr, und der Pflichtteil der Kinder ist kleiner – du kannst freier verfügen.", "Konkubinatspartner erben ohne Testament nichts."],
    factsheet: factsheet("0b7e089c-eec9-4795-a5c2-8b1a9e7e2774/Factsheet_Testament_2023.pdf"),
  },
  {
    slug: "heiraten-and-ehe",
    title: "Heiraten & Ehe",
    category: "Lebensereignisse",
    icon: "Heart",
    summary: "Die Finanzen bei der Heirat richtig ordnen.",
    intro: "Mit der Heirat ändern sich Steuern, Vorsorge und Versicherungen. Wir bringen alles auf einen gemeinsamen Nenner.",
    points: ["Steuerliche Auswirkungen", "Gemeinsame Vorsorge und Begünstigungen", "Zusammenlegen von Versicherungen"],
    illustration: illustration("heiraten-and-ehe", 440, 403),
    help: [
      { title: "Vor der Heirat", problem: "Welcher Güterstand passt zu euch? Wer bringt was in die Ehe? Was darf das Fest kosten? Wer heute darüber spricht, vermeidet später Streit.", solution: "Wir klären die offenen Fragen und helfen auf Wunsch bei der Planung." },
      { title: "Nach der Heirat", problem: "Nach dem Ja-Wort müssen viele Finanzprodukte neu organisiert werden: Versicherungen, Konten, Vorsorge und Steuern.", solution: "Wir begleiten euch bei jedem Schritt, bis alles für das gemeinsame Leben passt." },
    ],
    facts: ["Ohne Ehevertrag gilt die Errungenschaftsbeteiligung.", "Ab der Heirat werdet ihr gemeinsam besteuert – je nach Einkommen kann das mehr oder weniger kosten.", "Die AHV-Renten eines Ehepaars sind zusammen auf 150 % der Maximalrente begrenzt."],
    factsheet: factsheet("6778094a-b725-4a41-9240-c921e876dff4/Factsheet_Heiraten%20und%20Ehe_2023.pdf"),
  },
  {
    slug: "einkommensabsicherung",
    title: "Einkommensabsicherung",
    category: "Vorsorge",
    icon: "HandCoins",
    summary: "Vorsorgen für den Fall, dass dein Einkommen wegfällt.",
    intro: "Krankheit oder Unfall können das Einkommen schmälern. Wir prüfen, wie gut du heute abgesichert bist.",
    points: ["Analyse von Erwerbsunfähigkeit und Taggeld", "Schliessen von Lücken", "Passende Produkte bei mehreren Anbietern"],
    illustration: illustration("einkommensabsicherung", 417, 440),
    help: [
      { title: "Der richtige Schutz", problem: "Ohne Lohn sind alle Ziele dahin – und Erspartes kann schnell verschwinden. Deshalb sollten alle Szenarien eines Lohnausfalls geprüft und abgesichert werden.", solution: "Wir prüfen deine Absicherung über AHV/IV, Pensionskasse und Arbeitgeber und finden Lösungen für Lücken." },
      { title: "Hilfe im Ernstfall", problem: "Fällt der Lohn aus, muss es schnell gehen: Behörden und Versicherungen informieren, Belege nachreichen.", solution: "Wir stehen an deiner Seite und helfen dir bei jedem Schritt." },
    ],
    facts: ["Bei Unfall zahlt die Unfallversicherung in der Regel 80 % des Lohns, bei Krankheit hängt es vom Arbeitgeber ab.", "Eine IV-Rente gibt es frühestens nach einem Jahr Arbeitsunfähigkeit.", "Selbständige sind ohne eigene Lösung oft kaum abgesichert."],
    factsheet: factsheet("8050efe9-b6ee-45fd-b935-aefbb415083d/Factsheet_Einkommensabsicherung_2023.pdf"),
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const relatedServices = (service: Service, limit = 3) =>
  services.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, limit);

/* ------------------------------------------------------------------ */
/* Page texts                                                          */
/* ------------------------------------------------------------------ */

export const servicesMeta: PageMeta = {
  title: "Leistungen",
  description: "Alle 18 Leistungen von Finpath: von Krankenkasse über Altersvorsorge bis Steuererklärung und Eigenheim.",
};

export const servicesHero: PageHeroContent = {
  eyebrow: "Leistungen",
  title: "Alles rund um deine Finanzen –",
  highlight: "aus einer Hand.",
  text: "Von der Krankenkasse bis zum Testament: Wir kümmern uns um fast jedes Finanzthema – und wo es Spezialwissen braucht, ziehen wir unsere Experten bei.",
};

export const servicesCta: CtaBannerContent = {
  title: "Nicht sicher, wo du anfangen sollst?",
  text: "Im kostenlosen Erstgespräch (15 Minuten per Videocall, unverbindlich) schauen wir gemeinsam, wo dein grösster Hebel liegt.",
  primary: { label: "Erstgespräch buchen", href: links.booking },
};

export const servicesExplorerTexts = {
  allLabel: "Alle",
  searchLabel: "Leistung suchen",
  searchPlaceholder: "Wonach suchst du? z. B. Steuern, Hypothek, 3a …",
  filterLabel: "Nach Bereich filtern",
  cardLink: "Details & Factsheet",
  empty: "Nichts gefunden – frag uns einfach direkt, wir helfen dir trotzdem weiter.",
};

export const serviceDetailTexts = {
  back: "Alle Leistungen",
  bookingCta: { label: "Kostenloses Erstgespräch buchen", href: links.booking },
  factsheetButton: "Factsheet (PDF)",
  helpTitle: { title: "Wobei hilft", highlight: "Finpath?" },
  solutionLabel: "Finpath:",
  stepsTitle: (count: number) => `In ${count} Schritten zum Ziel`,
  pointsTitle: "Das machen wir für dich",
  factsTitle: "Gut zu wissen",
  factsNote: "Allgemeine Informationen, Stand 2026. Deine persönliche Situation prüfen wir im Gespräch.",
  factsheetTitle: "Du brauchst mehr Informationen?",
  factsheetText: (title: string) => `Alles Wichtige zu «${title}» kompakt in unserem Factsheet. Für weitere Fragen sind wir jederzeit für dich da.`,
  factsheetDownload: "Factsheet herunterladen",
  asideTitle: "Interesse geweckt?",
  asideText: (title: string) =>
    `Starte mit einem kostenlosen Erstgespräch: 15 Minuten per Videocall, unverbindlich. Wir schauen uns deine Situation zu «${title}» gemeinsam an.`,
  asidePrimary: { label: "Termin vereinbaren", href: links.booking },
  asideMail: "Lieber per Mail",
  asideBullets: ["Kostenloses Erstgespräch (15 Min., Video)", "100 % digital möglich", "Ein Ansprechpartner für alles"],
  relatedTitle: "Passt auch dazu",
  relatedLink: "Ansehen",
};

/** Page title and description of a service detail page. */
export const serviceMeta = (service: Service): PageMeta => ({ title: service.title, description: service.intro });
