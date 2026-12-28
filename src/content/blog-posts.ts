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
