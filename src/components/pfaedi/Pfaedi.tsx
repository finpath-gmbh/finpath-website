/**
 * The Pfädi, Finpath's mascot, drawn as SVG in the style of the marketing originals
 * (dark round body, one eye, golden cap). Combine pose, mood, hat and prop for variants.
 * Shaded like the 3D clay renders from our videos: soft light from the top left, rim light,
 * glossy eye and a contact shadow on the ground.
 * Pure SVG with CSS animation: renders on the server and needs no JavaScript.
 */
import { useId, type CSSProperties } from "react";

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
  look?: Look;
  flip?: boolean;
  /** Gentle up-and-down motion. On by default. */
  bob?: boolean;
  /** Scout scarf in purple or gold. */
  scarf?: "purple" | "gold";
}

const INK = "#2e2b3f";
/** Light, mid and shadow tone of each cap for the clay look. */
const HAT_TONES: Record<Exclude<Hat, "grad">, [string, string, string]> = {
  gold: ["#ffe08a", "#f6b93b", "#c97f12"],
  purple: ["#a77ad6", "#6b36a0", "#3d1c58"],
  grey: ["#d6d6d6", "#9a9a9a", "#666"],
  white: ["#ffffff", "#f1eef4", "#cfc8d6"],
};

const LEFT_ARM: Record<Pose, string> = {
  hello: "M42 140 Q22 150 12 140", wave: "M40 150 Q26 170 20 182", point: "M40 140 L2 132",
  cheer: "M44 110 Q26 80 24 58", think: "M44 152 Q24 170 20 186", hips: "M38 130 Q14 150 36 170", hold: "M42 150 Q60 175 80 178",
  sit: "M40 150 Q22 170 26 190", run: "M42 140 Q20 120 10 128", jump: "M44 110 Q20 92 10 70", peek: "M50 96 Q46 76 52 64", selfie: "M42 150 Q26 168 24 186",
};
const RIGHT_ARM: Record<Pose, string> = {
  hello: "M158 140 Q178 150 188 140", wave: "M156 112 Q176 86 180 60", point: "M160 150 Q176 168 180 182",
  cheer: "M156 110 Q174 80 176 58", think: "M156 150 Q150 176 128 170", hips: "M162 130 Q186 150 164 170", hold: "M160 145 Q176 165 172 180",
  sit: "M160 150 Q178 170 174 190", run: "M158 150 Q180 170 194 162", jump: "M156 110 Q180 92 190 70", peek: "M150 96 Q154 76 148 64", selfie: "M156 116 Q186 96 188 62",
};

const stroke = { stroke: INK, strokeWidth: 17, strokeLinecap: "round" as const, fill: "none" };

/** End point of an arm path, where the mitten hand sits. */
function endOf(d: string): [number, number] {
  const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  return [n[n.length - 2], n[n.length - 1]];
}

function Limb({ d, id }: { d: string; id: string }) {
  const [x, y] = endOf(d);
  return (
    <g>
      <path d={d} {...stroke} />
      <path d={d} stroke="#fff" strokeOpacity={0.09} strokeWidth={6} strokeLinecap="round" fill="none" transform="translate(-2 -3)" />
      <circle cx={x} cy={y} r={11} fill={`url(#${id}-limb)`} />
    </g>
  );
}

function Arms({ pose, animate, id }: { pose: Pose; animate: boolean; id: string }) {
  return (
    <g>
      <Limb d={LEFT_ARM[pose]} id={id} />
      <g className={animate && pose === "wave" ? "pfaedi-wave" : undefined} style={{ transformOrigin: "156px 112px" }}>
        <Limb d={RIGHT_ARM[pose]} id={id} />
      </g>
      {pose === "peek" && (
        <>
          <ellipse cx={52} cy={62} rx={12} ry={8} fill={INK} />
          <ellipse cx={148} cy={62} rx={12} ry={8} fill={INK} />
        </>
      )}
      {pose === "hello" && (
        <>
          <path d="M12 140 L8 126" {...stroke} strokeWidth={9} />
          <path d="M188 140 L192 126" {...stroke} strokeWidth={9} />
        </>
      )}
    </g>
  );
}

