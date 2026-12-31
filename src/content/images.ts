/**
 * Every image in public/images with its intrinsic size, so next/image can reserve space.
 * Sources: Finpath marketing folder and the current finpath.ch.
 * Add new images here when you add them to public/images.
 */
import type { ImageAsset } from "./types";

const img = (src: string, width: number, height: number): ImageAsset => ({ src, width, height });

export const brand = {
  logoPurple: img("/images/brand/logo-purple.png", 598, 160),
  logoWhite: img("/images/brand/logo-white.png", 598, 160),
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

/** Original device mockups of our own software (Finly, Advisely, customer app). */
export const systemImages = {
  finly: img("/images/systems/finly.webp", 683, 512),
  advisely: img("/images/systems/advisely.webp", 828, 606),
  adviselyMac: img("/images/systems/advisely-mac.webp", 828, 497),
  app: img("/images/systems/app.webp", 828, 452),
};

export const charts = {
  vorsorge: img("/images/charts/vorsorge.jpg", 900, 697),
  saeulen: img("/images/charts/3saeulen.jpg", 900, 452),
  zins: img("/images/charts/zins.jpg", 900, 507),
  vermoegen: img("/images/charts/vermoegen.jpg", 900, 600),
};

/** Blog header pictures: Pfädi scenes rendered with Higgsfield (gpt_image_2_6), 1344 × 752. */
export const blogImages = {
  quellensteuer: img("/images/blog/quellensteuer.webp", 1344, 752),
  eigenmietwert: img("/images/blog/eigenmietwert.webp", 1344, 752),
  skiunfall: img("/images/blog/skiunfall.webp", 1344, 752),
  pensionskasseEinkauf: img("/images/blog/pensionskasse-einkauf.webp", 1344, 752),
  saeule3aJahresende: img("/images/blog/saeule-3a-jahresende.webp", 1344, 752),
  krankenkasse: img("/images/blog/krankenkasse.webp", 1344, 752),
  freizuegigkeit: img("/images/blog/freizuegigkeit.webp", 1344, 752),
  eigenheim: img("/images/blog/eigenheim.webp", 1344, 752),
  steuern: img("/images/blog/steuern.webp", 1344, 752),
  finanzberatung: img("/images/blog/finanzberatung.webp", 1344, 752),
};

export const serviceImages = {
  krankenkasse: img("/images/services/krankenkasse.jpg", 694, 500),
};

/** Default link-preview image (Open Graph), 1200 × 630. */
export const ogImage = { ...img("/images/og/finpath.png", 1200, 630), alt: "Finpath – Unabhängige Finanzberatung, 100 % digital" };

export const teamPhotos = {
  fynn: img("/images/team/fynn-portrait.jpg", 512, 512),
  noah: img("/images/team/noah-portrait.jpg", 512, 512),
  mevan: img("/images/team/mevan-portrait.jpg", 512, 512),
  ruth: img("/images/team/ruth.jpg", 256, 256),
  afraz: img("/images/team/afraz.jpg", 376, 414),
  daniel: img("/images/team/daniel.jpg", 256, 256),
  pavel: img("/images/team/pavel.jpg", 256, 256),
  marc: img("/images/team/marc.jpg", 256, 256),
};
