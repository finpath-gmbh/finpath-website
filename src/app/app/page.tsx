import Image from "next/image";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { IconPoints } from "@/components/ui/IconPoints";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { portalCta, portalFeatures, portalHero, portalImageAlt, portalMeta, portalStatusNote } from "@/content/customer-pages";
import { systemImages } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(portalMeta, "/app");

export default function PortalPage() {
  return (
    <>
      <PageHero {...portalHero} mascot={<Pfaedi pose="selfie" prop="phone" mood="grin" scarf="purple" className="h-56 w-auto drop-shadow-xl" />} />
      <section className="container-fp grid items-center gap-12 pb-20 lg:grid-cols-2">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] p-10">
            <div className="fp-mesh absolute inset-0 opacity-50" />
            <Image {...systemImages.app} alt={portalImageAlt} sizes="272px" className="relative mx-auto max-h-[26rem] w-auto drop-shadow-2xl" />
          </div>
          <p className="mt-3 text-center text-xs text-brand-ink/55">Hinweis: {portalStatusNote}</p>
        </Reveal>
        <IconPoints items={portalFeatures} variant="solid" animate />
      </section>
      <CtaBanner {...portalCta} />
    </>
  );
}
