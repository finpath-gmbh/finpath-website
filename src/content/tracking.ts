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
  /** Google tag ID, e.g. "G-XXXXXXX" (Analytics) or "AW-XXXXXXX" (Ads). TODO: ID eintragen. */
  googleTagId: "",
  /** Optional Google Ads conversion for booking clicks, e.g. "AW-XXXXXXX/abcDEF". Empty = none. */
  googleAdsLeadSendTo: "",
} as const;

/** Raise the version when the purposes change, so every visitor is asked again. */
export const consentStorageKey = "fp-consent-v1";
/** Ask again after this many days. */
export const consentMaxAgeDays = 365;

export const consentBanner = {
  title: "Darf Finpath Werbung messen?",
  text: "Mit deiner Zustimmung setzen Meta (Facebook, Instagram) und Google Cookies. So sehen wir, ob unsere Werbung wirkt. Ohne Zustimmung laden wir diese Dienste nicht. Du kannst deine Wahl jederzeit unter «Cookie-Einstellungen» unten auf jeder Seite ändern.",
  privacyLabel: "Mehr in der Datenschutzerklärung",
  privacyHref: "/datenschutz#ziffer-8",
  accept: "Akzeptieren",
  reject: "Ablehnen",
  settingsLabel: "Cookie-Einstellungen",
} as const;
