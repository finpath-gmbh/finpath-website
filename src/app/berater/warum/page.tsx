import Image from "next/image";
import { Check, X } from "lucide-react";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { advisorFeatures, advisorWhyCta, advisorWhyHero, advisorWhyMeta, comparison } from "@/content/advisor";
import { pfaediArt } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(advisorWhyMeta, "/berater/warum");

export default function AdvisorWhyPage() {
  return (
    <>
      <PageHero {...advisorWhyHero} mascot={<Image {...pfaediArt.shrug} alt="" sizes="210px" preload className="h-52 w-auto drop-shadow-xl" />} />
      <section className="container-fp pb-20">
        <FeatureGrid items={advisorFeatures} />
      </section>
      <section className="container-fp pb-20">
        <SectionHead {...comparison.head} />
        <Reveal>
          <div className="overflow-x-auto rounded-3xl border border-brand-purple/10 bg-white">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-brand-purple text-xs font-semibold tracking-wider text-white uppercase">
                <tr>
                  <td className="px-6 py-4" />
                  <th scope="col" className="px-3 py-4 font-semibold">
                    {comparison.columns.them}
                  </th>
                  <th scope="col" className="px-3 py-4 pr-6 font-semibold">
                    {comparison.columns.us}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row, i) => (
                  <tr key={row.label} className={i % 2 ? "bg-brand-purple-soft/40" : undefined}>
                    <th scope="row" className="w-[25%] px-6 py-4 align-top font-semibold">
                      {row.label}
                    </th>
                    <td className="w-[35%] px-3 py-4 align-top text-brand-ink/60">
                      <span className="flex gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink/30" aria-hidden="true" />
                        {row.them}
                      </span>
                    </td>
                    <td className="px-3 py-4 pr-6 align-top font-medium">
                      <span className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                        {row.us}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>
      <CtaBanner {...advisorWhyCta} />
    </>
  );
}
