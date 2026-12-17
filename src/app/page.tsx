import Image from "next/image";
import Link from "next/link";
import { BlogTeaser } from "@/components/blog/BlogTeaser";
import { HomeHero } from "@/components/home/HomeHero";
import { MasterclassSection } from "@/components/home/MasterclassSection";
import { PartnerMarquee } from "@/components/home/PartnerMarquee";
import { PlansSection } from "@/components/home/PlansSection";
import { ReferralSection } from "@/components/home/ReferralSection";
import { SystemsSection } from "@/components/home/SystemsSection";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { Icon } from "@/components/ui/Icon";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Guides } from "@/components/ui/Guides";
import { StatsBar } from "@/components/ui/StatsBar";
import { homeCta, homeFeatures, homeFeaturesHead, homeHero, homeMeta, homePeople, homeStats, homeWhy } from "@/content/home";
import { pfaediArt } from "@/content/images";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(homeMeta, "/", { absoluteTitle: true });

export default function HomePage() {
  return (
    <>
      <div className="relative">
        <Guides />
        <HomeHero
          content={homeHero}
          photoPfaedi={{ place: "floor-left", size: "h-[40%]", look: { pose: "wave", mood: "happy", look: "right", scarf: "purple" } }}
          figurePfaedi={{ mood: "grin", hat: "gold", look: "left" }}
        />
        <section className="container-fp relative pb-20">
          <StatsBar stats={homeStats} />
        </section>
      </div>
      <section className="container-fp pb-20">
        <SectionHead {...homeFeaturesHead} mascot={<Image {...pfaediArt.stack} alt="" sizes="210px" className="h-40 w-auto" />} />
        <FeatureGrid items={homeFeatures} />
      </section>
      <PartnerMarquee />
      <MasterclassSection />
      <section className="fp-slant relative overflow-hidden bg-brand-purple text-white">
        <div className="fp-mesh pointer-events-none absolute inset-0 opacity-25 mix-blend-screen" />
        <div className="container-fp relative">
          <SectionHead {...homeWhy.head} light mascot={<Pfaedi pose="cheer" hat="gold" mood="grin" className="h-44 w-auto" />} />
          <div className="grid gap-5 md:grid-cols-3">
            {homeWhy.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <div className="h-full rounded-3xl bg-white/10 p-7">
                  <Icon name={item.icon} className="h-7 w-7 text-brand-gold" />
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <ul className="mt-12 flex flex-wrap gap-2">
            {services.slice(0, 10).map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="block rounded-full border border-white/20 px-4 py-2 text-sm text-white/85 transition hover:bg-white/10"
                >
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="block rounded-full bg-brand-gold px-4 py-2 text-sm font-semibold text-brand-ink">
                {homeWhy.allServicesLabel}
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <section className="container-fp py-24">
        <SectionHead {...homePeople.head} mascot={<Pfaedi pose="hello" hat="purple" mood="happy" className="h-40 w-auto" />} />
        <PhotoStrip photos={homePeople.photos} />
      </section>
      <PlansSection />
      <SystemsSection />
      <ReferralSection />
      <BlogTeaser />
      <CtaBanner {...homeCta} />
    </>
  );
}
