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
    slug: "quellensteuer-zurueckfordern-antrag-31-maerz",
    title: "Quellensteuer zurückfordern: Lohnt sich der Antrag bis zum 31. März 2027?",
    excerpt:
      "Mit einer nachträglichen ordentlichen Veranlagung holst du Abzüge wie die Säule 3a nach. Der Antrag gilt aber auch für die Folgejahre. So prüfst du vorher, ob er sich lohnt.",
    category: "Steuern",
    date: "2026-12-31",
    readingMinutes: 7,
    image: blogImages.quellensteuer,
    keyPoints: [
      "Für das Steuerjahr 2026 musst du den Antrag bis zum 31. März 2027 einreichen. Diese Frist lässt sich nicht verlängern.",
      "Einzahlungen in die Säule 3a, Einkäufe in die Pensionskasse und höhere Berufskosten kannst du nur mit einer nachträglichen ordentlichen Veranlagung (NOV) abziehen.",
      "Wohnst du in der Schweiz, gilt der Antrag auch für alle folgenden Jahre, bis deine Quellensteuerpflicht endet. In Kantonen wie Zürich, Bern und Freiburg kannst du ihn ausdrücklich nicht zurückziehen.",
      "Die NOV kann auch zu einer Nachzahlung führen, etwa in einer Gemeinde mit hohem Steuerfuss. Rechne deshalb vorher.",
      "Verdienst du brutto 120'000 Franken oder mehr im Jahr, ist die NOV obligatorisch.",
    ],
    body: `Dir wird die Steuer jeden Monat direkt vom Lohn abgezogen, und du fragst dich, ob du einen Teil davon zurückbekommst? Das ist möglich, wenn du Abzüge hast, die im Quellensteuertarif fehlen. Automatisch passiert es aber nicht: Du musst bis zum 31. März einen Antrag stellen.

Bevor du ihn abschickst, solltest du rechnen. Der Antrag bindet dich nämlich über das eine Jahr hinaus, und nicht immer kommt Geld zurück.

## Wer zahlt in der Schweiz Quellensteuer?

Quellensteuer zahlst du, wenn du in der Schweiz wohnst und arbeitest, aber weder den Schweizer Pass noch die Niederlassungsbewilligung C hast. Dein Arbeitgeber zieht sie vom Lohn ab und überweist sie dem Kanton.

**Nicht** an der Quelle besteuert wirst du, wenn deine Ehepartnerin oder dein Ehepartner den Schweizer Pass oder die C-Bewilligung hat und in der Schweiz wohnt. Dasselbe gilt bei einer eingetragenen Partnerschaft. Dann füllst du eine normale Steuererklärung aus.

Auch wer im Ausland wohnt und hier arbeitet, kann quellensteuerpflichtig sein. Für diese Personen gelten eigene Regeln, die wir weiter unten kurz erklären.

## Welche Abzüge fehlen im Quellensteuertarif?

Der Tarif berücksichtigt deinen Zivilstand, deine Kinder und Pauschalen für typische Ausgaben. Beim Bund sind 2026 zum Beispiel 800 Franken Fahrkosten und 3'200 Franken für auswärtiges Essen eingerechnet. Was darüber hinausgeht, kennt der Tarif nicht.

| Im Tarif pauschal enthalten | Nur mit NOV abziehbar |
| --- | --- |
| AHV, ALV und Unfallversicherung | Einzahlungen in die **Säule 3a** |
| Ordentliche Beiträge an die Pensionskasse | Freiwillige **Einkäufe in die Pensionskasse** |
| Pauschale für Berufskosten | **Effektive Berufskosten**, wenn sie höher sind |
| Pauschale für Versicherungen | **Weiterbildung** und **Kinderbetreuung** durch Dritte |
| Kinderabzug je nach Tarif | **Alimente**, **Schuldzinsen** und selbst bezahlte **Krankheitskosten** |

Für viele dieser Abzüge gibt es Höchstbeträge oder einen Selbstbehalt, und sie unterscheiden sich je nach Kanton.

Bis Ende 2020 konntest du die Säule 3a noch mit einer einfachen Tarifkorrektur geltend machen. Das geht nicht mehr. Seit 2021 brauchst du dafür die NOV.

## Was ist die nachträgliche ordentliche Veranlagung?

Mit der nachträglichen ordentlichen Veranlagung, kurz NOV, füllst du eine Steuererklärung aus wie alle anderen. Das Steueramt berechnet deine Steuern neu und rechnet die bezahlte Quellensteuer ohne Zins an. Hast du zu viel bezahlt, bekommst du die Differenz zurück. Hast du zu wenig bezahlt, zahlst du nach.

In der Steuererklärung gibst du dein **weltweites** Einkommen und Vermögen an, also auch Konten oder eine Wohnung im Ausland.

### Wann ist die NOV obligatorisch?

Wohnst du in der Schweiz, wirst du in diesen Fällen auf jeden Fall ordentlich veranlagt:

- **Bruttolohn ab 120'000 Franken im Jahr:** Bei Ehepaaren zählen die Löhne nicht zusammen. Es reicht aber, wenn eine Person die Grenze erreicht.
- **Weitere Einkünfte ab 3'000 Franken**, die nicht an der Quelle besteuert werden, zum Beispiel aus Vermietung oder Wertschriften.
- **Vermögen über der kantonalen Grenze:** Im Kanton Zürich sind es 80'000 Franken, für Ehepaare 160'000 Franken. Andere Kantone haben andere Grenzen.

Bei zusätzlichen Einkünften oder Vermögen musst du dich selbst melden. Im Kanton Zürich gilt auch dafür der 31. März. Zudem brauchst du dort eine NOV, wenn du die Verrechnungssteuer zurückfordern möchtest.

## Lohnt sich der Antrag für dich?

Entscheidend sind zwei Dinge: wie hoch deine zusätzlichen Abzüge sind und wo du wohnst.

### Warum der Wohnort so wichtig ist

Der Quellensteuertarif ist innerhalb eines Kantons überall gleich. Bei der NOV zählt dagegen der Steuerfuss deiner Gemeinde. Der Kanton Aargau zeigt, wie gross der Unterschied sein kann: Im Tarif 2026 ist ein Gemeindesteuerfuss von 104 % eingerechnet.

| Gemeinde (Aargau, 2026) | Steuerfuss |
| --- | --- |
| Oberwil-Lieli | 48 % |
| Baden | 89 % |
| **Im Quellensteuertarif eingerechnet** | **104 %** |
| Ammerswil und Mellikon | 127 % |

In Baden wirkt der tiefere Steuerfuss bei einer NOV zu deinen Gunsten. In Ammerswil oder Mellikon müssen deine Abzüge zuerst den höheren Steuerfuss ausgleichen, bevor du etwas zurückbekommst.

### Ein Beispiel zum Mitrechnen

> **Rechenbeispiel (Annahme):** Du hast 2026 den Höchstbetrag von 7'258 Franken in die Säule 3a einbezahlt. Bei einem Grenzsteuersatz von 20 % senkt das deine Steuern um rund 1'450 Franken. Liegt die ordentliche Steuer in deiner Gemeinde ohne diesen Abzug 500 Franken über der Quellensteuer, bleiben dir rund 950 Franken. Zahlst du im nächsten Jahr nichts in die Säule 3a ein, zahlst du 500 Franken nach.

| Spricht eher für den Antrag | Spricht eher dagegen |
| --- | --- |
| Du zahlst **jedes Jahr** in die Säule 3a ein | Du hast nur **einmal** einen kleinen Abzug |
| Du planst Einkäufe in die Pensionskasse | Deine Gemeinde hat einen hohen Steuerfuss |
| Du hast hohe Kosten für Arbeitsweg, Kinderbetreuung oder Weiterbildung | Deine Ausgaben liegen im Rahmen der Pauschalen |

> **Unser Tipp aus der Praxis:** Rechne nicht nur 2026, sondern auch ein Jahr ohne besondere Abzüge. Nutze dafür den Steuerrechner deines Kantons und vergleiche das Ergebnis mit der Quellensteuer auf deinem Lohnausweis. Erst wenn beide Jahre für dich stimmen, reichst du den Antrag ein.

## Kannst du den Antrag wieder zurückziehen?

Rechne nicht damit. Die Kantone Zürich, Bern und Freiburg halten ausdrücklich fest, dass ein eingereichter Antrag nicht zurückgezogen werden kann.

Wohnst du in der Schweiz, wirst du danach **jedes Jahr** ordentlich veranlagt, bis deine Quellensteuerpflicht endet. Das ist zum Beispiel der Fall, wenn du die C-Bewilligung erhältst. Der Arbeitgeber zieht dir die Quellensteuer bis dahin weiterhin ab, und du füllst zusätzlich jedes Jahr eine Steuererklärung aus.

> **Aus unseren Beratungen:** Typisch sind zwei Situationen. Die einen zahlen seit Jahren in die Säule 3a ein und wissen nicht, dass sie den Abzug ohne Antrag gar nicht erhalten. Die anderen möchten wegen einer einzelnen Weiterbildung rasch einen Antrag stellen und merken erst beim Rechnen, dass sie in den Folgejahren draufzahlen könnten. In beiden Fällen hilft ein Vergleich über mehrere Jahre.

## Wie stellst du den Antrag bis zum 31. März 2027?

1. **Unterlagen sammeln:** Lohnausweis 2026, Bescheinigung der Säule 3a oder der Pensionskasse und Belege für weitere Abzüge.
2. **Vergleich rechnen:** Quellensteuer gemäss Lohnausweis gegen ordentliche Steuer in deiner Gemeinde, einmal mit und einmal ohne besondere Abzüge.
3. **Antrag einreichen:** Zuständig ist dein Wohnkanton. In Zürich läuft der Antrag online über ZHServices, im Aargau seit 2026 über den eService NOV. Andere Kantone haben ein Formular.
4. **Bestätigung aufbewahren:** So kannst du belegen, dass du rechtzeitig warst.
5. **Steuererklärung ausfüllen:** Du erhältst sie nach dem Antrag vom Steueramt. Die Belege reichst du erst dann ein.
6. **Veranlagung prüfen:** Ist etwas falsch, hast du in der Regel 30 Tage Zeit für eine Einsprache.

Verlässt du die Schweiz vor dem 31. März, musst du den Antrag spätestens bis zu deiner Abmeldung stellen.

### Nur der Tarif ist falsch? Dann reicht eine Korrektur

Vielleicht hat dein Arbeitgeber einen falschen Tarif oder einen falschen Bruttolohn verwendet, etwa weil er von deinem Kind nichts wusste. Dann brauchst du keine NOV. Du beantragst eine **Neuberechnung der Quellensteuer**, in Zürich «Quellensteuerkorrektur» genannt. Auch hier gilt der 31. März des Folgejahres.

Zusätzliche Abzüge kannst du damit nicht geltend machen. Dafür bindet dich die Korrektur auch nicht für die Folgejahre.

### Du wohnst im Ausland?

Dann kannst du eine NOV in der Regel nur verlangen, wenn mindestens 90 % der weltweiten Einkünfte in der Schweiz steuerbar sind, bei Ehepaaren zusammen gerechnet. Den Antrag stellst du jedes Jahr neu.

## Fazit

Die NOV lohnt sich vor allem, wenn du regelmässig hohe Abzüge hast und deine Gemeinde keinen hohen Steuerfuss hat. Für einen einmaligen kleinen Abzug kann sie dich über die Jahre mehr kosten, als sie bringt. Rechne deshalb im Januar oder Februar in Ruhe nach und warte nicht bis Ende März.

Willst du deine Abzüge für 2027 planen? Lies dazu unsere Beiträge zur [Säule 3a](/blog/saeule-3a-vor-jahresende-checkliste) und zum [Einkauf in die Pensionskasse](/blog/pensionskasse-einkauf-vor-jahresende). Bei der [Steuererklärung](/services/steuererklarung) und deiner [Altersvorsorge](/services/altersvorsorge) unterstützen wir dich gerne. Im kostenlosen Erstgespräch klären wir, wo du stehst.`,
    faq: [
      {
        question: "Bis wann muss ich die NOV für 2026 beantragen?",
        answer:
          "Bis zum 31. März 2027 bei der Steuerverwaltung deines Wohnkantons. Die Frist kann nicht verlängert werden, und verspätete Anträge werden nicht behandelt. Ziehst du vorher ins Ausland, musst du den Antrag spätestens bis zur Abmeldung stellen.",
      },
      {
        question: "Kann ich die Säule 3a abziehen, wenn ich Quellensteuer zahle?",
        answer:
          "Ja, aber nur mit einer nachträglichen ordentlichen Veranlagung. Der Quellensteuertarif berücksichtigt die Säule 3a nicht, und eine einfache Tarifkorrektur reicht seit 2021 nicht mehr aus.",
      },
      {
        question: "Muss ich nach dem Antrag jedes Jahr eine Steuererklärung ausfüllen?",
        answer:
          "Ja, wenn du in der Schweiz wohnst. Du wirst bis zum Ende deiner Quellensteuerpflicht jedes Jahr nachträglich ordentlich veranlagt. Wohnst du im Ausland, stellst du den Antrag jedes Jahr neu.",
      },
      {
        question: "Kann ich mit der NOV auch mehr Steuern zahlen?",
        answer:
          "Ja. Bei der NOV zählt der Steuerfuss deiner Gemeinde statt des im Tarif eingerechneten Werts, und dein weltweites Einkommen und Vermögen wird berücksichtigt. Sind deine Abzüge klein, kann eine Nachzahlung entstehen.",
      },
      {
        question: "Ab welchem Lohn ist die Steuererklärung trotz Quellensteuer Pflicht?",
        answer:
          "Ab einem Bruttolohn von 120'000 Franken im Jahr, wenn du in der Schweiz wohnst. Bei Ehepaaren werden die Löhne nicht zusammengezählt, es genügt aber, wenn eine Person die Grenze erreicht. Auch weitere Einkünfte ab 3'000 Franken oder ein Vermögen über der kantonalen Grenze führen dazu.",
      },
      {
        question: "Was passiert, wenn ich die C-Bewilligung erhalte?",
        answer:
          "Ab dem Folgemonat wird dir keine Quellensteuer mehr abgezogen. Du wirst für das ganze Jahr ordentlich veranlagt und füllst eine Steuererklärung aus. Die bereits bezahlte Quellensteuer wird ohne Zins angerechnet.",
      },
    ],
    sources: [
      { label: "Eidgenössische Steuerverwaltung: Quellensteuer (Fragen und Antworten zu Säule 3a, Frist, Folgejahren)", href: "https://www.estv.admin.ch/de/quellensteuer" },
      { label: "Eidgenössische Steuerverwaltung: Berechnungsgrundlagen der Quellensteuertarife 2026 (Pauschalen beim Bund)", href: "https://www.estv.admin.ch/dam/de/sd-web/nuQbhdzXDPm0/qst-berechnungsgrundlagen-2026-de.pdf" },
      { label: "Kanton Zürich: Quellensteuerpflichtige Personen (Pflicht, Ehe, Grenzen, Wohnsitz im Ausland)", href: "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/Quellensteuerpflichtige-Personen.html" },
      { label: "Kanton Zürich: Nachträgliche ordentliche Veranlagung beantragen (Abzüge, Frist, Vorgehen)", href: "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/nachtraegliche-ordentliche-veranlagung-oder-quellensteuerkorrekt.html" },
      { label: "Kanton Zürich, Steuerbuch: Merkblatt Quellenbesteuerung von Arbeitnehmerinnen und Arbeitnehmern (Rückzug, Folgejahre, C-Bewilligung)", href: "https://www.zh.ch/de/steuern-finanzen/steuern/treuhaender/steuerbuch/steuerbuch-definition/zstb-87-3.html" },
      { label: "Kanton Zürich: Quellensteuerkorrektur beantragen", href: "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/quellensteuerkorrektur-beantragen.html" },
      { label: "Kanton Bern: Merkblatt nachträgliche ordentliche Veranlagung (Rückzug, Folgejahre)", href: "https://www.sv.fin.be.ch/content/dam/sv_fin/dokumente/de/info_10minuten/info-nov_de.pdf" },
      { label: "Kanton Freiburg: Infos für quellensteuerpflichtige Personen (Rückzug, Einsprache)", href: "https://www.fr.ch/de/steuern/quellensteuer/quellensteuerpflichtige-person-qsp" },
      { label: "Kanton Thurgau, Steuerpraxis (Stand 2026): Grundsätze der nachträglichen ordentlichen Veranlagung", href: "https://steuerpraxis.tg.ch/steuerpraxis/2026-09/stp-113-nr-1-grundsatze-der-nachtraglich-ordentlichen-veranlagung" },
      { label: "Kanton Aargau: Berechnungsgrundlagen Quellensteuertarif 2026 (Gemeindesteuerfuss 104 %)", href: "https://www.ag.ch/media/kanton-aargau/dfr/dokumente/steuern/quellensteuer/quellensteuer-arbeitgebende/qust-tarife-und-wegleitungen/qust-berechnungsgrundlagen-tarife-2026.pdf" },
      { label: "Kanton Aargau: Gemeinde- und Kirchensteuerfüsse 2026", href: "https://www.ag.ch/media/kanton-aargau/dfr/dokumente/steuern/natuerliche-personen/steuerberechnung-tarife-natuerliche-personen/gemeinde-und-kirchensteuerf-sse-2026-v5.pdf" },
      { label: "Kanton Aargau: Quellensteuerverfahren 2026 (eService NOV)", href: "https://www.ag.ch/media/kanton-aargau/dfr/dokumente/steuern/quellensteuer/quellensteuer-arbeitgebende/qust-merkblaetter-publikationen/quellensteuerverfahren-2026.pdf" },
    ],
  },
  {
    slug: "praemienverbilligung-2027-anspruch-antrag",
    title: "Prämienverbilligung 2027: Habe ich Anspruch und wie beantrage ich sie?",
    excerpt:
      "Wer Anspruch auf Prämienverbilligung hat, welche Einkommensgrenzen im Kanton Zürich gelten, welche Fristen 2027 noch laufen und was du tust, wenn kein Formular kommt.",
    category: "Versicherungen",
    date: "2026-12-31",
    readingMinutes: 7,
    image: blogImages.krankenkasse,
    keyPoints: [
      "Prämienverbilligung bekommst du, wenn dein Einkommen und dein Vermögen unter den Grenzen deines Wohnkantons liegen. Diese Grenzen unterscheiden sich stark.",
      "Je nach Kanton kommt das Geld automatisch, nach einem zugeschickten Formular oder nur auf deinen eigenen Antrag.",
      "Auch die Fristen sind verschieden: Im Aargau endet sie für 2027 bereits am 31. Dezember 2026, im Kanton Zürich erst am 31. März 2028.",
      "Im Kanton Zürich kannst du die Verbilligung für 2026 noch bis zum 31. März 2027 beantragen.",
      "Ausbezahlt wird direkt an deine Krankenkasse. Steigt dein Einkommen, musst du das melden, sonst droht eine Rückforderung.",
    ],
    body: `Die erste Prämienrechnung des Jahres liegt im Briefkasten, und sie ist wieder höher als im Vorjahr. Du fragst dich, ob dir der Staat einen Teil davon bezahlt? Das kann gut sein, auch wenn du arbeitest und keine Sozialhilfe beziehst.

Die Krankenkassenprämien steigen 2027 im Schnitt um rund 5 %. Gleichzeitig zahlen Bund und Kantone jedes Jahr Milliarden an Verbilligungen aus, 2025 waren es rund 7,3 Milliarden Franken. In vielen Kantonen musst du dafür aber selbst aktiv werden. Hier siehst du, wie du deinen Anspruch prüfst und welche Frist für dich gilt.

## Was ist die Prämienverbilligung?

Die individuelle Prämienverbilligung, kurz IPV, ist ein Beitrag an deine obligatorische Grundversicherung. Sie ist für Personen in bescheidenen wirtschaftlichen Verhältnissen gedacht. Bund und Kantone bezahlen sie gemeinsam.

Das Geld geht direkt an deine Krankenkasse, und deine Rechnung wird entsprechend tiefer. Zusatzversicherungen werden nicht verbilligt.

Für Familien gibt es eine Mindestregel, die in der ganzen Schweiz gilt. Bei unteren und mittleren Einkommen müssen die Kantone die Prämien so senken:

- **Kinder:** um mindestens 80 %
- **Junge Erwachsene in Ausbildung:** um mindestens 50 %

## Habe ich Anspruch auf Prämienverbilligung?

Das entscheidet dein Wohnkanton. Er schaut auf dein Einkommen, dein Vermögen und deine Familiensituation. Basis sind meist Steuerdaten, die zwei bis drei Jahre alt sind.

Wie hoch die Grenzen liegen können, zeigt der Kanton Zürich. Für 2027 gelten in der Prämienregion 1, zu der auch die Stadt Zürich gehört, diese Werte für Personen über 25 Jahre:

| Haushalt (Region 1, über 25 Jahre) | Einkommensgrenze 2027 |
| --- | --- |
| Alleinstehend, ohne Kinder | 59'420 Franken |
| Alleinerziehend, 1 Kind | 73'700 Franken |
| Alleinerziehend, 2 Kinder | 88'000 Franken |
| Verheiratet, ohne Kinder | 94'670 Franken |
| Verheiratet, 1 Kind | 106'040 Franken |
| Verheiratet, 2 Kinder | 117'420 Franken |

In den Regionen 2 und 3 und für Personen bis 25 Jahre sind die Grenzen tiefer. Der Regierungsrat kann die Berechnungsgrundlagen zudem bis im Herbst 2027 noch anpassen.

Andere Kantone sind strenger. Im Kanton Bern liegt die Grenze 2027 bei 36'000 Franken für Erwachsene ohne Kinder und bei 50'000 Franken für Familien.

### Welches Einkommen zählt?

Nicht dein Bruttolohn und auch nicht einfach dein steuerbares Einkommen. Jeder Kanton rechnet mit einem **massgebenden Einkommen**. In Zürich startest du bei deinen Einkünften, ziehst die Abzüge der Steuererklärung ab und rechnest einige davon wieder dazu:

- Einzahlungen in die Säule 3a
- in der Steuererklärung abgezogene Beiträge an die 2. Säule, zum Beispiel Einkäufe in die Pensionskasse
- 10 % des Vermögens über dem Freibetrag von 75'000 Franken, bei Verheirateten und Alleinerziehenden 150'000 Franken

Eine Einzahlung in die [Säule 3a](/blog/saeule-3a-vor-jahresende-checkliste) senkt also deine Steuern, erhöht in Zürich aber nicht deine Prämienverbilligung.

### Spielt das Vermögen eine Rolle?

Ja. Im Kanton Zürich hast du ab einem gewissen Vermögen keinen Anspruch mehr, auch wenn du wenig verdienst. Die Grenze liegt bei 150'000 Franken für Alleinstehende und bei 300'000 Franken für Verheiratete und Alleinerziehende.

## Wie hoch ist die Prämienverbilligung?

Auch das regelt jeder Kanton selbst. Zürich nimmt eine Referenzprämie und zieht davon deinen Eigenanteil ab. Der Eigenanteil ist ein fester Prozentsatz deines massgebenden Einkommens:

| Eigenanteil im Kanton Zürich | Verheiratet / alle anderen |
| --- | --- |
| 2026 | 11,0 % / 8,8 % |
| 2027 | 11,8 % / 9,4 % |

> **Rechenbeispiel (Annahme):** Du bist alleinstehend, wohnst in der Region 1 und hast 2026 ein massgebendes Einkommen von 40'000 Franken. Die Referenzprämie beträgt 5'776 Franken, dein Eigenanteil 3'520 Franken (40'000 × 8,8 %). Das ergibt eine Prämienverbilligung von 2'256 Franken für das Jahr, also 188 Franken pro Monat.

Zürich zahlt zuerst nur 80 % des berechneten Betrags aus. Abgerechnet wird, sobald deine definitiven Steuerdaten für das betreffende Jahr vorliegen. Dann bekommst du den Rest oder zahlst etwas zurück.

## Bis wann muss ich den Antrag stellen?

Hier gehen die Kantone am weitesten auseinander. Diese Auswahl gibt dir einen Überblick:

| Kanton | Frist und Ablauf |
| --- | --- |
| **Zürich** | für 2027 bis 31. März 2028, für 2026 bis 31. März 2027 |
| **Aargau** | für 2027 bis 31. Dezember 2026, danach nicht mehr möglich |
| **Luzern** | für 2027 bis 31. Oktober 2026; bei späterer Anmeldung Anspruch erst ab dem Folgemonat |
| **Bern** | meist automatisch; wer nichts erhält, stellt selbst einen Antrag |
| **Zug** | 30. April; Schreiben mit Login bis Mitte Februar |
| **St. Gallen*** | 31. März |
| **Glarus*** | 31. Januar; bei späterer Anmeldung Anspruch erst ab dem Folgemonat |
| **Schaffhausen*** | 30. April |
| **Solothurn*** | 31. Juli; bei Quellensteuer 31. Dezember |
| **Basel-Stadt*** | keine Frist, die Prämie sinkt ab dem Folgemonat |

*Bei den Kantonen mit Stern stammt die Angabe aus den Unterlagen für 2026. Prüfe das Datum für 2027 auf der Webseite deines Kantons. Dein Kanton fehlt in der Tabelle? Die zuständige Stelle findest du in der Liste des Bundes, die wir unten bei den Quellen verlinken.*

> **Unser Tipp aus der Praxis:** Wohnst du im Kanton Zürich und hast für 2026 nichts beantragt? Dann prüfe beide Jahre auf einmal. Der Antrag für 2026 ist noch bis zum 31. März 2027 möglich, und du brauchst dafür fast die gleichen Unterlagen.

## Was mache ich, wenn ich kein Formular bekommen habe?

Kein Brief heisst nicht, dass du keinen Anspruch hast. Die Kantone wählen die Empfänger anhand älterer Steuerdaten aus. Verdienst du heute weniger als damals oder bist du neu zugezogen, kann dich das System übersehen.

1. **Grenze prüfen:** Viele Kantone haben einen Online-Rechner. Halte deine letzte Steuererklärung bereit.
2. **Antrag selbst stellen:** Zuständig ist je nach Kanton die Ausgleichskasse, die SVA, ein Amt oder die Gemeinde. In Zürich gibt es dafür eine Online-Nachmeldung.
3. **Unterlagen beilegen:** Krankenkassenpolice, letzte Steuererklärung, bei Quellensteuer der Lohnausweis, bei jungen Erwachsenen die Ausbildungsbestätigung.
4. **Prämien weiter bezahlen:** In Zürich kann der Entscheid bis zu sechs Monate dauern. Bis dahin schuldest du deiner Kasse die volle Prämie.
5. **Nächstes Jahr wieder daran denken:** In Zürich und Glarus zum Beispiel musst du den Antrag jedes Jahr neu stellen.

Beziehst du Ergänzungsleistungen, brauchst du in Kantonen wie Zürich, Aargau, Zug und Glarus keinen eigenen Antrag. Fallen die Ergänzungsleistungen weg, musst du dich selbst anmelden.

## Was gilt, wenn sich mein Einkommen oder meine Familie ändert?

Die Steuerdaten hinken deinem Leben hinterher. Darum kannst und musst du grössere Änderungen melden.

- **Du verdienst weniger,** etwa wegen eines kleineren Pensums oder Arbeitslosigkeit: Verlange eine neue Berechnung. In Zürich geht das ab 10'000 Franken Unterschied beim Bruttoeinkommen, in Luzern ab einer Verschlechterung von mehr als 25 %.
- **Du verdienst mehr:** In Zürich meldest du das ebenfalls ab 10'000 Franken Unterschied. Im Aargau gilt eine Meldepflicht innert 60 Tagen, wenn dein Einkommen um 20 % oder 20'000 Franken steigt.
- **Du erbst oder verkaufst ein Haus:** Auch mehr Vermögen kann den Anspruch beenden.
- **Du bekommst ein Kind:** Bist du in Zürich bereits anspruchsberechtigt, läuft die Verbilligung für das Kind ab dem Monat nach der Geburt automatisch.
- **Du ziehst in einen anderen Kanton:** In Zürich zählt, wo du am 1. Januar wohnst.

Wechselst du nur die Krankenkasse, musst du das in Zürich und im Aargau nicht melden. Die bisherige Kasse informiert die zuständige Stelle.

> **Aus unseren Beratungen:** Typisch sind zwei Situationen. Paare reduzieren nach der Geburt eines Kindes ihr Pensum und denken nicht daran, dass sie mit dem tieferen Einkommen Anspruch haben könnten. Und junge Erwachsene schliessen ihre Ausbildung ab, verdienen plötzlich deutlich mehr und erhalten später eine Rückforderung. In beiden Fällen hilft es, die Prämienverbilligung bei jeder grösseren Veränderung kurz zu prüfen.

## Fazit

Ob du Anspruch hast, findest du in wenigen Minuten heraus. Entscheidend sind dein Wohnkanton, dein massgebendes Einkommen und die Frist. Warte nicht auf ein Formular, sondern prüfe deinen Anspruch selbst, vor allem wenn du heute weniger verdienst als vor zwei oder drei Jahren.

Reicht es nicht für eine Verbilligung, kannst du trotzdem sparen: mit der passenden Franchise, einem anderen Modell oder einer günstigeren Kasse. Mehr dazu liest du im Beitrag [Schweizer Krankenkassen](/blog/schweizer-krankenkassen-alles-was-du-wissen-musst.-7). Gerne schauen wir deine [Krankenkasse](/services/krankenkasse), dein [Budget](/services/budgetplanung) und deine [Steuererklärung](/services/steuererklarung) gemeinsam an.`,
    faq: [
      {
        question: "Wer hat Anspruch auf Prämienverbilligung?",
        answer:
          "Personen mit obligatorischer Krankenversicherung, deren Einkommen und Vermögen unter den Grenzen ihres Wohnkantons liegen. Im Kanton Zürich liegt die Einkommensgrenze 2027 für Alleinstehende über 25 Jahre ohne Kinder in der Region 1 bei 59'420 Franken.",
      },
      {
        question: "Bekomme ich die Prämienverbilligung automatisch?",
        answer:
          "Das hängt vom Kanton ab. In Bern läuft es meist automatisch über die Steuerdaten. In Zürich, im Aargau und in Luzern musst du einen Antrag stellen, auch wenn du vom Kanton Post erhalten hast.",
      },
      {
        question: "Kann ich Prämienverbilligung rückwirkend beantragen?",
        answer:
          "In einigen Kantonen ja. Im Kanton Zürich kannst du den Antrag für 2026 noch bis zum 31. März 2027 stellen. Im Aargau ist nach Ablauf der Frist kein Antrag mehr möglich.",
      },
      {
        question: "Wird mir die Prämienverbilligung aufs Konto überwiesen?",
        answer:
          "Nein. Der Kanton zahlt sie direkt an deine Krankenkasse. Diese zieht den Betrag von deiner Prämienrechnung ab.",
      },
      {
        question: "Muss ich Prämienverbilligung zurückzahlen?",
        answer:
          "Ja, wenn du zu viel erhalten hast, zum Beispiel weil dein Einkommen gestiegen ist. Im Kanton Zürich wird der Betrag nach der definitiven Steuerveranlagung neu berechnet und die Differenz über die Krankenkasse abgerechnet.",
      },
      {
        question: "Bekommen junge Erwachsene in Ausbildung Prämienverbilligung?",
        answer:
          "Oft ja. Bei unteren und mittleren Einkommen müssen die Kantone ihre Prämien um mindestens 50 % verbilligen. Im Kanton Zürich zählen dafür in der Regel auch die Steuerdaten der Eltern, selbst wenn die Kinder volljährig sind.",
      },
    ],
    sources: [
      { label: "Bundesamt für Gesundheit: Faktenblatt Prämienverbilligung (29. September 2026)", href: "https://www.bag.admin.ch/dam/de/sd-web/AkafhnrJfHSO/PG27-FB-Pr%C3%A4mienverbilligung_DE.pdf" },
      { label: "Bundesamt für Gesundheit: Prämienverbilligung (Mindestregeln für Kinder und junge Erwachsene)", href: "https://www.bag.admin.ch/de/krankenversicherung-praemienverbilligung" },
      { label: "Bundesamt für Gesundheit: Kantonale Stellen für die Prämienverbilligung (Liste 2025)", href: "https://www.bag.admin.ch/dam/de/sd-web/qWdCRIbMa780/kantonale%20Stellen%20Pr%C3%A4mienverbilligung%202025.pdf" },
      { label: "Gesundheitsdirektorenkonferenz (GDK): Prämienverbilligung in den Kantonen, Übersicht 2026", href: "https://www.gdk-cds.ch/fileadmin/docs/public/gdk/themen/krankenversicherung/praemienverbilligung/TB_IPV_Synopsis_2026.pdf" },
      { label: "Kanton Zürich: Prämienverbilligungen 2027 (Medienmitteilung vom 29. September 2026)", href: "https://www.zh.ch/de/news-uebersicht/medienmitteilungen/2026/09/kanton-legt-praemienverbilligungen-2027-fest.html" },
      { label: "SVA Zürich: Einkommens- und Vermögensgrenzen 2027", href: "https://svazurich.ch/ihr-anliegen/privatpersonen/praemienverbilligung/praemienverbilligung_2027/einkommensgrenzen-2027.html" },
      { label: "SVA Zürich: Berechnung der Prämienverbilligung (Eigenanteil, Referenzprämie, massgebendes Einkommen)", href: "https://svazurich.ch/unsere-produkte/weitere-produkte/krankenversicherung--kvg-/praemienverbilligung/leistung.html" },
      { label: "SVA Zürich: Kundeninformation Prämienverbilligung 2027 (Fristen, Auszahlung, Rückforderung)", href: "https://svazurich.ch/dam/sva-dokumente/4000_ipv/4000_vl3_ipv_kundeninformation_2027.pdf" },
      { label: "SVA Zürich: Änderungen melden", href: "https://svazurich.ch/ihr-anliegen/privatpersonen/praemienverbilligung/haeufige-fragen-zur-praemienverbilligung/aenderungen-melden.html" },
      { label: "SVA Aargau: Informationsblatt Prämienverbilligung 2027", href: "https://www.sva-aargau.ch/informationsblattpv" },
      { label: "WAS Luzern: Merkblatt Prämienverbilligung 2027", href: "https://www.was-luzern.ch/sites/default/files/documents/AK_Merkblatt_PV%202027.pdf" },
      { label: "Kanton Zug: Prämienverbilligung", href: "https://zg.ch/de/gesundheit/krankenversicherung/praemienverbilligung" },
      { label: "Kanton Glarus: Merkblatt Prämienverbilligung 2026", href: "https://www.gl.ch/public/upload/assets/63123/02%20Merkblatt%20IPV%202026.pdf?fp=1" },
      { label: "Swissinfo: Das ändert sich 2027 im Kanton Bern (Einkommensgrenzen)", href: "https://www.swissinfo.ch/ger/steuern%2c-pr%c3%a4mien%2c-w%c3%a4rmepumpen%3a-das-%c3%a4ndert-sich-2027-im-kanton-bern/92600756" },
    ],
  },
  {
    slug: "eigenmietwert-abschaffung-2029",
    title: "Eigenmietwert abgeschafft: Was gilt ab 2029 – und was solltest du bis Ende 2028 tun?",
    excerpt:
      "Ab 2029 zahlst du keine Steuern mehr auf den Eigenmietwert, verlierst aber wichtige Abzüge. Was sich ändert, wer gewinnt und wie du Renovation und Hypothek jetzt planst.",
    category: "Eigenheim",
    date: "2026-12-28",
    readingMinutes: 8,
    image: blogImages.eigenmietwert,
    keyPoints: [
      "Der Eigenmietwert fällt am 1. Januar 2029 weg. Bis und mit Steuerjahr 2028 gelten die heutigen Regeln unverändert.",
      "Gleichzeitig verschwindet für selbst bewohntes Wohneigentum der Abzug für Unterhalt, und Schuldzinsen kannst du nur noch in Ausnahmefällen abziehen.",
      "Wer zum ersten Mal ein Eigenheim kauft, darf Schuldzinsen während zehn Jahren begrenzt abziehen: Ehepaare anfangs bis 10'000 Franken, alle anderen bis 5'000 Franken.",
      "Ohnehin geplante Unterhaltsarbeiten bringen dir nur noch bis Ende 2028 einen Steuerabzug. Plane sie früh und verteile sie, wenn möglich, auf mehrere Steuerjahre.",
    ],
    body: `Du wohnst in den eigenen vier Wänden und fragst dich, was die Abschaffung des Eigenmietwerts für dich bedeutet? Die kurze Antwort: Eine Steuer fällt weg, aber mit ihr auch Abzüge, die viele heute nutzen. Ob du am Ende mehr oder weniger Steuern zahlst, hängt vor allem von deiner Hypothek und vom Zustand deines Hauses ab.

Bis zum Wechsel bleiben noch zwei volle Steuerjahre: 2027 und 2028. Das ist genug Zeit, um gut zu planen, aber zu wenig, um es lange aufzuschieben.

## Was ist der Eigenmietwert, und ab wann fällt er weg?

Der Eigenmietwert ist ein fiktives Einkommen. Er entspricht dem Betrag, den du als Miete einnehmen könntest, wenn du dein Haus oder deine Wohnung nicht selbst bewohnen würdest. Diesen Betrag versteuerst du heute zusätzlich zu deinem Lohn.

Volk und Stände haben am 28. September 2025 Ja zur Reform gesagt. Der Bundesrat setzt sie auf den **1. Januar 2029** in Kraft. Das heisst für dich:

- **Steuerjahre 2026, 2027 und 2028:** Du deklarierst den Eigenmietwert wie bisher und darfst auch alle bisherigen Abzüge machen.
- **Ab Steuerjahr 2029:** Der Eigenmietwert entfällt bei Bund, Kanton und Gemeinde, für den Hauptwohnsitz und für selbst genutzte Ferienwohnungen.

## Welche Abzüge ändern sich ab 2029?

Der Wegfall des Eigenmietwerts hat seinen Preis. Diese Tabelle zeigt dir den Vergleich für selbst bewohntes Wohneigentum:

| Bis Ende 2028 | Ab 2029 |
| --- | --- |
| **Eigenmietwert** wird als Einkommen besteuert | entfällt |
| **Unterhalt** (z. B. Malerarbeiten, Reparaturen) ist abziehbar, effektiv oder pauschal | nicht mehr abziehbar |
| **Hypothekarzinsen** sind bis zur gesetzlichen Obergrenze abziehbar | nicht mehr abziehbar, ausser beim Ersterwerb oder anteilig, wenn du auch Liegenschaften vermietest |
| **Energiesparen und Umweltschutz** sind abziehbar | beim Bund nicht mehr, Kantone dürfen den Abzug bis längstens 2050 weiterführen |
| **Denkmalpflegerische Arbeiten** sind abziehbar | beim Bund weiterhin abziehbar |

Die Vermögenssteuer bleibt, wie sie ist: Deine Liegenschaft zählt zum Vermögen, die Hypothek ziehst du als Schuld ab.

### Du vermietest eine Wohnung?

Dann versteuerst du die Mieteinnahmen weiterhin und darfst den Unterhalt dieser Liegenschaft weiter abziehen. Schuldzinsen sind aber nur noch anteilig abziehbar, nämlich im Verhältnis deiner vermieteten Liegenschaften zu deinem gesamten Vermögen.

Ein Beispiel aus dem Faktenblatt des Bundes: Machen vermietete Liegenschaften 80 % deines Vermögens aus, sind von 10'000 Franken Schuldzinsen noch 8'000 Franken abziehbar.

### Du hast eine Ferienwohnung?

Auch hier fällt der Eigenmietwert weg, sofern du sie selbst nutzt. Die Kantone dürfen dafür neu eine besondere Liegenschaftssteuer auf überwiegend selbst genutzte Zweitliegenschaften einführen. Ob und wie hoch, entscheidet jeder Kanton selbst.

## Wer profitiert, und wer zahlt künftig mehr?

Entscheidend ist die Rechnung «Eigenmietwert minus Abzüge». Ist das Ergebnis heute positiv, versteuerst du ein zusätzliches Einkommen, das ab 2029 wegfällt. Ist es negativ, senkt dein Eigenheim heute deine Steuern, und dieser Vorteil verschwindet.

> **Rechenbeispiel (Annahme):** Eigenmietwert 20'000 Franken, Hypothekarzinsen 8'000 Franken, Unterhalt pauschal 4'000 Franken. Heute versteuerst du 8'000 Franken zusätzlich. Bei einem Grenzsteuersatz von 25 % sind das 2'000 Franken Steuern pro Jahr, die ab 2029 wegfallen.

| Du fährst eher besser, wenn … | Du fährst eher schlechter, wenn … |
| --- | --- |
| deine Hypothek klein oder weitgehend abbezahlt ist | deine Hypothek hoch ist und die Zinsen steigen |
| dein Haus in gutem Zustand ist | bei dir ab 2029 grosse Renovationen anstehen |
| du pensioniert bist und wenig Schulden hast | du heute hohe Abzüge machst, die den Eigenmietwert übersteigen |

Wichtig ist auch das Zinsniveau. Laut Bund zahlt bei tiefen Hypothekarzinsen eine Mehrheit der Eigenheimbesitzenden weniger Steuern als heute. Bei hohen Zinsen kehrt sich das um, weil der Schuldzinsabzug fehlt.

## Solltest du deine Renovation vor 2029 machen?

Steht eine Unterhaltsarbeit ohnehin an, spricht viel dafür, sie bis Ende 2028 abzuschliessen. Danach zahlst du sie vollständig aus versteuertem Einkommen.

> **Rechenbeispiel (Annahme):** Du lässt für 30'000 Franken Fassade und Fenster gleichwertig instand stellen. Bei einem Grenzsteuersatz von 25 % spart dir der volle Abzug bis 2028 bis zu 7'500 Franken Steuern (30'000 × 0,25). Ab 2029 sind es bei der gleichen Arbeit 0 Franken.

Eine Renovation nur wegen der Steuern lohnt sich dagegen kaum: Du gibst einen Franken aus, um einen Teil davon zurückzubekommen.

### Werterhaltend oder wertvermehrend?

Abziehbar sind nur Kosten, die den Wert deines Hauses **erhalten**, zum Beispiel ein neuer Anstrich oder der gleichwertige Ersatz einer alten Küche. Ein Wintergarten oder ein Ausbau des Dachstocks **vermehrt** den Wert und ist nicht vom Einkommen abziehbar.

Bewahre diese Belege trotzdem auf. Wertvermehrende Kosten kannst du bei einem späteren Verkauf bei der Grundstückgewinnsteuer anrechnen lassen.

### Welches Datum zählt für den Abzug?

Das regeln die Kantone in ihrer Praxis. Im Kanton Zürich zählt je nach gewählter Methode die Fälligkeit oder die Zahlung der Rechnung, und du musst bei deiner Methode bleiben. Der Kanton Thurgau hält fest, dass Vorauszahlungen für Arbeiten, die erst im Folgejahr erbracht werden, im Zahlungsjahr nicht zählen.

Verlass dich also nicht darauf, im Dezember 2028 noch schnell eine Rechnung im Voraus zu bezahlen. Sicher bist du, wenn die Arbeit bis Ende 2028 **ausgeführt, verrechnet und bezahlt** ist.

> **Unser Tipp aus der Praxis:** Verteile grössere Arbeiten auf 2027 und 2028, statt alles in ein Jahr zu legen. Wegen der Progression sparst du so oft mehr Steuern. Hol die Offerten früh ein, denn gegen Ende 2028 dürften viele Eigentümerinnen und Eigentümer gleichzeitig Handwerker suchen.

## Was gilt, wenn du zum ersten Mal ein Eigenheim kaufst?

Für den ersten Kauf in der Schweiz gibt es den Ersterwerberabzug. Du kannst damit Schuldzinsen für dein selbst bewohntes Eigenheim noch begrenzt abziehen:

- **Ehepaare:** im ersten Steuerjahr nach dem Kauf bis 10'000 Franken
- **Alle anderen:** im ersten Steuerjahr nach dem Kauf bis 5'000 Franken
- **Danach:** Der Höchstbetrag sinkt jedes Jahr um 10 % des Anfangsbetrags, bei Ehepaaren also um 1'000 Franken. Nach zehn Jahren ist Schluss.

Hast du schon vor 2029 gekauft? Dann gilt der Abzug für die verbleibenden Jahre. Der Bund nennt dieses Beispiel: Wer drei Jahre vor dem Wechsel gekauft hat, kann ihn noch sieben Jahre nutzen.

Den Weg zum ersten Eigenheim beschreiben wir im Beitrag [Zum Eigenheim in 4 Schritten](/blog/zum-eigenheim-in-4-schritten-5).

## Solltest du jetzt deine Hypothek zurückzahlen?

Heute senken Hypothekarzinsen dein steuerbares Einkommen. Ab 2029 fällt dieser Vorteil für die meisten weg. Schulden abzubauen wird damit attraktiver, ist aber nicht automatisch richtig.

Stell dir vorher diese Fragen:

1. **Bleibt genug Reserve?** Geld, das im Haus steckt, bekommst du nicht einfach zurück. Eine spätere Erhöhung der Hypothek muss die Bank erst bewilligen, was nach der Pensionierung schwieriger sein kann.
2. **Wann läuft deine Hypothek ab?** Eine Festhypothek vorzeitig zurückzuzahlen, kostet meist eine Entschädigung. Prüfe, ob du den Ablauf auf die Zeit um 2029 abstimmen kannst.
3. **Was bringt das Geld anderswo?** Einzahlungen in die [Säule 3a](/blog/saeule-3a-vor-jahresende-checkliste) oder ein [Einkauf in die Pensionskasse](/blog/pensionskasse-einkauf-vor-jahresende) sind von der Reform nicht betroffen und bleiben abziehbar.

> **Aus unseren Beratungen:** Typisch sind zwei Situationen. Paare kurz vor der Pensionierung möchten die Hypothek möglichst rasch tilgen und merken erst beim Rechnen, dass ihnen danach das flüssige Geld für die nächsten Jahre fehlt. Und junge Familien mit einem älteren Haus wissen zwar, dass Dach oder Heizung bald fällig sind, haben aber noch keinen Zeitplan. In beiden Fällen hilft eine einfache Übersicht über Hypothek, Reserven und geplante Arbeiten bis 2029.

## Checkliste: Was kannst du 2027 und 2028 tun?

1. **Zustand aufnehmen:** Welche Arbeiten stehen in den nächsten fünf bis zehn Jahren an? Trenne Werterhalt und Wertvermehrung.
2. **Kanton prüfen:** Frag bei deinem Steueramt nach, welches Datum für den Abzug zählt und ob energetische Massnahmen nach 2029 noch abziehbar bleiben.
3. **Pauschal oder effektiv vergleichen:** In vielen Kantonen kannst du jedes Jahr neu wählen. Bündle Rechnungen in einem Jahr und nimm in ruhigen Jahren die Pauschale.
4. **Stockwerkeigentum:** Sprich in der Eigentümerversammlung früh über anstehende Sanierungen und Einlagen in den Erneuerungsfonds. Wie hoch diese abziehbar sind, hängt von der kantonalen Praxis ab.
5. **Hypothek planen:** Notiere Ablaufdatum, Zinssatz und Kündigungsfrist.
6. **Belege sammeln:** für die Steuererklärung und für einen späteren Verkauf.

### Was ist noch offen?

Die Verordnung mit den Details ist noch nicht definitiv. Der Bundesrat hat dazu am 18. November 2026 eine Vernehmlassung eröffnet, die bis am 4. März 2027 läuft. Auch viele Kantone müssen ihre Gesetze noch anpassen. Wir aktualisieren diesen Beitrag, sobald mehr feststeht.

## Fazit

Die Abschaffung des Eigenmietwerts entlastet vor allem, wer wenig Schulden und ein gut unterhaltenes Haus hat. Mit hoher Hypothek oder grossem Renovationsbedarf kann die Rechnung anders aussehen. Nutze die Steuerjahre 2027 und 2028, um nötigen Unterhalt zu planen und deine Hypothek zu überdenken.

Am besten schaust du dir beides zusammen an: [Liegenschaft und Hypothek](/services/liegenschaft-finanzieren), [Steuern](/services/steuererklarung) und [Altersvorsorge](/services/altersvorsorge). Im kostenlosen Erstgespräch klären wir, wo du stehst und was sich für dich lohnt.`,
    faq: [
      {
        question: "Ab wann muss ich den Eigenmietwert nicht mehr versteuern?",
        answer:
          "Ab dem 1. Januar 2029. In den Steuererklärungen für die Jahre 2026, 2027 und 2028 deklarierst du den Eigenmietwert noch und darfst die bisherigen Abzüge machen.",
      },
      {
        question: "Kann ich Renovationen nach 2029 noch von den Steuern abziehen?",
        answer:
          "Bei selbst bewohntem Wohneigentum nicht mehr. Beim Bund bleiben nur denkmalpflegerische Arbeiten abziehbar. Für Energiesparen und Umweltschutz dürfen die Kantone einen Abzug bis längstens 2050 weiterführen. Bei vermieteten Liegenschaften bleibt der Unterhalt abziehbar.",
      },
      {
        question: "Sind Hypothekarzinsen ab 2029 noch abziehbar?",
        answer:
          "Für dein selbst bewohntes Eigenheim grundsätzlich nicht mehr. Ausnahmen sind der befristete Abzug beim ersten Kauf und ein anteiliger Abzug, wenn du auch Liegenschaften vermietest.",
      },
      {
        question: "Wie hoch ist der Ersterwerberabzug?",
        answer:
          "Im ersten Steuerjahr nach dem Kauf können Ehepaare bis 10'000 Franken und alle anderen bis 5'000 Franken Schuldzinsen abziehen. Der Höchstbetrag sinkt jedes Jahr um 10 % des Anfangsbetrags und läuft nach zehn Jahren aus.",
      },
      {
        question: "Gilt die Abschaffung auch für Ferienwohnungen?",
        answer:
          "Ja, der Eigenmietwert entfällt auch für selbst genutzte Zweitliegenschaften. Die Kantone dürfen dafür neu eine besondere Liegenschaftssteuer auf solchen Objekten einführen.",
      },
      {
        question: "Ändert sich etwas für Mieterinnen und Mieter?",
        answer:
          "Direkt kaum. Die Reform betrifft die Besteuerung von selbst genutztem Wohneigentum und die Schuldzinsabzüge. Vermieterinnen und Vermieter versteuern ihre Mieteinnahmen wie bisher.",
      },
    ],
    sources: [
      { label: "Bundesrat: Abschaffung des Eigenmietwerts auf 2029 in Kraft gesetzt (Medienmitteilung vom 1. April 2026)", href: "https://www.admin.ch/de/newnsb/yGTqBPowRqyVh0zPokW-q" },
      { label: "Bundesrat: Vernehmlassung zur Liegenschaftskostenverordnung (Medienmitteilung vom 18. November 2026)", href: "https://www.admin.ch/de/newnsb/cMRcBbv5OK0u" },
      { label: "Eidgenössisches Finanzdepartement: Reform der Wohneigentumsbesteuerung (Regeln, Auswirkungen nach Zinsniveau)", href: "https://www.efd.admin.ch/de/abstimmung-reform-wohneigentumsbesteuerung" },
      { label: "Eidgenössisches Finanzdepartement: Faktenblatt Schuldzinsenregelung (August 2025)", href: "https://www.efd.admin.ch/dam/de/sd-web/66rexPfy0QJ1/20250815-faktenblatt-schuldzinsenregelung-wohneigentumsbesteuerung-de.pdf" },
      { label: "Parlament: Bundesgesetz über den Systemwechsel bei der Wohneigentumsbesteuerung (Text vom 20. Dezember 2024)", href: "https://www.parlament.ch/centers/eparl/curia/2017/20170400/Schlussabstimmungstext%201%20SN%20D.pdf" },
      { label: "Kanton Zürich, Steuerbuch: Unterhalt von Liegenschaften (Zeitpunkt des Abzugs, Pauschale)", href: "https://www.zh.ch/de/steuern-finanzen/steuern/treuhaender/steuerbuch/steuerbuch-definition/zstb-30-3.html" },
      { label: "Kanton Thurgau, Steuerpraxis (Stand 2026): Liegenschaftsunterhalt (Zeitpunkt, Vorauszahlungen)", href: "https://steuerpraxis.tg.ch/steuerpraxis/2026-09/stp-34-nr-1-liegenschaftsunterhalt" },
      { label: "Raiffeisen: Abschaffung Eigenmietwert (Stand Oktober 2026, Stockwerkeigentum, Vermögenssteuer)", href: "https://www.raiffeisen.ch/rch/de/wissen/wohnen/aktuelle-diskussion-eigenmietwert.html" },
      { label: "PostFinance: Eigenmietwert (Amortisation, Belege für wertvermehrende Investitionen)", href: "https://www.postfinance.ch/de/blog/geld-einfach-erklaert/eigenmietwert.html" },
    ],
  },
  {
    slug: "skiunfall-welche-versicherung-zahlt",
    title: "Skiunfall: Welche Versicherung zahlt Arzt, Rettung und Lohnausfall?",
    excerpt:
      "Wer nach einem Skiunfall die Kosten übernimmt, wo bei der Rettung mit dem Helikopter Lücken bleiben, was bei einer Kollision gilt und was du vor den Skiferien prüfen solltest.",
    category: "Versicherungen",
    date: "2026-12-24",
    readingMinutes: 7,
    image: blogImages.skiunfall,
    keyPoints: [
      "Arbeitest du mindestens acht Stunden pro Woche beim gleichen Arbeitgeber, zahlt nach einem Skiunfall die Unfallversicherung deines Arbeitgebers. Sonst ist deine Krankenkasse zuständig.",
      "Die Krankenkasse übernimmt nur die Hälfte der Rettungskosten, höchstens 5'000 Franken pro Jahr, und das nur für Rettungen in der Schweiz.",
      "Die Unfallversicherung zahlt ab dem dritten Tag nach dem Unfall 80 % des versicherten Lohns. Die Krankenkasse zahlt keinen Lohnausfall.",
      "Verletzt du jemanden auf der Piste, haftest du grundsätzlich für den Schaden. Dafür ist die Privathaftpflicht da.",
      "Vor allem Kinder, Pensionierte, Selbständige und Teilzeitangestellte unter acht Stunden sollten ihre Deckung vor den Skiferien prüfen.",
    ],
    body: `Ein Sturz auf der Piste, der Helikopter kommt, das Knie ist verletzt. Wer zahlt jetzt? Die Antwort hängt vor allem davon ab, ob und wie viel du arbeitest. Hier siehst du, welche Versicherung wann zuständig ist, wo Lücken bleiben und was du vor den Skiferien in wenigen Minuten prüfen kannst.

Mit dem Thema bist du nicht allein: Laut Suva passieren in der Schweiz jedes Jahr rund 35'000 Ski- und Snowboardunfälle. Über 90 % der Unfälle auf der Piste sind Selbstunfälle, also ohne Beteiligung anderer.

## Welche Versicherung zahlt nach einem Skiunfall?

Entscheidend ist die Acht-Stunden-Regel. Arbeitest du mindestens acht Stunden pro Woche beim gleichen Arbeitgeber, bist du über ihn auch in der Freizeit gegen Unfall versichert. Das nennt sich Nichtberufsunfallversicherung und ist im Unfallversicherungsgesetz (UVG) geregelt.

In allen anderen Fällen ist deine Krankenkasse zuständig. Dann muss die Unfalldeckung in deiner Grundversicherung eingeschlossen sein.

| Deine Situation | Behandlung zahlt | Lohn gedeckt? |
| --- | --- | --- |
| Angestellt ab 8 Stunden pro Woche | Unfallversicherung | Ja, 80 % |
| Angestellt unter 8 Stunden pro Woche | Krankenkasse | Nein |
| Ohne Anstellung, z. B. Kinder oder Pensionierte | Krankenkasse | Nein |
| Selbständig | Krankenkasse oder eigene Police | Nur mit eigener Police |

## Was zahlt die Unfallversicherung und was die Krankenkasse?

Der Unterschied ist grösser, als viele denken.

### Über den Arbeitgeber versichert

Die Unfallversicherung übernimmt die notwendige Behandlung in der allgemeinen Abteilung eines Spitals, ohne Franchise und Selbstbehalt. Medizinisch notwendige Rettungs- und Transportkosten in der Schweiz zahlt sie ohne Höchstbetrag.

Bist du arbeitsunfähig, bekommst du ab dem dritten Tag nach dem Unfall ein Taggeld. Es beträgt 80 % des versicherten Lohns. Versichert ist ein Jahreslohn bis 148'200 Franken. Verdienst du mehr, ist der Teil darüber nur mit einer Zusatzlösung gedeckt.

### Über die Krankenkasse versichert

Hier beteiligst du dich an den Kosten:

- **Franchise:** je nach Wahl 300 bis 2'500 Franken pro Jahr für Erwachsene. Für Kinder gilt keine ordentliche Franchise.
- **Selbstbehalt:** 10 % der Kosten über der Franchise, höchstens 700 Franken pro Jahr, bei Kindern höchstens 350 Franken.
- **Spitalbeitrag:** 15 Franken pro Spitaltag für Erwachsene. Kinder und junge Erwachsene bis 25 Jahre in Ausbildung zahlen ihn nicht.

Einen Lohnausfall deckt die Grundversicherung nicht.

## Wer zahlt den Helikopter und die Rettung auf der Piste?

Hier liegt die häufigste Lücke. Laut der Krankenkasse CSS kostet eine Bergung, etwa mit der Luftrettung, durchschnittlich zwischen 4'500 und 10'000 Franken oder mehr.

- **Unfallversicherung:** Sie zahlt medizinisch notwendige Rettungen in der Schweiz vollständig.
- **Krankenkasse:** Sie zahlt die Hälfte der Rettungskosten, höchstens 5'000 Franken pro Jahr. An medizinisch notwendige Transporte, zum Beispiel mit der Ambulanz, zahlt sie ebenfalls die Hälfte, höchstens 500 Franken pro Jahr.

> **Rechenbeispiel (Annahme):** Die Rettung kostet 6'000 Franken und du bist über die Krankenkasse versichert. Sie rechnet die Hälfte an, also 3'000 Franken. Die anderen 3'000 Franken bleiben bei dir. Dazu kommen Franchise und Selbstbehalt auf dem Anteil der Kasse.

### Reicht eine Rega-Gönnerschaft?

Eine Gönnerschaft ist sinnvoll, aber keine Versicherung. Sie kostet 40 Franken pro Jahr für Erwachsene, für Kinder und Jugendliche ist sie gratis.

Die Rega kann dir Einsatzkosten erlassen, wenn keine Versicherung zahlt. Sie muss es aber nicht. Fliegt eine andere Organisation, kannst du dich nicht auf die Gönnerschaft verlassen. Verlässlicher schliesst du die Lücke mit einer Zusatzversicherung, die Rettung und Transport deckt.

> **Unser Tipp aus der Praxis:** Such in der Police deiner Zusatzversicherung nach «Rettung», «Bergung» und «Transport». Notier dir den Höchstbetrag und ob er auch im Ausland gilt. Viele haben diese Deckung schon und wissen es nicht, andere zahlen sie doppelt, etwa über die Krankenkasse und eine Reiseversicherung.

## Kann die Versicherung Leistungen kürzen?

Ja, aber nicht bei den Behandlungskosten. Arzt, Spital und Rettung zahlt die Unfallversicherung auch dann, wenn du unvorsichtig warst. Kürzen kann sie die Geldleistungen, also Taggeld und Invalidenrente. Die Suva unterscheidet dabei:

- **Absolutes Wagnis:** Das Risiko lässt sich nicht auf ein vernünftiges Mass senken, zum Beispiel bei Ski-Geschwindigkeits-Rekordfahrten oder Speedflying. Die Geldleistungen werden um mindestens 50 % gekürzt.
- **Relatives Wagnis:** Du fährst abseits der markierten Pisten und missachtest Regeln schwerwiegend, zum Beispiel eine Lawinenwarnung. Möglich ist eine Kürzung bis 50 %.
- **Besonders schwere Fälle:** Die Geldleistungen können ganz verweigert werden.

Auch grobe Fahrlässigkeit kann zu einer Kürzung führen. Freeriden allein ist noch kein Problem. Entscheidend ist, wie du dich vorbereitest und verhältst.

## Was gilt bei einer Kollision mit anderen?

Wer auf der Piste einen Unfall verursacht, haftet grundsätzlich für den Schaden. Als Massstab dienen die Verhaltensregeln des Internationalen Skiverbands (FIS). Typische Verstösse sind zu hohes Tempo, zu wenig Abstand und das Missachten der Spur der Person vor dir.

Verletzt du jemanden, kommt deine Privathaftpflicht zum Zug. Bei grober Fahrlässigkeit kann sie einen Teil der Kosten von dir zurückfordern. Eine Privathaftpflicht ist in der Schweiz freiwillig, für uns gehört sie aber zum Grundschutz. Mehr dazu unter [Hausrat und Haftpflicht](/services/hausrat-and-haftpflicht).

### Was du nach dem Unfall tun solltest

1. **Unfallstelle sichern und Hilfe holen:** In der Schweiz über 144 oder die Rega unter 1414, in Europa über 112.
2. **Beweise sammeln:** Fotos der Stelle, Namen und Kontaktdaten der Beteiligten und von Zeugen.
3. **Polizei beiziehen,** wenn jemand schwer verletzt ist.
4. **Unfall rasch melden:** Angestellte beim Arbeitgeber, alle anderen bei der Krankenkasse.
5. **Belege aufbewahren,** bis der Fall abgeschlossen ist.

## Skiferien im Ausland: Was ist anders?

Im Ausland wird die Deckung dünner, vor allem bei Rettung und Rückreise:

- **Mit Unfallversicherung in EU- und EFTA-Ländern:** Behandlung und Rettung laufen über den Sozialtarif des Landes. Privatkliniken können teurer sein als das, was gedeckt ist.
- **Mit Unfallversicherung in Ländern ohne Abkommen,** etwa USA oder Kanada: Bezahlt wird höchstens das Doppelte der Schweizer Behandlungskosten. Für Rettung, Transport und Rückreise gilt eine Obergrenze von 29'640 Franken.
- **Mit Krankenkasse:** Der Rettungsbeitrag von bis zu 5'000 Franken gilt nur in der Schweiz. Auch ein Rücktransport in die Schweiz ist nicht gedeckt. Hier brauchst du eine Reise- oder Zusatzversicherung.

**Achtung bei Italien:** Dort ist auf der Piste seit 2022 eine Haftpflichtversicherung Pflicht, seit 2025 auch ein Helm für alle Altersgruppen. Nimm eine Bestätigung deiner Privathaftpflicht mit, am besten auf Italienisch oder Englisch.

## Checkliste: Was du vor den Skiferien prüfen solltest

- **Unfalldeckung:** Ist sie bei der Krankenkasse eingeschlossen, wenn du nicht über einen Arbeitgeber versichert bist? Bei Kindern gehört sie immer dazu.
- **Stelle gekündigt oder Pensum reduziert?** Nach dem Ende der Lohnzahlung bist du noch 31 Tage versichert. Mit einer Abredeversicherung kannst du die Deckung um bis zu sechs Monate verlängern. Du musst sie aber innerhalb dieser 31 Tage abschliessen und bezahlen.
- **Rettung und Transport:** Hast du eine Zusatzversicherung und gilt sie auch im Ausland?
- **Privathaftpflicht:** Besteht eine Police und sind alle im Haushalt mitversichert? Frag auch, ob gemietete Ski gedeckt sind.
- **Lohnausfall:** Selbständige und Personen mit hohem Lohn sollten ihre [Einkommensabsicherung](/services/einkommensabsicherung) anschauen.

> **Aus unseren Beratungen:** Typisch ist die Familie, in der beide Eltern über den Arbeitgeber gut versichert sind und davon ausgehen, dass das auch für die Kinder gilt. Für die Kinder ist aber die Krankenkasse zuständig, mit halber Deckung bei der Rettung. Ebenso häufig: Jemand hat die Unfalldeckung bei der Krankenkasse ausgeschlossen, hört später auf zu arbeiten und denkt nicht mehr daran, sie wieder einzuschliessen.

## Fazit

Angestellte ab acht Stunden pro Woche sind nach einem Skiunfall in der Schweiz gut geschützt. Lücken gibt es vor allem bei Kindern, Pensionierten, Selbständigen und kleinen Pensen, und zwar bei der Rettung, beim Lohnausfall und im Ausland.

Ein kurzer Blick in deine Policen vor der Abreise genügt oft. Wenn du unsicher bist, schauen wir deine [Krankenkasse](/services/krankenkasse) und deine übrigen Versicherungen gemeinsam an. Mehr zu Franchise und Modellen liest du im Beitrag [Schweizer Krankenkassen](/blog/schweizer-krankenkassen-alles-was-du-wissen-musst.-7).`,
    faq: [
      {
        question: "Zahlt die Krankenkasse bei einem Skiunfall?",
        answer:
          "Ja, wenn du nicht über einen Arbeitgeber gegen Freizeitunfälle versichert bist und die Unfalldeckung eingeschlossen ist. Du zahlst Franchise und Selbstbehalt. Arbeitest du mindestens acht Stunden pro Woche beim gleichen Arbeitgeber, zahlt stattdessen dessen Unfallversicherung.",
      },
      {
        question: "Wer zahlt die Rettung mit dem Helikopter nach einem Skiunfall?",
        answer:
          "Die Unfallversicherung des Arbeitgebers zahlt medizinisch notwendige Rettungen in der Schweiz vollständig. Die Krankenkasse übernimmt nur die Hälfte, höchstens 5'000 Franken pro Jahr. Den Rest zahlst du selbst oder deine Zusatzversicherung.",
      },
      {
        question: "Ist die Rega-Gönnerschaft eine Versicherung?",
        answer:
          "Nein. Die Rega kann Gönnerinnen und Gönnern die Einsatzkosten erlassen, wenn keine Versicherung zahlt, ist dazu aber nicht verpflichtet. Eine Zusatzversicherung mit Rettungsdeckung gibt dir mehr Sicherheit.",
      },
      {
        question: "Bin ich beim Freeriden abseits der Piste versichert?",
        answer:
          "Ja, die Behandlungskosten sind gedeckt. Missachtest du aber Regeln schwerwiegend, zum Beispiel eine Lawinenwarnung, kann die Unfallversicherung Taggelder und Renten kürzen, in besonders schweren Fällen sogar ganz verweigern.",
      },
      {
        question: "Wie sind Kinder beim Skifahren versichert?",
        answer:
          "Kinder sind über ihre Krankenkasse gegen Unfall versichert, nicht über den Arbeitgeber der Eltern. An Rettungskosten zahlt die Grundversicherung nur die Hälfte, höchstens 5'000 Franken pro Jahr. Eine Zusatzversicherung kann diese Lücke schliessen.",
      },
      {
        question: "Brauche ich für Skiferien in Italien eine Haftpflichtversicherung?",
        answer:
          "Ja, auf italienischen Pisten ist sie seit 2022 obligatorisch. Prüfe, ob deine Privathaftpflicht im Ausland gilt, und nimm eine Bestätigung mit. Seit 2025 gilt in Italien zudem eine Helmpflicht für alle.",
      },
    ],
    sources: [
      { label: "ch.ch: Unfallversicherung (Acht-Stunden-Regel, Taggeld)", href: "https://ch.ch/de/unfallversicherung-uvg" },
      { label: "Bundesamt für Gesundheit: Leistungen der Unfallversicherung (Behandlung, Rettung, Ausland)", href: "https://www.bag.admin.ch/de/pflegeleistungen-und-kostenverguetungen-der-unfallversicherung" },
      { label: "Bundesamt für Gesundheit: Transport- und Rettungskosten in der Krankenversicherung", href: "https://www.bag.admin.ch/de/transport-und-rettungskosten" },
      { label: "Bundesamt für Gesundheit: Kostenbeteiligung (Franchise, Selbstbehalt, Spitalbeitrag)", href: "https://www.bag.admin.ch/de/krankenversicherung-kostenbeteiligung-fuer-in-der-schweiz-wohnhafte-versicherte" },
      { label: "Bundesamt für Gesundheit: Anfang und Ende der Unfallversicherungsdeckung (31 Tage, Abredeversicherung)", href: "https://www.bag.admin.ch/de/anfang-und-ende-der-unfallversicherungsdeckung" },
      { label: "Suva: Abredeversicherung (Frist und Dauer)", href: "https://www.suva.ch/de-ch/versicherung/unfallversicherung/abredeversicherung" },
      { label: "Suva: Gründe für Skiunfälle (Unfallzahlen)", href: "https://www.suva.ch/de-ch/ueber-uns/magazin-und-medien/magazin/gruende-skiunfaelle" },
      { label: "Suva: Gefährliche Sportarten und Wagnisse (Kürzungen)", href: "https://www.suva.ch/de-ch/praevention/freizeit/gefaehrliche-sportarten-wagnisse-risiken-versicherungsleistungen" },
      { label: "CSS: Skiunfall (durchschnittliche Bergungskosten)", href: "https://www.css.ch/de/privatkunden/richtig-versichert/gut-zu-wissen/versicherungstipps/skiunfall.html" },
      { label: "Comparis: Skiunfall (Rettung und Rückführung im Ausland)", href: "https://www.comparis.ch/krankenkassen/unfallversicherung/skiunfall" },
      { label: "Rega: Gönnerschaft (Beitrag, keine Versicherung)", href: "https://www.rega.ch/en/rega-patron/become-a-patron" },
      { label: "Beobachter: Wer haftet bei einem Skiunfall?", href: "https://www.beobachter.ch/geld/versicherungen/wer-haftet-bei-einem-skiunfall-918971" },
      { label: "AXA: Skiunfall und Haftung (FIS-Regeln, Grobfahrlässigkeit)", href: "https://www.axa.ch/de/privatkunden/blog/zuhause/recht-und-justiz/skiunfall-skipiste-rechtsschutz.html" },
      { label: "ADAC: Helm- und Versicherungspflicht auf Skipisten in Italien", href: "https://www.adac.de/reise-freizeit/ratgeber/reiserecht/skihelmpflicht/" },
    ],
  },
  {
    slug: "pensionskasse-einkauf-vor-jahresende",
    title: "Pensionskasse einkaufen: Lohnt sich der Einkauf vor Jahresende – und worauf musst du achten?",
    excerpt:
      "Wie du dein Einkaufspotenzial findest, bis wann das Geld bei der Pensionskasse sein muss, was die 3-Jahres-Sperre bedeutet und wann ein Einkauf eher nicht passt.",
    category: "Vorsorge",
    date: "2026-12-21",
    readingMinutes: 7,
    image: blogImages.pensionskasseEinkauf,
    keyPoints: [
      "Ein freiwilliger Einkauf in die Pensionskasse ist vom steuerbaren Einkommen abziehbar, und zwar im Jahr, in dem das Geld auf dem Konto der Pensionskasse gutgeschrieben wird.",
      "Wie viel du einkaufen kannst, steht meist auf deinem Vorsorgeausweis. Fehlt die Angabe, gibt dir die Pensionskasse Auskunft.",
      "Nach einem Einkauf darfst du drei Jahre lang kein Kapital beziehen, auch nicht für Wohneigentum. Sonst fällt der Steuerabzug nachträglich weg.",
      "Hast du für Wohneigentum Geld aus der Pensionskasse vorbezogen, musst du diesen Vorbezug zuerst zurückzahlen, bevor ein freiwilliger Einkauf möglich ist.",
    ],
    body: `Im Dezember fragen uns viele Kundinnen und Kunden: «Soll ich noch etwas in die Pensionskasse einzahlen, um Steuern zu sparen?» Die kurze Antwort: Oft lohnt es sich, aber nicht für alle und nicht zu jedem Zeitpunkt. Hier findest du die Regeln, die du kennen musst, und die Fragen, die du dir vorher stellen solltest.

## Was ist ein Einkauf in die Pensionskasse?

In der Pensionskasse (2. Säule) sparst du mit jedem Lohn automatisch Altersguthaben an. Hast du Beitragsjahre verpasst, zum Beispiel wegen Ausbildung, Auslandaufenthalt, Teilzeit oder einer Lohnerhöhung, entsteht eine Lücke zwischen deinem Guthaben und dem, was dein Reglement maximal vorsieht.

Diese Lücke kannst du mit freiwilligen Einzahlungen schliessen. Das nennt man Einkauf. Er erhöht deine späteren Leistungen und senkt im Jahr der Einzahlung deine Steuern.

Ein Einkauf ist nur möglich, solange du bei einer Pensionskasse versichert bist und dein Reglement es erlaubt.

## Wie viel kannst du einkaufen?

Den Betrag findest du in der Regel auf deinem jährlichen Vorsorgeausweis, meist als «maximal möglicher Einkauf» oder «Einkaufspotenzial». Steht dort nichts, frag direkt bei deiner Pensionskasse nach.

Der Betrag auf dem Ausweis ist nicht immer das letzte Wort. Er kann sich reduzieren, zum Beispiel durch:

- Freizügigkeitsguthaben, die du noch nicht in die Pensionskasse eingebracht hast,
- ein grosses Guthaben in der Säule 3a,
- einen Vorbezug für Wohneigentum, der noch nicht zurückbezahlt ist,
- Vorsorgeleistungen, die du bereits bezogen hast.

> **Unser Tipp aus der Praxis:** Lass dir vor einem grösseren Einkauf den aktuellen Einkaufsbetrag schriftlich von der Pensionskasse bestätigen. Der Ausweis zeigt den Stand vom Jahresanfang, dein Spielraum kann sich seither verändert haben.

## Bis wann muss das Geld bei der Pensionskasse sein?

Für den Steuerabzug 2026 zählt das Datum, an dem dein Geld auf dem Konto der Pensionskasse gutgeschrieben wird, nicht das Datum deines Zahlungsauftrags. So hält es zum Beispiel die Steuerverwaltung Basel-Landschaft fest. Wegen der Feiertage empfiehlt sie, Anfang Dezember einzuzahlen.

Viele Pensionskassen verlangen zudem ein Einkaufsformular, bevor sie Geld annehmen. Wenn du jetzt noch für 2026 einkaufen willst:

1. Ruf deine Pensionskasse an und frag, bis wann sie Einkäufe für 2026 noch gutschreibt.
2. Füll das Einkaufsformular sofort aus.
3. Zahl mit der Referenz der Pensionskasse ein und kontrolliere die Gutschrift.

Klappt es nicht mehr, ist das kein Drama: Ein Einkauf im Januar 2027 ist im Steuerjahr 2027 abziehbar.

## Was bringt dir ein Einkauf bei den Steuern?

Den Einkauf ziehst du vollständig vom steuerbaren Einkommen ab, bei der direkten Bundessteuer und bei den Kantons- und Gemeindesteuern. Wie viel du sparst, hängt von deinem Grenzsteuersatz ab, also davon, wie stark dein letzter verdienter Franken besteuert wird.

> **Rechenbeispiel (Annahme):** Bei einem Grenzsteuersatz von 30 % spart ein Einkauf von 10'000 Franken rund 3'000 Franken Steuern (10'000 × 0,30). Bei tieferem Einkommen ist die Ersparnis kleiner. Deinen eigenen Grenzsteuersatz rechnen wir dir im Erstgespräch aus.

Bei einem grossen Einkaufspotenzial lohnt es sich oft, die Einzahlungen auf mehrere Jahre zu verteilen. Wegen der Progression sparst du mit mehreren kleineren Einkäufen meist mehr als mit einem grossen. Später, beim Bezug als Kapital, wird das Geld separat zu einem reduzierten Satz besteuert.

## Welche Regeln musst du unbedingt kennen?

### Die 3-Jahres-Sperre

Nach einem Einkauf darfst du drei Jahre lang kein Kapital aus der Pensionskasse beziehen. Das gilt unabhängig vom Grund, also auch für einen Vorbezug für Wohneigentum, eine Pensionierung mit Kapitalbezug oder den Wegzug ins Ausland. Die Frist läuft ab dem Tag des Einkaufs.

Beziehst du trotzdem Kapital, streichen die Steuerbehörden den Abzug für den Einkauf. Ist die Veranlagung schon rechtskräftig, folgt ein Nachsteuerverfahren.

### Erst den Wohneigentums-Vorbezug zurückzahlen

Hast du Geld aus der Pensionskasse für ein Eigenheim vorbezogen, darfst du erst wieder freiwillig einkaufen, wenn dieser Vorbezug vollständig zurückbezahlt ist. Die Rückzahlung selbst ist nicht abziehbar. Du kannst aber die Steuer, die du beim Vorbezug bezahlt hast, zurückfordern.

### Zuzug aus dem Ausland

Bist du aus dem Ausland in die Schweiz gezogen und warst vorher noch nie in einer Schweizer Pensionskasse versichert, ist der Einkauf in den ersten fünf Jahren begrenzt: höchstens 20 % des versicherten Lohnes pro Jahr.

> **Aus unseren Beratungen:** Häufig sehen wir Paare, die 2026 einkaufen und 2027 oder 2028 eine Wohnung kaufen wollen. Genau dort greift die 3-Jahres-Sperre. Ebenso oft liegen alte Freizügigkeitskonten vergessen bei einer Bank und verringern das Einkaufspotenzial, ohne dass es jemand bemerkt. Wer seine Pläne für die nächsten drei Jahre vorher offenlegt, vermeidet teure Überraschungen.

## Für wen lohnt sich ein Einkauf – und für wen eher nicht?

| Eher sinnvoll, wenn … | Eher zurückhaltend, wenn … |
| --- | --- |
| du ein hohes Einkommen und damit einen hohen Grenzsteuersatz hast | du in den nächsten drei Jahren Kapital beziehen willst, etwa für Wohneigentum |
| du noch etwa 5 bis 15 Jahre bis zur Pensionierung hast | du das Geld als Reserve oder für andere Ziele brauchst |
| deine Pensionskasse finanziell gesund ist (Deckungsgrad von 100 % oder mehr) | deine Pensionskasse in Unterdeckung ist |
| du Lücken in deiner Altersvorsorge schliessen willst | deine Stelle unsicher ist oder du bald ins Ausland ziehst |

Prüfe ausserdem drei Punkte im Reglement deiner Pensionskasse:

- **Verzinsung:** Wie wird dein Guthaben verzinst? Der BVG-Mindestzins steigt 2027 von 1,25 % auf 2 %. Er gilt aber nur für den obligatorischen Teil. Eingekauftes Geld zählt oft zum überobligatorischen Teil, für den deine Kasse den Zins selbst festlegt.
- **Umwandlungssatz:** Mit welchem Satz wird dein Kapital bei der Pensionierung in eine Rente umgerechnet?
- **Todesfall:** Wer bekommt dein Guthaben, wenn du stirbst? Besonders für unverheiratete Paare lohnt sich ein Blick auf die Begünstigung.

## Was gilt für Ehepaare und kurz vor der Pensionierung?

Ehepaare werden gemeinsam besteuert. Plant deshalb Einkäufe und Kapitalbezüge in verschiedenen Jahren, damit nicht alles in dasselbe Steuerjahr fällt. Seid ihr bei verschiedenen Pensionskassen versichert, lohnt sich ein Vergleich, in welche der beiden ein Einkauf mehr bringt.

Kurz vor der Pensionierung ist ein Einkauf steuerlich oft besonders interessant. Er ist aber nur möglich, solange du noch angestellt bist. Willst du dein Altersguthaben ganz oder teilweise als Kapital beziehen, musst du die drei Jahre Sperrfrist einplanen.

## Fazit

Ein Pensionskasseneinkauf ist eines der wirksamsten Mittel, um Steuern zu sparen und gleichzeitig die Altersvorsorge zu stärken. Er bindet dein Geld aber für lange Zeit. Entscheidend sind das richtige Timing, die 3-Jahres-Sperre und ein Blick ins Reglement deiner Pensionskasse.

Am besten planst du Einkäufe zusammen mit [Säule 3a](/blog/saeule-3a-vor-jahresende-checkliste), [Steuererklärung](/services/steuererklarung) und allfälligen [Eigenheim-Plänen](/services/liegenschaft-finanzieren). In unserer [Beratung zur Altersvorsorge](/services/altersvorsorge) schauen wir mit dir an, ob und wie viel sich für dich lohnt.`,
    faq: [
      {
        question: "Bis wann muss ein Pensionskasseneinkauf erfolgen, damit ich ihn 2026 abziehen kann?",
        answer:
          "Massgebend ist das Datum, an dem das Geld auf dem Konto der Pensionskasse gutgeschrieben wird. Es muss im Jahr 2026 sein. Viele Pensionskassen haben eigene Fristen im Dezember, frag deshalb direkt bei deiner Kasse nach.",
      },
      {
        question: "Wo sehe ich, wie viel ich in die Pensionskasse einkaufen kann?",
        answer:
          "Auf deinem Vorsorgeausweis, meist unter «maximal möglicher Einkauf». Fehlt die Angabe, gibt dir die Pensionskasse Auskunft. Nicht eingebrachte Freizügigkeitsguthaben oder ein offener Wohneigentums-Vorbezug können den Betrag verringern.",
      },
      {
        question: "Kann ich nach einem Einkauf Geld für ein Eigenheim beziehen?",
        answer:
          "Nicht innerhalb von drei Jahren nach dem Einkauf. Beziehst du in dieser Zeit Kapital, auch für Wohneigentum, streichen die Steuerbehörden den Abzug für den Einkauf nachträglich.",
      },
      {
        question: "Was ist besser: Säule 3a oder Pensionskasseneinkauf?",
        answer:
          "Meist zuerst die Säule 3a, weil sie flexibler ist und jedes Jahr einen festen Höchstbetrag hat. Bleibt danach Geld übrig, das du langfristig nicht brauchst, kann ein Einkauf in die Pensionskasse zusätzlich sinnvoll sein.",
      },
      {
        question: "Ist der Einkauf in die Pensionskasse vollständig abziehbar?",
        answer:
          "Ja, sofern eine echte Lücke besteht, das Reglement den Einkauf erlaubt und du in den drei Jahren danach kein Kapital beziehst. Der Abzug gilt bei der direkten Bundessteuer und bei den Kantons- und Gemeindesteuern.",
      },
    ],
    sources: [
      { label: "Steuerverwaltung Basel-Landschaft: FAQ Einkäufe Pensionskasse und Säule 3a (Gutschriftsdatum, Vorbezug)", href: "https://www.baselland.ch/politik-und-behorden/direktionen/finanz-und-kirchendirektion/steuerverwaltung/faq/einkaeufe-pensionskasse-saeule-3a" },
      { label: "Kanton Thurgau, Steuerpraxis (Stand 2026): Einkauf von Beitragsjahren und Kapitalbezug (3-Jahres-Sperre)", href: "https://steuerpraxis.tg.ch/steuerpraxis/2026-09/stp-34-nr-14-einkauf-beitragsjahre-in-die-berufliche-vorsorge-und-kapitalbezug" },
      { label: "Bundesamt für Sozialversicherungen: BVG-Mindestzinssatz 2027 (Medienmitteilung vom 4. November 2026)", href: "https://www.bsv.admin.ch/de/newnsb/8DF8zxcfvu7l" },
      { label: "Raiffeisen: Merkblatt Einkauf in die Pensionskasse (Einkaufspotenzial, Ehepaare)", href: "https://www.raiffeisen.ch/content/dam/www/rch/pdf/privatkunden/vorsorgen-und-absichern/merkblaetter/merkblatt-einkauf-in-pensionskasse-de.pdf" },
      { label: "Thurgauer Kantonalbank: Merkblatt Einkauf in die Pensionskasse (Zuzug aus dem Ausland)", href: "https://tkb.ch/.dam/a8ecf36c-0d8e-43dd-8eb7-2a8b86c92c01/Merkblatt-Einkauf-in-die-Pensionskasse.pdf" },
      { label: "UBS: Lücken in der Pensionskasse schliessen", href: "https://www.ubs.com/ch/de/services/guide/pension/articles/pension-fund-gaps.html" },
    ],
  },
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
