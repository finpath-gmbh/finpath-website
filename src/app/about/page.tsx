import Image from "next/image";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { IconPoints } from "@/components/ui/IconPoints";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { TeamGrid } from "@/components/ui/TeamGrid";
import { VideoBlock } from "@/components/ui/VideoBlock";
import { aboutCta, aboutHero, aboutMeta, aboutPhotos, aboutVideoTitle, mission, partnersSectionHead, pfaediSection, teamSection } from "@/content/about";
import { partners } from "@/content/approach";
import { videos } from "@/content/company";
import { pfaediArt, photos } from "@/content/images";
import { experts, team } from "@/content/team";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(aboutMeta, "/about");

export default function AboutPage() {
  return (
    <>
      <PageHero {...aboutHero} mascot={<Image {...pfaediArt.trio} alt="" sizes="260px" preload className="h-48 w-auto drop-shadow-xl" />} />
      <section className="container-fp grid items-center gap-10 pb-20 lg:grid-cols-2">
        <Reveal>
          <VideoBlock url={videos.kunden} poster={photos.stage} title={aboutVideoTitle} />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-2xl font-semibold">{mission.title}</h2>
          <p className="lead mt-4">{mission.text}</p>
          <IconPoints items={mission.points} className="mt-8 space-y-4" />
        </Reveal>
      </section>
      <section className="container-fp pb-20">
        <PhotoStrip photos={aboutPhotos} />
      </section>
      <section className="bg-white py-20">
        <div className="container-fp">
          <SectionHead {...teamSection.head} center />
          <TeamGrid members={team} />
          <h3 className="mt-14 mb-6 text-center text-lg font-semibold">{teamSection.expertsTitle}</h3>
          <TeamGrid members={experts} small />
        </div>
      </section>
      <section className="fp-slant relative overflow-hidden bg-brand-paper">
        <div className="fp-mesh pointer-events-none absolute inset-0 opacity-20" />
        <div className="container-fp relative">
          <SectionHead {...pfaediSection.head} center />
          <ul className="mb-10 grid gap-5 sm:grid-cols-3">
            {pfaediSection.scenes.map((scene, i) => (
              <li key={scene.caption}>
                <Reveal delay={i * 0.06}>
                  <figure className="card-s relative overflow-hidden rounded-3xl">
                    <Image {...scene.image} alt={scene.alt} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/5] w-full object-cover" />
                    <figcaption className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-purple">{scene.caption}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {pfaediSection.crew.map((member, i) => (
              <li key={member.title}>
                <Reveal delay={(i % 4) * 0.05} className="h-full">
                  <div className="card-s card-s-hover flex h-full flex-col items-center p-5 text-center">
                    <Pfaedi {...member.look} className="h-36 w-auto" />
                    <h3 className="mt-2 font-semibold">{member.title}</h3>
                    <p className="text-xs text-brand-ink/60">{member.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container-fp py-20" id="partner">
        <SectionHead {...partnersSectionHead} center />
        <ul className="flex flex-wrap justify-center gap-3">
          {partners.map((partner) => (
            <li key={partner} className="rounded-full border border-brand-purple/10 bg-white px-4 py-2 text-sm font-medium text-brand-ink/70">
              {partner}
            </li>
          ))}
        </ul>
      </section>
      <CtaBanner {...aboutCta} />
    </>
  );
}
