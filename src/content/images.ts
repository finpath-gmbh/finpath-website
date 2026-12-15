/**
 * Every image in public/images with its intrinsic size, so next/image can reserve space.
 * Sources: Finpath marketing folder and the current finpath.ch.
 * Add new images here when you add them to public/images.
 */
import type { ImageAsset } from "./types";

const img = (src: string, width: number, height: number): ImageAsset => ({ src, width, height });

export const brand = {
  logoPurple: img("/images/brand/logo-purple.png", 359, 96),
  logoWhite: img("/images/brand/logo-white.png", 359, 96),
};

export const photos = {
  talk: img("/images/photos/talk.jpg", 1200, 990),
  laptop: img("/images/photos/laptop.jpg", 1200, 800),
  dev: img("/images/photos/dev.jpg", 1200, 800),
  audience: img("/images/photos/audience.jpg", 1200, 800),
  speaker: img("/images/photos/speaker.jpg", 800, 1182),
  office: img("/images/photos/office.jpg", 1200, 900),
  office2: img("/images/photos/office2.jpg", 800, 1067),
  stage: img("/images/photos/stage.jpg", 900, 1350),
  team: img("/images/photos/team.jpg", 1190, 730),
};

/** Screenshots of our own software (laptop and phone mockups). */
export const systemImages = {
  finly: img("/images/systems/finly.png", 416, 217),
  advisely: img("/images/systems/advisely.png", 414, 223),
  peerly: img("/images/systems/peerly.png", 415, 217),
  app: img("/images/systems/app.png", 437, 667),
};

export const charts = {
  vorsorge: img("/images/charts/vorsorge.jpg", 900, 697),
  saeulen: img("/images/charts/3saeulen.jpg", 900, 452),
  zins: img("/images/charts/zins.jpg", 900, 507),
  vermoegen: img("/images/charts/vermoegen.jpg", 900, 600),
};

export const blogImages = {
  saeule3a: img("/images/blog/saeule-3a.jpg", 900, 305),
  steuern: img("/images/blog/steuern.jpg", 534, 560),
  freizuegigkeit: img("/images/blog/freizuegigkeit.jpg", 900, 704),
};

export const serviceImages = {
  krankenkasse: img("/images/services/krankenkasse.jpg", 694, 500),
};

/** Cut-out illustrations of the Pfädis, the Finpath mascots. */
export const pfaediArt = {
  calculator: img("/images/pfaedi/calculator.webp", 856, 495),
  lookUp: img("/images/pfaedi/look-up.webp", 309, 321),
  pushA: img("/images/pfaedi/push-a.webp", 383, 270),
  pushB: img("/images/pfaedi/push-b.webp", 358, 268),
  shrug: img("/images/pfaedi/shrug.webp", 769, 761),
  stack: img("/images/pfaedi/stack.webp", 668, 509),
  trio: img("/images/pfaedi/trio.webp", 504, 357),
};

/** Default link-preview image (Open Graph), 1200 × 630. */
export const ogImage = { ...img("/images/og/finpath.png", 1200, 630), alt: "Finpath – Unabhängige Finanzberatung, 100 % digital" };

export const teamPhotos = {
  fynn: img("/images/team/fynn.jpg", 256, 256),
  noah: img("/images/team/noah.jpg", 256, 256),
  mevan: img("/images/team/mevan.jpg", 256, 256),
  ruth: img("/images/team/ruth.jpg", 256, 256),
  afraz: img("/images/team/afraz.jpg", 376, 414),
  daniel: img("/images/team/daniel.jpg", 256, 256),
  pavel: img("/images/team/pavel.jpg", 256, 256),
  marc: img("/images/team/marc.jpg", 256, 256),
};
