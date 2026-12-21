/**
 * The Pfädi, Finpath's mascot, as 3D clay renders (made with Higgsfield from the brand originals).
 * Every combination of pose, mood, hat, prop and scarf used on the site has its own image in
 * public/images/pfaedi/ (see images.ts). An unknown combination falls back to the closest image.
 * Idle motion is pure CSS: renders on the server and needs no JavaScript.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { PFAEDI_IMAGES } from "./images";

export type Pose = "hello" | "wave" | "point" | "cheer" | "think" | "hips" | "hold" | "sit" | "run" | "jump" | "peek" | "selfie";
export type Mood = "happy" | "surprised" | "neutral" | "worried" | "wink" | "grin";
export type Hat = "gold" | "purple" | "grey" | "white" | "grad";
export type Prop =
  | "none" | "laptop" | "phone" | "magnifier" | "shield" | "umbrella" | "coin" | "heart" | "doc" | "house" | "key"
  | "flag" | "piggy" | "plant" | "coffee" | "chart" | "balloon" | "megaphone" | "trophy" | "car";
type Look = "left" | "right" | "up" | "center";

export interface PfaediProps {
  pose?: Pose;
  mood?: Mood;
  hat?: Hat;
  prop?: Prop;
  /** Kept for compatibility; the renders always look at the viewer. */
  look?: Look;
  flip?: boolean;
  /** Gentle up-and-down motion. On by default. */
  bob?: boolean;
  /** Scout scarf in purple or gold. */
  scarf?: "purple" | "gold";
  /** Personal touch such as hair or a beard, e.g. "ponytail" or "beard" (see images.ts, keys after "--"). */
  trait?: string;
}

const KEYS = Object.keys(PFAEDI_IMAGES);

/** Exact image for the combination, or the closest one (pose counts most, then prop, hat, mood, scarf). */
function pickImage(pose: Pose, mood: Mood, hat: Hat, prop: Prop, scarf: string, trait?: string): string {
  const exact = `${pose}-${mood}-${hat}-${prop}-${scarf}`;
  if (trait && `${exact}--${trait}` in PFAEDI_IMAGES) return `${exact}--${trait}`;
  if (exact in PFAEDI_IMAGES) return exact;
  let best = KEYS[0];
  let bestScore = -1;
  for (const key of KEYS) {
    if (key.includes("--")) continue;
    const [p, m, h, pr, s] = key.split("-");
    const score = (p === pose ? 16 : 0) + (pr === prop ? 8 : 0) + (h === hat ? 4 : 0) + (m === mood ? 2 : 0) + (s === scarf ? 1 : 0);
    if (score > bestScore) {
      best = key;
      bestScore = score;
    }
  }
  return best;
}

/** Stable small number from the variant, so a group of Pfädis never bobs in lockstep. */
function seedOf(text: string): number {
  return [...text].reduce((sum, c) => sum + c.charCodeAt(0) * 7, 0);
}

export function Pfaedi({
  pose = "hello",
  mood = "happy",
  hat = "gold",
  prop = "none",
  flip = false,
  bob = true,
  scarf,
  trait,
  className = "",
  title,
}: PfaediProps & { className?: string; title?: string }) {
  const key = pickImage(pose, mood, hat, prop, scarf ?? "noscarf", trait);
  const [width, height] = PFAEDI_IMAGES[key];
  const seed = seedOf(key + (flip ? "f" : ""));
  const style = {
    aspectRatio: "260 / 300",
    "--pf-delay": `-${(seed % 32) / 10}s`,
  } as CSSProperties;
  return (
    <span
      className={`pfaedi inline-block align-bottom ${className}`}
      style={style}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <span className="relative block h-full w-full">
        {pose !== "peek" && (
          <span
            className={`absolute bottom-0 left-[18%] h-[5%] w-[64%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(31,26,36,0.28),transparent)] ${bob ? "pfaedi-shadow" : ""}`}
          />
        )}
        <span className="pfaedi-hop absolute inset-0 block" style={{ transformOrigin: "50% 100%" }}>
          <span className={`absolute inset-0 block ${bob ? "pfaedi-bob" : ""}`}>
            <Image
              src={`/images/pfaedi/${key}.webp`}
              alt=""
              width={width}
              height={height}
              sizes="320px"
              className={`absolute bottom-[2%] left-0 h-[96%] w-full object-contain object-bottom ${flip ? "-scale-x-100" : ""}`}
            />
          </span>
        </span>
      </span>
    </span>
  );
}