function Legs({ pose, id }: { pose: Pose; id: string }) {
  const foot = `url(#${id}-limb)`;
  const leg = { stroke: INK, strokeWidth: 18, strokeLinecap: "round" as const, fill: "none" };
  if (pose === "peek") return null;
  if (pose === "sit") {
    return (
      <g>
        <path d="M80 188 Q80 222 92 236" {...leg} />
        <path d="M118 188 Q118 222 130 236" {...leg} />
        <ellipse cx={100} cy={240} rx={16} ry={8} fill={foot} />
        <ellipse cx={138} cy={240} rx={16} ry={8} fill={foot} />
      </g>
    );
  }
  if (pose === "run") {
    return (
      <g>
        <path d="M84 186 L60 222" {...leg} />
        <path d="M116 186 L140 214" {...leg} />
        <ellipse cx={50} cy={226} rx={20} ry={8} fill={foot} transform="rotate(-20 50 226)" />
        <ellipse cx={154} cy={214} rx={20} ry={8} fill={foot} transform="rotate(25 154 214)" />
      </g>
    );
  }
  if (pose === "jump") {
    return (
      <g>
        <path d="M84 188 Q70 206 80 216" {...leg} />
        <path d="M118 188 Q132 206 122 216" {...leg} />
        <ellipse cx={74} cy={220} rx={18} ry={8} fill={foot} />
        <ellipse cx={128} cy={220} rx={18} ry={8} fill={foot} />
      </g>
    );
  }
  return (
    <g>
      <rect x={74} y={186} width={18} height={42} rx={9} fill={INK} />
      <rect x={110} y={186} width={18} height={42} rx={9} fill={INK} />
      <ellipse cx={80} cy={230} rx={22} ry={9} fill={foot} />
      <ellipse cx={124} cy={230} rx={22} ry={9} fill={foot} />
    </g>
  );
}

function Scarf({ color }: { color: "purple" | "gold" }) {
  const fill = color === "purple" ? "#542778" : "#f2c359";
  const knot = color === "purple" ? "#f2c359" : "#542778";
  return (
    <g>
      <path d="M50 168 Q100 196 150 168 L146 182 Q100 208 54 182 Z" fill={fill} />
      <path d="M92 186 L84 222 L102 212 L112 224 L108 188 Z" fill={fill} />
      <circle cx={100} cy={190} r={7} fill={knot} />
    </g>
  );
}

const PUPIL_OFFSET: Record<Look, [number, number]> = { left: [-8, 1], right: [8, 1], up: [3, -8], center: [2, 0] };

