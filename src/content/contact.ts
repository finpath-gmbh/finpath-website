/** Texts of /contact and /report-damage. */
import { company, links, mailto } from "./company";
import type { PageHeroContent, PageMeta } from "./types";

export const contactMeta: PageMeta = {
  title: "Kontakt",
  description: "Schreib uns oder buche ein kostenloses Erstgespräch: 15 Minuten per Videocall.",
};

export const contactHero: PageHeroContent = {
  eyebrow: "Kontakt",
  title: "Schreib uns – wir",
  highlight: "melden uns schnell.",
  text: "Am einfachsten buchst du direkt ein kostenloses und unverbindliches Erstgespräch: 15 Minuten per Videocall. Oder du schreibst uns kurz, worum es geht.",
};

export const contactChannels = {
  booking: { title: "Erstgespräch buchen", text: "15 Min. per Videocall, kostenlos und unverbindlich", href: links.booking },
  list: [
    { icon: "Mail", label: company.email, href: `mailto:${company.email}` },
    { icon: "Phone", label: company.phone, href: company.phoneHref },
    { icon: "MapPin", label: `${company.street}, ${company.city}`, href: links.maps },
    { icon: "TriangleAlert", label: "Schaden melden (Selfservice)", href: "/report-damage" },
  ] as const,
  officeCaption: "Unser Büro in Glattbrugg",
  officeAlt: "Besprechungsraum im Finpath-Büro in Glattbrugg",
};

/**
 * The form does not send anything itself: it opens the visitor's mail program with a prepared message.
 * TODO(CTO): connect it to an endpoint (for example the Finly API) so requests arrive in Finly automatically.
 */
export const contactForm = {
  topics: ["Erstgespräch (15 Min. per Video)", "Versicherungen", "Vorsorge", "Steuern", "Hypothek & Eigenheim", "Abo", "Etwas anderes"],
  note: "Mit dem Absenden öffnet sich dein Mailprogramm mit der vorbereiteten Nachricht.",
  recipient: company.email,
  labels: { name: "Name", email: "E-Mail", phone: "Telefon", topic: "Thema", message: "Nachricht" },
  messagePlaceholder: "Worum geht es?",
  submit: "Nachricht senden",
  /** E-mail subject: this text followed by the chosen topic. */
  subjectPrefix: "Kontaktanfrage: ",
};

/* ------------------------------------------------------------------ */
/* Schaden melden                                                      */
/* ------------------------------------------------------------------ */

export const claimMeta: PageMeta = {
  title: "Schaden melden",
  description: "Schaden direkt beim Versicherer melden – mit den Links zu über 30 Portalen.",
};

export const claimHero: PageHeroContent = {
  eyebrow: "Schaden melden",
  title: "Damit deine Versicherung",
  highlight: "ihren Dienst tut.",
  text: "Ein Klick und du bist direkt im Schadenportal deiner Versicherung. Unsicher, wo und wie du melden sollst? Wir helfen dir sofort.",
};

export const claimEmergency = {
  title: "Notfall? Zuerst Personen schützen.",
  /** Rendered as: "Bei Verletzten immer zuerst 144 (Sanität), 117 (Polizei) oder 118 (Feuerwehr) anrufen." */
  intro: "Bei Verletzten immer zuerst",
  call: "anrufen.",
  or: "oder",
  numbers: [
    { number: "144", label: "Sanität" },
    { number: "117", label: "Polizei" },
    { number: "118", label: "Feuerwehr" },
  ],
  after: "Danach Fotos machen, Belege aufbewahren und den Schaden melden.",
  phone: { label: company.phone, href: company.phoneHref },
  mail: { label: "Schreib uns", href: mailto("Hilfe bei Schadenfall") },
  imageAlt: "Finpath-Berater erklärt einen Ablauf",
};

export const claimTypes = ["Versicherer", "Rechtsschutz", "Gebäude", "Pannenhilfe"] as const;
export type ClaimType = (typeof claimTypes)[number];

