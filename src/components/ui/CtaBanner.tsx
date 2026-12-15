import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { pfaediArt } from "@/content/images";
import type { CtaBannerContent } from "@/content/types";
import { Reveal } from "./Reveal";
import { SmartLink } from "./SmartLink";

export function CtaBanner({ title, text, primary, secondary }: CtaBannerContent) {
  return (
    <section className="container-fp py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-purple px-8 py-14 text-white sm:px-14">
          <div className="fp-mesh pointer-events-none absolute inset-0 opacity-40 mix-blend-screen" />
          <Image
            {...pfaediArt.trio}
            alt=""
            sizes="384px"
            className="pointer-events-none absolute right-4 -bottom-4 hidden w-72 drop-shadow-2xl md:block lg:right-14 lg:w-96"
          />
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
