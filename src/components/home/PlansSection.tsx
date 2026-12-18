import { SectionHead } from "@/components/ui/SectionHead";
import { links } from "@/content/company";
import { plans, plansSection } from "@/content/home";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { PlanPicker } from "./PlanPicker";

/** «Abos»: the anchor #abos is linked from the navigation. */
export function PlansSection() {
  return (
    <section id="abos" className="fp-lines fp-slant-top scroll-mt-24 bg-brand-mist pb-24">
      <div className="container-fp">
        <Pfaedi pose="hold" prop="piggy" mood="happy" hat="gold" className="mx-auto mb-6 h-28 w-auto sm:h-32" />
        <SectionHead {...plansSection.head} center />
        <PlanPicker plans={plans} bookingHref={links.booking} />
        <p className="mt-6 text-center text-xs text-brand-ink/50">{plansSection.note}</p>
      </div>
    </section>
  );
}
