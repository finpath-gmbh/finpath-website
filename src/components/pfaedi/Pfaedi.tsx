/**
 * The Pfädi, Finpath's mascot, as 3D clay renders (made with Higgsfield from the brand originals).
 * Every combination of pose, mood, hat, prop and scarf used on the site has its own image in
 * public/images/pfaedi/ (see images.ts). An unknown combination falls back to the closest image.
 * Idle motion is pure CSS: renders on the server and needs no JavaScript. The Pfädi breathes, blinks,
 * looks around and waves: the same image is stacked a few times, each copy clipped to one part
 * (body, arm, eye, pupil; see rig.ts), so no extra files are loaded.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { PFAEDI_IMAGES } from "./images";
import { PFAEDI_RIG, type PfaediRig } from "./rig";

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
  /** Idle motion: breathing, blinking, looking around, waving. On by default. */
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

/** Box of the visible area: full width, 96 % of the 260 x 300 frame. */
const BOX_RATIO = 260 / (300 * 0.96);

/** Size of the image inside the box (like object-fit: contain), so the parts in rig.ts can use % of the image. */
function fit(width: number, height: number): CSSProperties {
  const ratio = width / height;
  return ratio > BOX_RATIO ? { width: "100%", height: `${(BOX_RATIO / ratio) * 100}%` } : { height: "100%", width: `${(ratio / BOX_RATIO) * 100}%` };
}

const ellipse = ([x, y, rx, ry]: number[], grow = 1) => `ellipse(${(rx * grow).toFixed(2)}% ${(ry * grow).toFixed(2)}% at ${x}% ${y}%)`;

/** Position of a coloured disc that covers the given ellipse. */
const disc = ([x, y, rx, ry]: number[], grow: number): CSSProperties => ({
  left: `${(x - rx * grow).toFixed(2)}%`,
  top: `${(y - ry * grow).toFixed(2)}%`,
  width: `${(rx * grow * 2).toFixed(2)}%`,
  height: `${(ry * grow * 2).toFixed(2)}%`,
});

/** The body without its moving arms: the full rectangle minus the arm shapes. */
function bodyClip(arms: PfaediRig["arms"]): string | undefined {
  if (!arms?.length) return undefined;
  const holes = arms.map(({ hole }) => `${hole}, ${hole.split(", ")[0]}, 0% 0%`);
  return `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${holes.join(", ")})`;
}

/** One figure, built from clipped copies of the same image. */
function Figure({ imageKey, animated }: { imageKey: string; animated: boolean }) {
  const [width, height] = PFAEDI_IMAGES[imageKey];
  const layer = (clipPath?: string) => (
    <Image src={`/images/pfaedi/${imageKey}.webp`} alt="" width={width} height={height} sizes="320px" className="absolute inset-0 h-full w-full max-w-none" style={{ clipPath }} />
  );
  const { eye, pupil, lid, white, arms } = (animated && PFAEDI_RIG[imageKey]) || {};
  return (
    <>
      {layer(bodyClip(arms))}
      {arms?.map((arm) => (
        <span
          key={arm.pivot}
          className="pfaedi-arm absolute inset-0 block"
          style={{ transformOrigin: arm.pivot, "--pf-swing": `${arm.swing}deg` } as CSSProperties}
        >
          {layer(`polygon(${arm.shape})`)}
        </span>
      ))}
      {eye && pupil && lid && white && (
        <>
          <span className="absolute block rounded-[50%]" style={{ ...disc(eye, 1.07), background: `linear-gradient(${lid[0]}, ${lid[1]})` }} />
          <span className="pfaedi-blink absolute inset-0 block" style={{ transformOrigin: `${eye[0]}% ${eye[1]}%` }}>
            {layer(ellipse(eye))}
            <span className="absolute block rounded-[50%]" style={{ ...disc(pupil, 1.2), background: `linear-gradient(to right, ${white[0]}, ${white[1]})` }} />
            <span className="pfaedi-look absolute inset-0 block" style={{ "--pf-look": `${(eye[2] * 0.5).toFixed(2)}%` } as CSSProperties}>
              {layer(ellipse(pupil, 1.02))}
            </span>
          </span>
        </>
      )}
    </>
  );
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
    "--pf-delay-face": `-${(seed % 89) / 10}s`,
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
          <span className={cn("absolute inset-0 block", bob && (pose === "peek" ? "pfaedi-breathe" : "pfaedi-bob"))}>
            <span className={cn("absolute bottom-[2%] left-0 flex h-[96%] w-full items-end justify-center", flip && "-scale-x-100")}>
              <span className="relative block shrink-0" style={fit(width, height)}>
                <Figure imageKey={key} animated={bob} />
              </span>
            </span>
          </span>
        </span>
      </span>
    </span>
  );
}