/** Direct links to the claim portals of insurers (as on finpath.ch, December 2026). */
export const claimPortals: { name: string; url: string; type: ClaimType }[] = [
  { name: "Allianz", url: "https://www.allianz.ch/de/privatkunden/services/meine-versicherung/schaden-melden.html", type: "Versicherer" },
  { name: "AXA", url: "https://www.axa.ch/de/privatkunden/schaden/rund-um-den-schaden/schaden.html", type: "Versicherer" },
  { name: "Baloise", url: "https://www.baloise.ch/app/claim-chat/", type: "Versicherer" },
  { name: "Die Mobiliar", url: "https://www.mobiliar.ch/versicherungen-und-vorsorge/services/schaden-melden", type: "Versicherer" },
  { name: "Generali", url: "https://www.generali.ch/privatkunden/services/schaden-online-melden", type: "Versicherer" },
  { name: "Vaudoise", url: "https://www.vaudoise.ch/de/service-center/schadenmeldung", type: "Versicherer" },
  { name: "smile.direct", url: "https://www.smile-insurances.com/ch/main/de/home/service/schadenmeldung.html", type: "Versicherer" },
  { name: "Emmental Versicherung", url: "https://www.emmental-versicherung.ch/de/kundenservice/schaden-melden", type: "Versicherer" },
  { name: "Swiss Life", url: "https://www.swisslife.ch/de/unternehmen/services/formulare.html", type: "Versicherer" },
  { name: "Suva", url: "https://www.suva.ch/de-ch/unfall/nach-einem-unfall/schadenmeldung", type: "Versicherer" },
  { name: "AIG", url: "https://www.aig.de/home/schaden", type: "Versicherer" },
  { name: "Agrisano", url: "https://www.agrisano.ch/de/kundenservice/", type: "Versicherer" },
  { name: "GastroSocial", url: "https://gastrosocial.ch/de/formulare", type: "Versicherer" },
  { name: "AutoMate", url: "https://automate.ec2.ch/automate", type: "Versicherer" },
  { name: "Dextra", url: "https://service.dextra.ch/login/", type: "Rechtsschutz" },
  { name: "AXA-ARAG", url: "https://www.axa.ch/de/formulare/rechtsfall-melden.html", type: "Rechtsschutz" },
  { name: "CAP", url: "https://www.cap.ch/de/services/rechtsfall-melden.html", type: "Rechtsschutz" },
  { name: "Coop Rechtsschutz", url: "https://www.cooprecht.ch/de/service", type: "Rechtsschutz" },
  { name: "Fortuna", url: "https://www.generali.ch/privatkunden/services/schaden-online-melden/schaden-rechtsschutz-upload", type: "Rechtsschutz" },
  { name: "Orion", url: "https://www.orion.ch/de/rechtsfall-melden", type: "Rechtsschutz" },
  { name: "Protekta", url: "https://osm.apps.mobiliar.ch/node/59/", type: "Rechtsschutz" },
  { name: "GV Bern", url: "https://schaden.gvb.ch/", type: "Gebäude" },
  { name: "GV Graubünden", url: "https://gvg.gr.ch/schadenfall", type: "Gebäude" },
  { name: "GV Kanton Zürich", url: "https://www.gvz.ch/hauptnavigation/versicherung", type: "Gebäude" },
  { name: "GV Luzern", url: "https://www.gvl.ch/", type: "Gebäude" },
  { name: "GV Schaffhausen", url: "https://gv.sh.ch/CMS/Webseite/Geb-udeversicherung-Schaffhausen--GVSH-/Schadenmeldung-6368564-DE.html", type: "Gebäude" },
  { name: "GV St. Gallen", url: "https://www.gvsg.ch/", type: "Gebäude" },
  { name: "GV Thurgau", url: "https://www.gvtg.ch/", type: "Gebäude" },
  { name: "GV Zug", url: "https://www.gvzg.ch/deu/schadenfall-45836.shtml", type: "Gebäude" },
  { name: "Basler Partnergaragen", url: "https://www.baloise.ch/de/privatkunden/versichern/services/partnerbetriebe.html", type: "Pannenhilfe" },
  { name: "TCS", url: "https://www.tcs.ch/de/kontakt-fragen/notruf-schaden/schaden-melden.php", type: "Pannenhilfe" },
  { name: "ACS", url: "https://www.acs.ch/de/produkte/New-Pannendienst.php", type: "Pannenhilfe" },
];

export const claimTexts = {
  allLabel: "Alle",
  searchLabel: "Versicherung suchen",
  filterLabel: "Nach Art filtern",
  searchPlaceholder: "Versicherung suchen …",
  empty: "Nichts gefunden. Ruf uns an oder schreib uns – wir melden den Schaden gemeinsam mit dir.",
  disclaimer: "Hinweis: Die Links führen zu den Portalen der jeweiligen Versicherer. Für deren Inhalte ist Finpath nicht verantwortlich.",
};
