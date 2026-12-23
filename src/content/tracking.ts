/**
 * Advertising measurement (Meta Pixel, Google tag) and the cookie notice.
 *
 * The IDs are public (they appear in every visitor's browser), so they are not secrets.
 * An empty ID means that service is never loaded. Nothing loads before the visitor
 * clicks "Akzeptieren" in the cookie notice.
 */
export const tracking = {
  /** Meta Events Manager → Datenquellen → Pixel-ID (only digits). TODO: ID von Fynn/Valim eintragen. */
  metaPixelId: "",
  /** Google Analytics 4 measurement ID, "G-XXXXXXX". Empty = no Analytics. Property «Finpath», stream finpath.ch. */
  googleTagId: "G-57KC6G8SC3",
  /** Google Ads account ID, "AW-XXXXXXXXX". Empty = no Google Ads. TODO: ID eintragen. */
  googleAdsId: "",
  /** Label of the Google Ads conversion for booking clicks (the part after "AW-…/"). Empty = none. */
  googleAdsLeadLabel: "",
  /**
   * Tags load only on these hosts, never on PR previews, staging or localhost,
   * so test visits never reach the ad accounts.
   */
  productionHosts: ["finpath.ch", "www.finpath.ch"],
  /** On any other host, adding this query parameter shows the notice for review. Tags still never load there. */
  previewParam: "cookie-vorschau",
  /**
   * No lead or contact events on these paths: privacy and legal contacts are no leads,
   * and the advisor recruiting pages are not customer campaigns.
   */
  noLeadPaths: ["/datenschutz", "/impressum", "/berater", "/career"],
} as const;

/** True once at least one ID is entered. Without it the notice never shows on the live site. */
export const trackingConfigured = Boolean(tracking.metaPixelId || tracking.googleTagId || tracking.googleAdsId);

/** Raise the version when the purposes change, so every visitor is asked again. */
export const consentStorageKey = "fp-consent-v1";
/** Ask again after this many days. */
export const consentMaxAgeDays = 365;

export const consentBanner = {
  title: "Darf Finpath Werbung messen und gezielt zeigen?",
  text: "Mit deiner Zustimmung setzen Meta (Facebook, Instagram) und Google Cookies. So sehen wir, ob unsere Werbung wirkt, und können sie Personen zeigen, die unsere Website besucht haben. Meta und Google können die Daten auch in den USA bearbeiten. Ohne Zustimmung laden wir diese Dienste nicht. Du kannst deine Wahl jederzeit unter «Cookie-Einstellungen» unten auf jeder Seite ändern.",
  privacyLabel: "Mehr in der Datenschutzerklärung",
  privacyHref: "/datenschutz#ziffer-8",
  accept: "Akzeptieren",
  reject: "Ablehnen",
  settingsLabel: "Cookie-Einstellungen",
} as const;
