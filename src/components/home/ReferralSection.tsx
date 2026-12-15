import { ArrowRight } from "lucide-react";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { referralSection } from "@/content/home";

export function ReferralSection() {
  return (
    <section className="container-fp py-16">
      <Reveal>
        <div className="card-s relative grid items-center gap-8 overflow-hidden p-8 sm:p-12 md:grid-cols-[1fr_auto]">
          <div className="fp-mesh pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-30 [mask-image:linear-gradient(to_right,transparent,black)] md:block" />
          <div className="relative max-w-xl">
            <p className="eyebrow mb-3">{referralSection.eyebrow}</p>
            <h2 className="h-section">{referralSection.title}</h2>
            <p className="lead mt-4">{referralSection.text}</p>
            <SmartLink href={referralSection.cta.href} className="btn-primary mt-7">
              {referralSection.cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SmartLink>
          </div>
          <div className="relative hidden justify-self-center md:block">
            <Pfaedi pose="hold" prop="heart" mood="grin" scarf="purple" className="h-44 w-auto" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
