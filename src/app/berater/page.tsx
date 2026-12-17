import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HashtagCollage } from "@/components/advisor/HashtagCollage";
import { DigitalSection } from "@/components/home/DigitalSection";
import { HomeHero } from "@/components/home/HomeHero";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Guides } from "@/components/ui/Guides";
import { StatsBar } from "@/components/ui/StatsBar";
import {
  advisorFeatures,
  advisorFeaturesHead,
  advisorHero,
  advisorHomeMeta,
  advisorHomePhotos,
  advisorPaths,
  advisorPathsLinkLabel,
  advisorStats,
} from "@/content/advisor";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(advisorHomeMeta, "/berater");

export default function AdvisorHomePage() {
  return (
    <>
      <div className="relative">
        <Guides />
        <HomeHero
          content={advisorHero}
          photoPfaedi={{
            place: "floor-left",
            size: "h-[40%]",
            look: { pose: "point", prop: "laptop", mood: "grin", look: "left", flip: true, scarf: "gold" },
          }}
          figurePfaedi={{ mood: "happy", hat: "purple", look: "left" }}
        />
        <section className="container-fp relative pb-20">
          <StatsBar stats={advisorStats} />
        </section>
      </div>
      <section className="container-fp pb-24">
        <SectionHead {...advisorFeaturesHead} mascot={<Pfaedi pose="cheer" mood="grin" hat="gold" className="h-44 w-auto" />} />
        <FeatureGrid items={advisorFeatures} />
      </section>
      <section className="bg-white py-24">
        <div className="container-fp mb-10">
          <PhotoStrip photos={advisorHomePhotos} />
        </div>
        <ul className="container-fp grid gap-6 md:grid-cols-3">
          {advisorPaths.map((path, i) => (
            <li key={path.href}>
              <Reveal delay={i * 0.07} className="h-full">
                <article className="card-s card-s-hover group relative flex h-full flex-col p-8">
                  <Image
                    {...path.image}
                    alt=""
                    sizes="140px"
                    className="mb-4 h-24 w-auto self-start transition duration-500 group-hover:translate-x-2"
                  />
                  <span className="text-sm font-semibold text-brand-gold" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold">
                    <Link href={path.href} className="after:absolute after:inset-0">
                      {path.title}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-brand-ink/65">{path.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-purple" aria-hidden="true">
                    {advisorPathsLinkLabel} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <DigitalSection />
      <HashtagCollage />
    </>
  );
}
