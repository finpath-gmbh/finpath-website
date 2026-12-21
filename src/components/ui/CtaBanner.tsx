import { ArrowRight } from "lucide-react";
import { PfaediTrio } from "@/components/pfaedi/PfaediTrio";
import type { CtaBannerContent } from "@/content/types";
import { Reveal } from "./Reveal";
import { SmartLink } from "./SmartLink";

export function CtaBanner({ title, text, primary, secondary }: CtaBannerContent) {
  return (
    <section className="container-fp py-20">
      <Reveal>
        <div className="fp-frame relative overflow-hidden rounded-[2rem] bg-brand-purple px-8 py-14 text-white sm:px-14">
          <div className="fp-mesh pointer-events-none absolute inset-0 opacity-40 mix-blend-screen" />
          <PfaediTrio className="pointer-events-none absolute right-4 -bottom-6 hidden h-52 md:flex lg:right-14 lg:h-60" />
          <div className="relative max-w-xl">
            <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
            <p className="mt-4 text-white/75">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SmartLink href={primary.href} className="btn-gold">
                {primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SmartLink>
              {secondary && (
                <SmartLink
                  href={secondary.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {secondary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SmartLink>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
