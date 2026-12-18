import { CircleCheck } from "lucide-react";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { TeamGrid } from "@/components/ui/TeamGrid";
import { VideoBlock } from "@/components/ui/VideoBlock";
import { advisorAboutCta, advisorAboutHero, advisorAboutMeta, advisorBenefits, advisorTeamSection, advisorVideoTitle } from "@/content/advisor";
import { videos } from "@/content/company";
import { photos } from "@/content/images";
import { experts, team } from "@/content/team";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(advisorAboutMeta, "/berater/ueber-uns");

export default function AdvisorAboutPage() {
  return (
    <>
      <PageHero {...advisorAboutHero} mascot={<Pfaedi pose="hips" hat="purple" mood="grin" className="h-56 w-auto drop-shadow-xl" />} />
      <section className="container-fp grid items-center gap-10 pb-20 lg:grid-cols-2">
        <Reveal>
          <VideoBlock url={videos.berater} poster={photos.team} title={advisorVideoTitle} />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-2xl font-semibold">{advisorBenefits.title}</h2>
          <ul className="mt-6 space-y-5">
            {advisorBenefits.items.map((benefit) => (
              <li key={benefit.title} className="flex gap-4">
                <CircleCheck className="mt-0.5 h-6 w-6 shrink-0 text-brand-gold" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-brand-ink/65">{benefit.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <section className="fp-lines bg-brand-mist py-20">
        <div className="container-fp">
          <SectionHead {...advisorTeamSection.head} center />
          <TeamGrid members={team} />
          <h3 className="mt-14 mb-6 text-center text-lg font-semibold">{advisorTeamSection.expertsTitle}</h3>
          <TeamGrid members={experts} small />
        </div>
      </section>
      <CtaBanner {...advisorAboutCta} />
    </>
  );
}
