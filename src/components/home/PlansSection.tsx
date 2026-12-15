import Image from "next/image";
import { SectionHead } from "@/components/ui/SectionHead";
import { links } from "@/content/company";
import { plans, plansSection } from "@/content/home";
import { pfaediArt } from "@/content/images";
import { PlanPicker } from "./PlanPicker";

/** «Abos»: the anchor #abos is linked from the navigation. */
export function PlansSection() {
  return (
    <section id="abos" className="scroll-mt-24 bg-white py-24">
      <div className="container-fp">
        <Image {...pfaediArt.calculator} alt="" sizes="200px" className="mx-auto mb-6 h-24 w-auto sm:h-28" />
        <SectionHead {...plansSection.head} center />
        <PlanPicker plans={plans} bookingHref={links.booking} />
        <p className="mt-6 text-center text-xs text-brand-ink/50">{plansSection.note}</p>
      </div>
    </section>
  );
}