function Face({ mood, look, id }: { mood: Mood; look: Look; id: string }) {
  const [dx, dy] = PUPIL_OFFSET[look];
  return (
    <g>
      {mood === "wink" ? (
        <path d="M100 122 Q118 110 136 122" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" />
      ) : (
        <g className="pfaedi-blink" style={{ transformOrigin: "118px 120px" }}>
          <circle cx={118} cy={122} r={25} fill="#1a1824" opacity={0.35} />
          <circle cx={118} cy={120} r={24} fill={`url(#${id}-eye)`} />
          <circle cx={118 + dx} cy={120 + dy} r={10} fill="#25222f" />
          <circle cx={114 + dx} cy={116 + dy} r={3.4} fill="#fff" />
          <ellipse cx={109} cy={109} rx={7} ry={4} fill="#fff" opacity={0.85} transform="rotate(-30 109 109)" />
        </g>
      )}
      {mood === "happy" && <path d="M96 150 h40 q0 22 -20 22 q-20 0 -20 -22z" fill="#fff" />}
      {mood === "grin" && <path d="M92 148 h50 q-4 28 -25 28 q-21 0 -25 -28z" fill="#fff" />}
      {mood === "surprised" && <ellipse cx={116} cy={160} rx={12} ry={14} fill="#fff" />}
      {mood === "neutral" && <rect x={98} y={154} width={38} height={7} rx={3.5} fill="#fff" />}
      {mood === "worried" && <path d="M98 162 Q117 148 136 162" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" />}
    </g>
  );
}

function HatShape({ hat, id }: { hat: Hat; id: string }) {
  if (hat === "grad") {
    return (
      <g>
        <path d="M100 40 L160 62 L100 84 L40 62 Z" fill="#542778" />
        <path d="M70 72 v18 q30 14 60 0 v-18 l-30 11z" fill="#3d1c58" />
        <path d="M150 66 v26" stroke="#f2c359" strokeWidth={4} />
        <circle cx={150} cy={95} r={5} fill="#f2c359" />
      </g>
    );
  }
  return (
    <path
      transform="translate(-6 -12)"
      d="M58 86 C40 60 52 22 96 18 C140 14 164 36 156 70 C150 88 132 92 104 92 C84 92 66 96 58 86 Z"
      fill={`url(#${id}-hat)`}
      stroke={hat === "white" ? "#e6e1ea" : "none"}
      strokeWidth={2}
    />
  );
}

function PropShape({ prop, pose }: { prop: Prop; pose: Pose }) {
  // Held up in the right hand for raised-arm poses, otherwise in front of the body.
  const up = pose === "wave" || pose === "cheer" || pose === "jump" || pose === "selfie";
  const hx = up ? 180 : pose === "point" ? 182 : 172;
  const hy = up ? 52 : 186;
  switch (prop) {
    case "laptop":
      return (
        <g transform="translate(58 150)">
          <rect x={0} y={0} width={84} height={52} rx={6} fill="#d9d4e0" />
          <rect x={5} y={5} width={74} height={42} rx={3} fill="#542778" />
          <rect x={12} y={14} width={30} height={5} rx={2} fill="#f2c359" />
          <rect x={12} y={24} width={50} height={4} rx={2} fill="#fff" opacity={0.6} />
          <rect x={12} y={32} width={40} height={4} rx={2} fill="#fff" opacity={0.4} />
          <rect x={-8} y={52} width={100} height={8} rx={4} fill="#bdb6c7" />
        </g>
      );
    case "phone":
      return (
        <g transform={`translate(${hx - 13} ${hy - 30}) rotate(${up ? 12 : 0})`}>
          <rect width={26} height={46} rx={5} fill="#1f1a24" />
          <rect x={3} y={5} width={20} height={34} rx={2} fill="#f2c359" />
          <circle cx={13} cy={42} r={2} fill="#fff" />
        </g>
      );
    case "magnifier":
      return (
        <g transform={`translate(${hx} ${hy}) scale(1.3)`}>
          <path d="M0 0 L-16 18" stroke="#1f1a24" strokeWidth={8} strokeLinecap="round" />
          <circle cx={12} cy={-14} r={18} fill="#fff" fillOpacity={0.5} stroke="#f2c359" strokeWidth={6} />
        </g>
      );
    case "shield":
      return (
        <g transform={`translate(${hx - 30} ${hy - 44}) scale(1.25)`}>
          <path d="M24 0 L48 8 V28 C48 46 36 56 24 62 C12 56 0 46 0 28 V8 Z" fill="#542778" />
          <path d="M13 30 l8 8 l15 -16" stroke="#f2c359" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "umbrella":
      return (
        <g transform={`translate(${hx} ${hy})`}>
          <path d="M0 10 V-70" stroke="#1f1a24" strokeWidth={5} />
          <path d="M-56 -66 Q0 -122 56 -66 Q42 -76 28 -66 Q14 -78 0 -66 Q-14 -78 -28 -66 Q-42 -76 -56 -66Z" fill="#542778" />
          <path d="M-28 -66 Q0 -112 28 -66" fill="#f2c359" opacity={0.9} />
        </g>
      );
    case "coin":
      return (
        <g transform={`translate(${hx + 6} ${hy - 12}) scale(1.3)`}>
          <circle r={22} fill="#f2c359" stroke="#c99a2e" strokeWidth={4} />
          <text x={0} y={6} textAnchor="middle" fontSize={15} fontWeight={700} fill="#542778" fontFamily="var(--font-poppins), sans-serif">
            CHF
          </text>
        </g>
      );
    case "heart":
      return (
        <g transform={`translate(${hx + 6} ${hy - 16}) scale(1.4)`}>
          <path d="M0 14 C-28 -6 -18 -30 0 -16 C18 -30 28 -6 0 14Z" fill="#f2c359" />
        </g>
      );
    case "doc":
      return (
        <g transform={`translate(${hx - 20} ${hy - 40}) rotate(-6)`}>
          <rect width={40} height={52} rx={4} fill="#fff" stroke="#e6e1ea" strokeWidth={2} />
          <rect x={7} y={9} width={26} height={4} rx={2} fill="#542778" />
          <rect x={7} y={18} width={22} height={3} rx={1.5} fill="#bdb6c7" />
          <rect x={7} y={25} width={24} height={3} rx={1.5} fill="#bdb6c7" />
          <path d="M8 40 q6 -8 10 0 t12 -2" stroke="#f2c359" strokeWidth={3} fill="none" />
        </g>
      );
    case "house":
      return (
        <g transform={`translate(${hx - 32} ${hy - 62}) scale(1.25)`}>
          <path d="M26 0 L52 22 V52 H0 V22 Z" fill="#542778" />
          <rect x={19} y={30} width={14} height={22} rx={2} fill="#f2c359" />
        </g>
      );
    case "key":
      return (
        <g transform={`translate(${hx} ${hy - 10}) rotate(-30)`}>
          <circle r={12} fill="none" stroke="#f2c359" strokeWidth={6} />
          <path d="M12 0 H40 M30 0 V9 M37 0 V7" stroke="#f2c359" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case "flag":
      return (
        <g transform={`translate(${hx} ${hy})`}>
          <path d="M0 14 V-80" stroke="#1f1a24" strokeWidth={5} strokeLinecap="round" />
          <rect x={0} y={-80} width={46} height={40} fill="#d52b1e" />
          <path d="M23 -70 v20 M13 -60 h20" stroke="#fff" strokeWidth={7} />
        </g>
      );
    case "piggy":
      return (
        <g transform={`translate(${hx - 4} ${hy - 22})`}>
          <ellipse rx={28} ry={21} fill="#f3a6c0" />
          <circle cx={24} cy={-2} r={9} fill="#ee8fb0" />
          <circle cx={12} cy={-8} r={3} fill="#1f1a24" />
          <path d="M-8 -20 l6 -10 l6 10" fill="#ee8fb0" />
          <rect x={-8} y={-22} width={16} height={4} rx={2} fill="#1f1a24" />
          <rect x={-18} y={16} width={8} height={10} rx={3} fill="#ee8fb0" />
          <rect x={8} y={16} width={8} height={10} rx={3} fill="#ee8fb0" />
          <circle cx={0} cy={-34} r={7} fill="#f2c359" />
        </g>
      );
    case "plant":
      return (
        <g transform={`translate(${hx} ${hy - 6})`}>
          <path d="M-16 0 h32 l-5 24 h-22 z" fill="#f2c359" />
          <path d="M0 0 C0 -22 -20 -26 -24 -40 C-6 -38 2 -24 0 0 M0 0 C2 -26 18 -34 26 -50 C30 -30 12 -16 0 0" fill="#3f9b6b" />
        </g>
      );
    case "coffee":
      return (
        <g transform={`translate(${hx - 12} ${hy - 30})`}>
          <path d="M0 0 h26 l-3 30 h-20 z" fill="#fff" stroke="#e6e1ea" strokeWidth={2} />
          <rect x={-1} y={8} width={28} height={9} fill="#542778" />
          <path d="M8 -6 q4 -6 0 -12 M16 -6 q4 -6 0 -12" stroke="#bdb6c7" strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      );
    case "chart":
      return (
        <g transform={`translate(${hx - 30} ${hy - 50})`}>
          <rect width={60} height={48} rx={6} fill="#fff" stroke="#e6e1ea" strokeWidth={2} />
          <rect x={9} y={28} width={9} height={12} rx={2} fill="#bdb6c7" />
          <rect x={25} y={20} width={9} height={20} rx={2} fill="#8a55b5" />
          <rect x={41} y={10} width={9} height={30} rx={2} fill="#f2c359" />
        </g>
      );
    case "balloon":
      return (
        <g transform={`translate(${hx} ${hy})`}>
          <path d="M0 0 Q-8 -40 4 -70" stroke="#1f1a24" strokeWidth={2} fill="none" />
          <ellipse cx={6} cy={-96} rx={24} ry={29} fill="#f2c359" />
          <path d="M2 -68 l4 -6 l4 6z" fill="#c99a2e" />
          <ellipse cx={-2} cy={-106} rx={6} ry={9} fill="#fff" opacity={0.5} />
        </g>
      );
    case "megaphone":
      return (
        <g transform={`translate(${hx - 6} ${hy - 20}) rotate(-20)`}>
          <path d="M0 -8 L40 -24 V24 L0 8 Z" fill="#f2c359" />
          <rect x={-10} y={-9} width={12} height={18} rx={3} fill="#542778" />
          <path d="M48 -16 q8 16 0 32" stroke="#f2c359" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      );
    case "trophy":
      return (
        <g transform={`translate(${hx} ${hy - 30})`}>
          <path d="M-20 -24 h40 v10 q0 24 -20 28 q-20 -4 -20 -28 z" fill="#f2c359" />
          <path d="M-20 -18 q-14 0 -10 14 q4 8 12 6 M20 -18 q14 0 10 14 q-4 8 -12 6" stroke="#f2c359" strokeWidth={4} fill="none" />
          <rect x={-4} y={4} width={8} height={10} fill="#c99a2e" />
          <rect x={-14} y={14} width={28} height={8} rx={2} fill="#542778" />
        </g>
      );
    case "car":
      return (
        <g transform={`translate(${hx - 36} ${hy - 30})`}>
          <path d="M6 20 Q10 4 26 2 H48 Q60 4 66 20 Z" fill="#8a55b5" />
          <rect x={0} y={18} width={72} height={18} rx={8} fill="#542778" />
          <circle cx={16} cy={38} r={8} fill="#1f1a24" />
          <circle cx={56} cy={38} r={8} fill="#1f1a24" />
          <rect x={30} y={8} width={14} height={10} rx={2} fill="#dff" opacity={0.7} />
        </g>
      );
    default:
      return null;
  }
}

export function Pfaedi({
  pose = "hello",
  mood = "happy",
  hat = "gold",
  prop = "none",
  look = "center",
  flip = false,
  bob = true,
  scarf,
  className = "",
  title,
}: PfaediProps & { className?: string; title?: string }) {
  const propBehind = prop === "umbrella";
  const id = "pf" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const tones = HAT_TONES[hat === "grad" ? "purple" : hat];
  // Each Pfädi starts its idle loop at a different moment, so a group never moves in lockstep.
  const seed = [...id].reduce((sum, c) => sum + c.charCodeAt(0) * 7, 0);
  const timing = { "--pf-delay": `-${(seed % 32) / 10}s`, "--pf-blink": `-${(seed % 53) / 10}s` } as CSSProperties;
  return (
    <svg
      viewBox="-30 -60 260 300"
      overflow="visible"
      className={`pfaedi ${className}`}
      style={timing}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stopColor="#5b5675" />
          <stop offset="0.45" stopColor="#34304a" />
          <stop offset="0.85" stopColor="#211e2f" />
          <stop offset="1" stopColor="#2d2940" />
        </radialGradient>
        <radialGradient id={`${id}-rim`} cx="0.75" cy="0.8" r="0.6">
          <stop offset="0.6" stopColor="#8a7fb0" stopOpacity="0" />
          <stop offset="1" stopColor="#a99bd6" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id={`${id}-limb`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#4d4866" />
          <stop offset="1" stopColor="#24212f" />
        </radialGradient>
        <radialGradient id={`${id}-eye`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.75" stopColor="#f2f0f6" />
          <stop offset="1" stopColor="#c9c4d6" />
        </radialGradient>
        <radialGradient id={`${id}-hat`} cx="0.32" cy="0.22" r="0.9">
          <stop offset="0" stopColor={tones[0]} />
          <stop offset="0.5" stopColor={tones[1]} />
          <stop offset="1" stopColor={tones[2]} />
        </radialGradient>
        <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {pose !== "peek" && <ellipse cx={100} cy={pose === "sit" ? 246 : pose === "jump" ? 238 : 236} rx={62} ry={9} fill="#1f1a24" opacity={0.22} filter={`url(#${id}-soft)`} className={bob ? "pfaedi-shadow" : undefined} style={{ transformOrigin: "100px 236px" }} />}
      <g transform={flip ? "translate(200 0) scale(-1 1)" : undefined}>
        <g className="pfaedi-hop" style={{ transformOrigin: "100px 236px" }}>
        <g className={bob ? "pfaedi-bob" : undefined}>
          {propBehind && <PropShape prop={prop} pose={pose} />}
          <Legs pose={pose} id={id} />
          <Arms pose={pose} animate={bob} id={id} />
          <circle cx={100} cy={130} r={68} fill={`url(#${id}-body)`} />
          <circle cx={100} cy={130} r={68} fill={`url(#${id}-rim)`} />
          <ellipse cx={74} cy={92} rx={20} ry={12} fill="#fff" opacity={0.08} transform="rotate(-35 74 92)" />
          {hat !== "grad" && <ellipse cx={100} cy={86} rx={52} ry={10} fill="#12101a" opacity={0.35} filter={`url(#${id}-soft)`} />}
          <HatShape hat={hat} id={id} />
          {hat !== "grad" && <ellipse cx={80} cy={34} rx={22} ry={9} fill="#fff" opacity={0.28} transform="rotate(-14 80 34)" />}
          <Face mood={mood} look={look} id={id} />
          {scarf && pose !== "peek" && <Scarf color={scarf} />}
          {!propBehind && <PropShape prop={prop} pose={pose} />}
        </g>
        </g>
      </g>
    </svg>
  );
}
