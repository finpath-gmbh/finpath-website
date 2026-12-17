import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { partners } from "@/content/approach";
import { partnerCta, partnerFeatures, partnerHero, partnerListHead, partnerMeta } from "@/content/customer-pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(partnerMeta, "/partner");

export default function PartnerPage() {
  return (
    <>
      <PageHero {...partnerHero} mascot={<Pfaedi pose="wave" prop="flag" mood="grin" scarf="gold" className="h-56 w-auto drop-shadow-xl" />} />
      <section className="container-fp pb-20">
        <FeatureGrid items={partnerFeatures} columns={3} />
      </section>
      <section className="fp-lines bg-brand-mist py-20">
        <div className="container-fp">
          <SectionHead {...partnerListHead} center />
          <ul className="flex flex-wrap justify-center gap-3">
            {partners.map((partner) => (
              <li key={partner} className="card-s px-4 py-2 text-sm font-medium text-brand-ink/75">
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner {...partnerCta} />
    </>
  );
}
