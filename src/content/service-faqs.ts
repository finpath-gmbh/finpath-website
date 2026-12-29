/**
 * Frequently asked questions on the service pages, with the sources of every figure.
 * Shown below "Gut zu wissen" and marked up as FAQPage (src/lib/structuredData.ts).
 * General information only, checked on 29.12.2026. Check the figures again every January.
 */
import type { FaqItem, SourceLink } from "./types";

export interface ServiceFaq {
  faq: FaqItem[];
  sources: SourceLink[];
}

export const serviceFaqs: Record<string, ServiceFaq> = {
  krankenkasse: {
    faq: [
      {
        question: "Bis wann muss ich die Grundversicherung kündigen?",
        answer:
          "Deine Kündigung muss spätestens am 30. November bei der bisherigen Krankenkasse eintreffen. Das Bundesamt für Gesundheit empfiehlt, sie bis Mitte November eingeschrieben oder per A-Post Plus zu schicken. Der Wechsel gilt dann ab dem 1. Januar.",
      },
      {
        question: "Kann mich eine Krankenkasse ablehnen?",
        answer:
          "In der Grundversicherung nicht. Jede Kasse muss dich ohne Gesundheitsprüfung und ohne Wartefrist aufnehmen. Bei Zusatzversicherungen ist das anders: Dort darf die Versicherung deinen Gesundheitszustand prüfen und deinen Antrag ablehnen.",
      },
      {
        question: "Welche Franchise passt zu mir?",
        answer:
          "Erwachsene wählen eine Franchise zwischen 300 und 2'500 Franken. Danach zahlst du 10 % der weiteren Kosten selbst, höchstens 700 Franken pro Jahr. Wer selten zum Arzt geht, fährt oft mit einer hohen Franchise günstiger. Du solltest den Betrag im Ernstfall aber bezahlen können.",
      },
      {
        question: "Bis wann kann ich meine Franchise ändern?",
        answer:
          "Eine tiefere Franchise musst du bis zum 30. November schriftlich melden, eine höhere bis zum 31. Dezember. Die Änderung gilt immer ab dem 1. Januar.",
      },
      {
        question: "Wird meine Zusatzversicherung beim Wechsel automatisch gekündigt?",
        answer:
          "Nein. Grund- und Zusatzversicherung sind zwei getrennte Verträge. Du kannst nur die Grundversicherung wechseln und die Zusatzversicherung behalten. Für die Zusatzversicherung gelten die Fristen in deinem Vertrag.",
      },
      {
        question: "Kann ich trotz offener Rechnungen die Krankenkasse wechseln?",
        answer:
          "Nur, wenn du sie rechtzeitig bezahlst. Sind gemahnte Prämien oder Kostenbeteiligungen Ende Jahr noch offen, bleibst du bei der bisherigen Kasse.",
      },
    ],
    sources: [
      { label: "Bundesamt für Gesundheit: Faktenblatt Versichererwechsel 2027", href: "https://www.bag.admin.ch/dam/de/sd-web/92VbSMPCd--v/PG27-FB-Versichererwechsel_DE.pdf" },
      { label: "Bundesamt für Gesundheit: Prämien und Kosten, häufige Fragen", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" },
    ],
  },
  altersvorsorge: {
    faq: [
      {
        question: "Wie viel kann ich 2027 in die Säule 3a einzahlen?",
        answer:
          "Mit Pensionskasse sind es 2027 höchstens 7'373 Franken. Ohne Pensionskasse kannst du 20 % deines Erwerbseinkommens einzahlen, höchstens 36'864 Franken. 2026 waren es 7'258 beziehungsweise 36'288 Franken.",
      },
      {
        question: "Wie hoch ist die AHV-Rente 2027?",
        answer:
          "Bei voller Beitragsdauer liegt sie für Einzelpersonen zwischen 1'280 und 2'560 Franken pro Monat. Ehepaare erhalten zusammen höchstens 3'840 Franken. Wie viel du bekommst, hängt von deinem Einkommen und deinen Beitragsjahren ab.",
      },
      {
        question: "Was passiert, wenn mir AHV-Beitragsjahre fehlen?",
        answer:
          "Jedes fehlende Jahr kürzt deine Rente um rund 2,3 %, und zwar lebenslang. Nachzahlen kannst du nur Lücken der letzten fünf Jahre. Ob dir Jahre fehlen, siehst du im Kontoauszug, den du bei der Ausgleichskasse bestellen kannst.",
      },
      {
        question: "Kann ich verpasste Einzahlungen in die Säule 3a nachholen?",
        answer:
          "Ja, aber nur für Lücken ab dem Jahr 2025. Du musst im Einkaufsjahr zuerst den vollen ordentlichen Beitrag einzahlen und in beiden Jahren ein AHV-pflichtiges Einkommen haben.",
      },
      {
        question: "Ab wann kann ich mich frühzeitig pensionieren lassen?",
        answer:
          "Die AHV-Rente kannst du in der Regel ab 63 vorbeziehen, sie wird dann aber gekürzt. Die Säule 3a darfst du frühestens fünf Jahre vor dem Referenzalter beziehen. Für die Pensionskasse gilt das Reglement deiner Kasse.",
      },
      {
        question: "Soll ich die Pensionskasse als Rente oder als Kapital beziehen?",
        answer:
          "Eine Rente gibt dir ein sicheres Einkommen bis ans Lebensende. Kapital macht dich flexibler, dafür trägst du das Anlagerisiko selbst. Oft ist eine Mischung möglich. Viele Kassen verlangen, dass du den Kapitalbezug lange im Voraus anmeldest.",
      },
    ],
    sources: [
      { label: "Bundesamt für Sozialversicherungen: Häufige Fragen zur Säule 3a", href: "https://www.bsv.admin.ch/de/saeule-3a-faq" },
      { label: "VZ VermögensZentrum: Das ändert sich 2027 bei AHV, Pensionskasse und Säule 3a", href: "https://www.vermoegenszentrum.ch/wissen/ahv-pensionskasse-saeule-3a-das-aendert-sich-2027-fuer-sie" },
      { label: "ch.ch: AHV-Beitragslücken", href: "https://www.ch.ch/de/ahv-beitragslucken" },
      { label: "Informationsstelle AHV/IV: Altersrenten", href: "https://www.ahv-iv.ch/de/Sozialversicherungen/Alters-und-Hinterlassenenversicherung-AHV/Altersrenten" },
    ],
  },
  steuererklarung: {
    faq: [
      {
        question: "Bis wann muss ich die Steuererklärung 2026 einreichen?",
        answer:
          "Im Kanton Zürich bis zum 31. März 2027. In anderen Kantonen können andere Fristen gelten. Massgebend ist das Datum auf deiner Steuererklärung.",
      },
      {
        question: "Kann ich die Frist für die Steuererklärung verlängern?",
        answer:
          "Ja. Wichtig ist, dass du die Verlängerung vor Ablauf der Frist beantragst. Im Kanton Zürich werden spätere Gesuche nicht mehr berücksichtigt.",
      },
      {
        question: "Welche Unterlagen brauche ich für die Steuererklärung?",
        answer:
          "Meist brauchst du den Lohnausweis, die Konto- und Depotauszüge per 31. Dezember und die Bescheinigungen für Säule 3a und Pensionskasseneinkäufe. Dazu kommen Belege für Schuldzinsen, Weiterbildung, Kinderbetreuung und Krankheitskosten. Bei Wohneigentum gehören auch die Unterhaltskosten dazu.",
      },
      {
        question: "Wie viel Säule 3a kann ich für 2026 abziehen?",
        answer:
          "Mit Pensionskasse höchstens 7'258 Franken, ohne Pensionskasse 20 % des Erwerbseinkommens und höchstens 36'288 Franken. Die Einzahlung muss noch im Jahr 2026 beim Anbieter eingetroffen sein.",
      },
      {
        question: "Was kann ich tun, wenn die Veranlagung nicht stimmt?",
        answer:
          "Du kannst innert 30 Tagen nach Zustellung schriftlich Einsprache erheben. Diese Frist lässt sich nicht verlängern. Bei der direkten Bundessteuer ist die Einsprache grundsätzlich kostenlos.",
      },
    ],
    sources: [
      { label: "Kanton Zürich: Einreichung der Steuererklärungen im Jahr 2027 (Steuerbuch)", href: "https://www.zh.ch/de/steuern-finanzen/steuern/treuhaender/steuerbuch/steuerbuch-definition/zstb-133-1.html" },
      { label: "Eidgenössische Steuerverwaltung: Rechtsmittel gegen Steuerveranlagungen", href: "https://www.estv2.admin.ch/stp/ds/e-rechtsmittel-gegen-einkommens-vermoegenssteuerveranlagungen-de.pdf" },
      { label: "VZ VermögensZentrum: Höchstbeträge der Säule 3a 2026 und 2027", href: "https://www.vermoegenszentrum.ch/wissen/ahv-pensionskasse-saeule-3a-das-aendert-sich-2027-fuer-sie" },
    ],
  },
  "liegenschaft-finanzieren": {
    faq: [
      {
        question: "Wie viel Eigenkapital brauche ich für ein Eigenheim?",
        answer:
          "In der Regel mindestens 20 % des Kaufpreises. Mindestens 10 % dürfen nicht aus der Pensionskasse stammen. Bei einem Preis von 800'000 Franken sind das 160'000 Franken, davon mindestens 80'000 Franken aus Erspartem, Säule 3a oder ähnlichen Quellen.",
      },
      {
        question: "Welches Einkommen brauche ich für ein Haus für eine Million Franken?",
        answer:
          "Als Richtwert rund 176'000 Franken brutto pro Jahr. Gerechnet ist das mit 200'000 Franken Eigenkapital, 5 % kalkulatorischem Zins, 1 % Nebenkosten und der Rückzahlung der zweiten Hypothek innert 15 Jahren. Die Kosten dürfen höchstens einen Drittel des Einkommens ausmachen. Jede Bank rechnet etwas anders.",
      },
      {
        question: "Kann ich Geld aus der Pensionskasse für den Hauskauf nutzen?",
        answer:
          "Ja, für dein selbst bewohntes Zuhause, aber nicht für eine Zweitwohnung. Du musst mindestens 20'000 Franken beziehen, und das ist alle fünf Jahre möglich. Ab 50 ist der Betrag begrenzt. Der Bezug kürzt deine späteren Leistungen und wird besteuert.",
      },
      {
        question: "Was ist besser: Pensionskassengeld vorbeziehen oder verpfänden?",
        answer:
          "Beim Vorbezug sinkt deine Hypothek, dafür werden deine Vorsorgeleistungen gekürzt. Bei der Verpfändung bleibt das Geld in der Pensionskasse und dient der Bank als Sicherheit, dafür ist die Hypothek höher. Was besser passt, hängt von Einkommen, Alter und Steuern ab.",
      },
      {
        question: "Muss ich meine Hypothek zurückzahlen?",
        answer:
          "Die erste Hypothek bis rund zwei Drittel des Werts musst du meist nicht amortisieren. Den Teil darüber, die zweite Hypothek, zahlst du innert 15 Jahren zurück, spätestens bis zur Pensionierung.",
      },
    ],
    sources: [
      { label: "Raiffeisen: Tragbarkeit einer Hypothek", href: "https://www.raiffeisen.ch/rch/de/privatkunden/wohnen-und-hypotheken/tragbarkeit-hypothek.html" },
      { label: "UBS: Tragbarkeit berechnen (Rechenbeispiel)", href: "https://www.ubs.com/ch/de/services/guide/mortgages-and-financing/articles/affordability.html" },
      { label: "Bundesamt für Sozialversicherungen: Wohneigentumsförderung mit der beruflichen Vorsorge", href: "https://www.bsv.admin.ch/de/wohneigentumsfoerderung-mit-mitteln-der-beruflichen-vorsorge" },
    ],
  },
  einkommensabsicherung: {
    faq: [
      {
        question: "Wie lange bekomme ich bei Krankheit meinen Lohn?",
        answer:
          "Hat dein Arbeitgeber keine Krankentaggeldversicherung, zahlt er im ersten Dienstjahr drei Wochen lang den vollen Lohn, danach je nach Dienstjahren länger. Mit einer Versicherung sind es meist mindestens 80 % des Lohns während rund zwei Jahren. Was für dich gilt, steht im Arbeitsvertrag.",
      },
      {
        question: "Ab wann zahlt die IV eine Rente?",
        answer:
          "Du musst während eines Jahres durchschnittlich mindestens 40 % arbeitsunfähig gewesen sein und danach zu mindestens 40 % invalid bleiben. Zudem beginnt die Rente frühestens sechs Monate nach der Anmeldung. Melde dich deshalb früh bei der IV an.",
      },
      {
        question: "Wie viel zahlt die IV?",
        answer:
          "Der Rentenanteil hängt vom Invaliditätsgrad ab: Bei 40 % ist es eine Viertelrente, ab 70 % eine ganze Rente. Damit bleibt gegenüber deinem Lohn oft eine Lücke. Ob Pensionskasse oder private Versicherung sie schliessen, zeigt eine Analyse.",
      },
      {
        question: "Bin ich bei Unfall besser abgesichert als bei Krankheit?",
        answer:
          "Als Angestellte oder Angestellter meist ja. Die obligatorische Unfallversicherung zahlt in der Regel 80 % des versicherten Lohns. Bei Krankheit gibt es keine vergleichbare obligatorische Versicherung, dort kommt es auf deinen Arbeitgeber an.",
      },
      {
        question: "Wie sichere ich mein Einkommen als selbständige Person ab?",
        answer:
          "Als selbständige Person hast du keinen Arbeitgeber, der bei Krankheit oder Unfall den Lohn weiterzahlt. Wichtig sind darum ein Taggeld für die ersten Monate und eine Rente bei längerer Erwerbsunfähigkeit. Beides kannst du freiwillig versichern.",
      },
    ],
    sources: [
      { label: "KMU-Portal des Bundes: Lohnfortzahlung bei Krankheit", href: "https://www.kmu.admin.ch/de/verhinderung-des-arbeitnehmers-an-der-arbeitsleistung-und-krankheitsurlaub" },
      { label: "Bundesamt für Sozialversicherungen: Invalidenrente", href: "https://www.bsv.admin.ch/de/invalidenrente" },
    ],
  },
};

export const getServiceFaq = (slug: string): ServiceFaq | undefined => serviceFaqs[slug];
