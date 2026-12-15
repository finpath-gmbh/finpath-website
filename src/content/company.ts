/** Contact details, legal data and links used across the whole site. */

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
};

export const links = {
  /** Free introductory call (Google Calendar booking page). */
  booking:
    "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3BmmB3xamYidHaZdrwtY7k-p7YwrSG6ZEjqwEePsjcnL4PP5Afgd7hqWqs-KtjYI_pvaG344yO",
  /** Prepared application e-mail for advisors. */
  apply:
    "mailto:info@finpath.ch?subject=Bewerbung%20Finanzberater%2Fin&body=Hallo%20Finpath-Team%2C%0A%0Aich%20interessiere%20mich%20f%C3%BCr%20eine%20Stelle%20als%20Berater%2Fin.%20Meinen%20Lebenslauf%20findet%20ihr%20im%20Anhang.%0A%0AName%3A%0ATelefon%3A%0A%0ABeste%20Gr%C3%BCsse",
  /** Privacy policy PDF, version of 29.11.2026. */
  privacyPolicyPdf:
    "https://cms.finpath.ch/assets/b2da4b0b-dad5-4fe0-a216-f59819fc1d7a/Datenschutzerklaerung%20Finpath%2029.11.2026%203.pdf",
  /** TODO(Fynn): referral page is a temporary link; replace with an own address such as finpath.ch/empfehlen. */
  referral: "https://claude.ai/artifact/NyDpCvzGGzEHXDddPM6Fsr",
  maps: "https://maps.google.com/?q=S%C3%A4gereistrasse%2024%208152%20Glattbrugg",
};

/**
 * Introduction videos as YouTube/Vimeo embed URLs.
 * TODO(Fynn): add the URLs. While empty, the page shows a cover image with a play symbol.
 */
export const videos = {
  /** «Finpath in 80 Sekunden» */
  kunden: "",
  /** Career film, about 3 minutes */
  berater: "",
};

/** Customer count from Finly. TODO(Fynn): verify and update monthly (as of December 2026, not yet checked). */
export const customerCount = { value: "500+", asOf: "Dezember 2026" };

export const mailto = (subject: string, body?: string) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
