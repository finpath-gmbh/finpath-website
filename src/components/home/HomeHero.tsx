import Image from "next/image";
import { ArrowRight, Check, Heart } from "lucide-react";
import { Pfaedi, type PfaediProps } from "@/components/pfaedi/Pfaedi";
import { PhotoFrame, type PfaediPlacement } from "@/components/ui/PhotoFrame";
import { SmartLink } from "@/components/ui/SmartLink";
import { systemImages } from "@/content/images";
import type { CallToAction, ImageAsset } from "@/content/types";

export interface HomeHeroContent {
  eyebrow: string;
  title: string;
  highlight: string;
  text: string;
  badges: string[];
  primary: CallToAction;
  /** Short line under the buttons, e.g. length and format of the first call. */
  primaryNote?: string;
  secondary: CallToAction;
  referral?: CallToAction;
  image: ImageAsset & { alt: string };
  card: { label: string; status: string };
  figure: { value: string; label: string };
}

/** Hero of the two home pages (/ and /berater). Animated with CSS so the heading is visible before JavaScript loads. */
export function HomeHero({
  content,
  photoPfaedi,
  figurePfaedi,
}: {
  content: HomeHeroContent;
  photoPfaedi: PfaediPlacement;
  figurePfaedi: PfaediProps;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="fp-hero-band fp-mesh opacity-95 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent_48%,black_78%)]" />
      <div className="container-fp relative grid items-center gap-14 lg:grid-cols-2 lg:gap-0">
        <div className="fp-enter rounded-3xl bg-brand-paper/80 p-1 backdrop-blur-sm lg:bg-transparent lg:p-0 lg:pr-14 lg:backdrop-blur-none">
          <p className="eyebrow mb-5">{content.eyebrow}</p>
          <h1 className="text-[2.6rem] leading-[1.04] font-bold tracking-[-0.03em] sm:text-6xl lg:text-[4.6rem]">
            {content.title}{" "}
            <span className="box-decoration-clone bg-linear-to-r from-brand-purple to-[#7b4aa6] bg-clip-text pb-[0.12em] text-transparent">{content.highlight}</span>
          </h1>
          <p className="lead mt-6 max-w-xl">{content.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SmartLink href={content.primary.href} className="btn-primary">
              {content.primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SmartLink>
            <SmartLink href={content.secondary.href} className="btn-secondary">
              {content.secondary.label}
            </SmartLink>
          </div>
          {content.primaryNote && <p className="mt-3 text-sm text-brand-ink/60">{content.primaryNote}</p>}
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {content.badges.map((badge) => (
              <li key={badge} className="flex items-center gap-2 text-sm font-medium text-brand-ink/70">
                <Check className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                {badge}
              </li>
            ))}
          </ul>
          {content.referral && (
            <SmartLink
              href={content.referral.href}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-purple underline-offset-4 hover:underline"
            >
              <Heart className="h-4 w-4 text-brand-gold" aria-hidden="true" />
              {content.referral.label}
            </SmartLink>
          )}
        </div>

        <div className="fp-enter fp-delay-1 relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="card-s relative p-2">
            <PhotoFrame
              image={content.image}
              alt={content.image.alt}
              pfaedi={photoPfaedi}
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 512px, 100vw"
              preload
              rounded="rounded-xl"
              className="h-[360px] sm:h-[460px]"
            />
          </div>
          <div className="card-s absolute -top-8 -right-2 z-20 hidden w-56 p-4 sm:block lg:-right-6">
            <p className="text-xs font-semibold text-brand-ink/50">{content.card.label}</p>
            <Image {...systemImages.finly} alt="" sizes="200px" className="mt-2 w-full" />
            <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-brand-purple">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> {content.card.status}
            </p>
          </div>
          <div className="card-s absolute right-4 -bottom-16 z-20 max-w-[230px] p-5 sm:right-10">
            <Pfaedi {...figurePfaedi} pose="sit" className="absolute -top-[4.6rem] right-3 h-24 w-auto drop-shadow-lg" title="Pfädi – das Finpath-Maskottchen" />
            <p className="text-3xl font-bold text-brand-purple">{content.figure.value}</p>
            <p className="text-sm text-brand-ink/65">{content.figure.label}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
