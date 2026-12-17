import { Pfaedi } from "./Pfaedi";

/** Three Pfädis in a row (gold, purple, grey cap): the team. Replaces the old flat "trio" picture. */
export function PfaediTrio({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-end ${className}`} aria-hidden="true">
      <Pfaedi pose="wave" mood="grin" hat="gold" look="right" scarf="purple" className="relative z-10 h-full w-auto" />
      <Pfaedi pose="cheer" mood="happy" hat="purple" className="relative z-20 -ml-[18%] h-[88%] w-auto" />
      <Pfaedi pose="hello" mood="wink" hat="grey" look="left" flip className="relative z-10 -ml-[18%] h-[80%] w-auto" />
    </div>
  );
}
