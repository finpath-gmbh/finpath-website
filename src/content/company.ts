/** Contact details, legal data and links used across the whole site. */
import type { VideoAsset } from "./types";

export const company = {
  legalName: "Finpath GmbH",
  email: "info@finpath.ch",
  phone: "+41 76 495 31 13",
  phoneHref: "tel:+41764953113",
  street: "Sägereistrasse 24",
  city: "8152 Glattbrugg",
  country: "Schweiz",
  /** TODO(Fynn): check registered seat against the commercial register entry. */
  seat: "Glattbrugg, Kanton Zürich",
  uid: "CHE-355.569.162",
  finma: "F01533256",
  linkedin: "https://www.linkedin.com/company/finpath-gmbh/",
  instagram: "https://www.instagram.com/finpath.ch/",
};

export const links = {
  /**
   * Free introductory call: service «Kostenloses Erstgespräch» (15 Min.) on the Microsoft
   * Bookings page «Finpath Beratung», the same booking calendar as the marketing campaigns.
   * Replaced the old Google Calendar page on 21.12.2026.
   */
  booking: "https://outlook.office.com/book/FinpathBeratung@finpath.ch/s/OLXq5X-X10uQPk2qwNEE4Q2",
  /** Prepared application e-mail for advisors. */
  apply:
    "mailto:info@finpath.ch?subject=Bewerbung%20Finanzberater%2Fin&body=Hallo%20Finpath-Team%2C%0A%0Aich%20interessiere%20mich%20f%C3%BCr%20eine%20Stelle%20als%20Berater%2Fin.%20Meinen%20Lebenslauf%20findet%20ihr%20im%20Anhang.%0A%0AName%3A%0ATelefon%3A%0A%0ABeste%20Gr%C3%BCsse",
  /** Privacy policy PDF, version 2.3 of 22.12.2026 (same text as /datenschutz, printed from src/content/datenschutz.ts). */
  privacyPolicyPdf: "/docs/datenschutzerklaerung-finpath.pdf",
  /** TODO(Fynn): referral page is a temporary link; replace with an own address such as finpath.ch/empfehlen. */
  referral: "https://claude.ai/artifact/NyDpCvzGGzEHXDddPM6Fsr",
  /** Finly, the CRM of Finpath GmbH for other advisors (own website, repo finly-website). */
  finly: "https://finly.finpath.ch/",
  maps: "https://maps.google.com/?q=S%C3%A4gereistrasse%2024%208152%20Glattbrugg",
};

/** Introduction videos (portrait 9:16) in public/videos, with a cover picture in public/images/videos. */
export const videos = {
  /** Finpath for customers, 1:35 min. */
  kunden: { src: "/videos/finpath-kunden.mp4", poster: "/images/videos/finpath-kunden.webp" },
  /** Career film for advisors, 0:52 min. */
  berater: { src: "/videos/finpath-berater.mp4", poster: "/images/videos/finpath-berater.webp" },
} satisfies Record<string, VideoAsset>;

/** Customer count from Finly. TODO(Fynn): verify and update monthly (as of December 2026, not yet checked). */
export const customerCount = { value: "500+", asOf: "Dezember 2026" };

export const mailto = (subject: string, body?: string) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
