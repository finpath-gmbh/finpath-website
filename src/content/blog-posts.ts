/**
 * New blog posts, written from what we see in our daily advice work.
 * One new post per week. Rules:
 * - Real date of publication, never backdated.
 * - Every figure needs a source in `sources`. Figures that change yearly (3a limits, AHV) name the year.
 * - Fynn proofreads every post before it is merged.
 * - Body: Markdown, "##" for sections (they build the table of contents), "###" for sub-sections.
 */
import { blogImages } from "./images";
import type { BlogPost } from "./blog";

export const newPosts: BlogPost[] = [
  {
    slug: "saeule-3a-vor-jahresende-checkliste",
    title: "Säule 3a vor dem 31. Dezember: Checkliste für die letzten Tage – und was 2027 neu gilt",
    excerpt:
      "Bis wann das Geld auf dem 3a-Konto sein muss, wie viel du 2026 abziehen kannst, wie du eine Lücke aus 2025 nachzahlst und welche Beträge ab 2027 gelten.",
    category: "Vorsorge",
    date: "2026-12-21",
    readingMinutes: 6,
    image: blogImages.saeule3aJahresende,
    keyPoints: [
      "2026 kannst du mit Pensionskasse höchstens 7'258 Franken in die Säule 3a einzahlen und abziehen, ohne Pensionskasse 20 % des Erwerbseinkommens, höchstens 36'288 Franken.",
      "Massgebend ist, dass die Zahlung im Jahr 2026 beim Anbieter eintrifft. Viele Anbieter nehmen Aufträge nur bis kurz vor Silvester an.",
      "Hast du 2025 nicht den vollen Betrag einbezahlt, kannst du diese Lücke seit 2026 nachzahlen, wenn du dieses Jahr den vollen ordentlichen Beitrag leistest.",
      "Ab 2027 steigen die Höchstbeträge auf 7'373 Franken (mit Pensionskasse) und 36'864 Franken (ohne Pensionskasse).",
    ],
    body: `Jedes Jahr im Dezember bekommen wir dieselben Fragen: «Reicht es noch?», «Wie viel darf ich einzahlen?» und «Was mache ich, wenn ich letztes Jahr zu wenig eingezahlt habe?». Diese Checkliste beantwortet sie in der Reihenfolge, in der du sie abarbeiten kannst.

## Bis wann muss das Geld auf dem 3a-Konto sein?

Für den Steuerabzug 2026 zählt, dass deine Einzahlung im Jahr 2026 bei deiner Bank oder Versicherung eintrifft. Ein Auftrag, den du am 31. Dezember abends erfasst, kommt oft zu spät.

Die Anbieter setzen deshalb eigene Fristen. Bei PostFinance zum Beispiel gelten für 2026: elektronische Aufträge bis 30. Dezember, 23.59 Uhr, schriftliche Aufträge bis 29. Dezember, Aufträge für Vorsorgefonds bis 30. Dezember, 10.00 Uhr. Andere Anbieter haben andere Fristen, prüfe sie in deinem E-Banking oder in der App.

> **Unser Tipp aus der Praxis:** Zahl spätestens zwischen den Feiertagen ein und kontrolliere danach im E-Banking, ob die Belastung ausgeführt wurde. Ein Auftrag, der wegen fehlender Deckung liegen bleibt, fällt oft erst im Januar auf.

## Wie viel darfst du 2026 einzahlen?

| Deine Situation | Höchstbetrag 2026 | Höchstbetrag 2027 |
| --- | --- | --- |
| Angestellt mit Pensionskasse | 7'258 Fr. | 7'373 Fr. |
| Ohne Pensionskasse (z. B. selbständig) | 20 % des Erwerbseinkommens, höchstens 36'288 Fr. | 20 % des Erwerbseinkommens, höchstens 36'864 Fr. |

Wichtig dabei:

- Einzahlen kann nur, wer ein AHV-pflichtiges Erwerbseinkommen hat. Ohne Erwerbseinkommen im betreffenden Jahr ist keine Einzahlung möglich.
- Bei Ehepaaren gilt der Betrag pro Person. Jede erwerbstätige Person hat ihr eigenes 3a-Konto.
- Aufrunden geht nicht. Was über dem Höchstbetrag liegt, kannst du nicht abziehen und bekommst es vom Anbieter zurück.
- Arbeitest du über das ordentliche AHV-Alter hinaus, kannst du bis zu fünf Jahre länger einzahlen.

## Was bringt dir die Einzahlung bei den Steuern?

Den einbezahlten Betrag ziehst du vollständig vom steuerbaren Einkommen ab. Wie viel Steuern du dadurch sparst, hängt von deinem Grenzsteuersatz ab, also davon, wie stark dein letzter verdienter Franken besteuert wird. Er hängt von Einkommen, Wohnort, Zivilstand und Konfession ab.

> **Rechenbeispiel (Annahme):** Bei einem Grenzsteuersatz von 25 % spart eine Einzahlung von 7'258 Franken rund 1'815 Franken Steuern (7'258 × 0,25). Bei einem tieferen Einkommen ist die Ersparnis kleiner, bei einem höheren grösser. Deinen eigenen Grenzsteuersatz rechnen wir dir im Erstgespräch aus.

## Lücke aus 2025? So funktioniert der 3a-Einkauf

Seit dem 1. Januar 2025 kannst du Jahre, in denen du nicht den vollen Betrag einbezahlt hast, später nachzahlen. Der erste Einkauf ist im Jahr 2026 möglich, und zwar für die Lücke aus 2025.

Die Regeln laut Bundesamt für Sozialversicherungen:

1. **Nur Lücken ab 2025:** Ältere Jahre lassen sich nicht nachzahlen. Eine Lücke kannst du bis zu zehn Jahre später schliessen.
2. **Erst das laufende Jahr voll:** Du musst im Jahr des Einkaufs zuerst den vollen ordentlichen Beitrag einzahlen.
3. **Erwerbseinkommen in beiden Jahren:** Du brauchst ein AHV-pflichtiges Erwerbseinkommen in der Schweiz im Jahr der Lücke und im Jahr des Einkaufs.
4. **Ein Einkauf pro Jahr:** Er ist höchstens so hoch wie der «kleine» Beitrag des Einkaufsjahres, auch wenn du keine Pensionskasse hast.
5. **Voll abziehbar:** Der Einkauf ist wie die ordentliche Einzahlung vollständig vom Einkommen abziehbar.

Für den Einkauf verlangen die Anbieter in der Regel ein eigenes Formular. Frag früh nach, denn dafür gelten oft frühere Fristen als für normale Einzahlungen.

> **Aus unseren Beratungen:** Eine Lücke entsteht oft unbemerkt, etwa bei einem Stellenwechsel, einer Babypause mit kleinem Pensum oder wenn der Dauerauftrag nach einer Lohnerhöhung nie angepasst wurde. Ein Blick auf die Steuerbescheinigung 2025 deines 3a-Kontos zeigt dir sofort, ob du den Höchstbetrag erreicht hast.

## Fünf Punkte, die du jetzt erledigen kannst

1. **Kontostand prüfen:** Wie viel hast du 2026 schon einbezahlt? Die Differenz zum Höchstbetrag ist dein Spielraum.
2. **Frist deines Anbieters nachschauen** und die Zahlung rechtzeitig auslösen.
3. **Fonds-Lösung? Anlage prüfen:** Bei einer 3a-Lösung mit Wertschriften wird dein Geld erst investiert, wenn der Auftrag ausgeführt ist. Prüfe, ob neue Einzahlungen automatisch angelegt werden.
4. **Lücke 2025 klären** und, wenn möglich, den Einkauf beim Anbieter anmelden.
5. **Dauerauftrag für 2027 einrichten:** Mit elf Monatsraten à 614 Franken und einer letzten Rate von 619 Franken erreichst du genau den neuen Höchstbetrag, ohne im Dezember daran denken zu müssen, und dein Geld ist früher angelegt.

## Ein Konto oder mehrere?

Du kannst mehrere 3a-Konten oder -Depots führen. Der Höchstbetrag gilt aber für alle zusammen. Mehrere Konten haben einen Vorteil beim Bezug: Du kannst sie in verschiedenen Jahren auflösen und so die Steuer auf der Kapitalauszahlung verteilen. Wie gross dieser Effekt ist, hängt vom Kanton ab. Deshalb lohnt sich der Entscheid im Gesamtbild mit Pensionskasse, Eigenheim und Pensionierung.

## Fazit

Die Säule 3a ist eines der wenigen Instrumente, mit denen du ohne grossen Aufwand jedes Jahr Steuern sparst und gleichzeitig für später vorsorgst. Entscheidend sind drei Dinge: rechtzeitig einzahlen, den Höchstbetrag kennen und Lücken nachzahlen, solange du darfst. Wenn du unsicher bist, ob sich ein Einkauf für dich lohnt oder wie viele Konten sinnvoll sind, schauen wir das gemeinsam an.`,
    faq: [
      {
        question: "Kann ich am 31. Dezember noch in die Säule 3a einzahlen?",
        answer:
          "Entscheidend ist, dass die Zahlung im selben Jahr beim Anbieter eintrifft. Viele Anbieter nehmen Aufträge nur bis zum 29. oder 30. Dezember an. Prüfe die Frist deiner Bank oder Versicherung und zahl lieber ein paar Tage früher ein.",
      },
      {
        question: "Wie hoch ist der 3a-Höchstbetrag 2027?",
        answer:
          "Ab 2027 kannst du mit Pensionskasse höchstens 7'373 Franken einzahlen. Ohne Pensionskasse sind es 20 % des Erwerbseinkommens, höchstens 36'864 Franken. 2026 gelten noch 7'258 bzw. 36'288 Franken.",
      },
      {
        question: "Kann ich verpasste 3a-Einzahlungen nachholen?",
        answer:
          "Ja, aber nur für Lücken ab dem Jahr 2025. Du musst im Einkaufsjahr zuerst den vollen ordentlichen Beitrag einzahlen und in beiden Jahren ein AHV-pflichtiges Erwerbseinkommen in der Schweiz haben. Pro Jahr ist ein Einkauf bis zur Höhe des kleinen Beitrags möglich.",
      },
      {
        question: "Was passiert, wenn ich zu viel in die Säule 3a einzahle?",
        answer:
          "Der Teil über dem Höchstbetrag ist nicht abziehbar. Der Anbieter zahlt ihn dir zurück. Plane deshalb mit dem genauen Höchstbetrag und runde nicht auf.",
      },
      {
        question: "Lohnt sich ein Dauerauftrag für die Säule 3a?",
        answer:
          "Ja, für die meisten. Mit monatlichen Raten verpasst du keine Frist, und bei einer Lösung mit Wertschriften ist dein Geld früher angelegt als bei einer Einzahlung im Dezember.",
      },
    ],
    sources: [
      { label: "Bundesamt für Sozialversicherungen: Die dritte Säule (Höchstbeträge, Einkauf)", href: "https://www.bsv.admin.ch/de/die-dritte-saeule" },
      { label: "PostFinance: Wie viel und bis wann du in die Säule 3a einzahlen kannst (Fristen 2026)", href: "https://www.postfinance.ch/de/blog/geld-einfach-erklaert/saeule-3a-einzahlen.html" },
    ],
  },
];
