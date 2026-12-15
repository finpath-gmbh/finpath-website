import { MasterclassSection } from "@/components/home/MasterclassSection";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { IconPoints } from "@/components/ui/IconPoints";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { VideoBlock } from "@/components/ui/VideoBlock";
import { videos } from "@/content/company";
import { promiseCta, promiseHero, promiseMeta, promisePoints, promiseVideoTitle } from "@/content/customer-pages";
import { photos } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(promiseMeta, "/additional-advantages");

export default function PromisePage() {
  return (
    <>
      <PageHero {...promiseHero} mascot={<Pfaedi pose="hold" prop="shield" mood="grin" hat="purple" className="h-56 w-auto drop-shadow-xl" />} />
      <section className="container-fp grid items-center gap-10 pb-20 lg:grid-cols-2">
        <Reveal>
          <VideoBlock url={videos.kunden} poster={photos.stage} title={promiseVideoTitle} />
        </Reveal>
        <Reveal delay={0.1}>
          <IconPoints items={promisePoints} className="space-y-5" />
        </Reveal>
      </section>
      <MasterclassSection />
      <CtaBanner {...promiseCta} />
    </>
  );
}
