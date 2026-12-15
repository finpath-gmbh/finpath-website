import { SectionHead } from "@/components/ui/SectionHead";
import { masterclass } from "@/content/approach";
import { Masterclass } from "./Masterclass";

export function MasterclassSection() {
  return <Masterclass heading={<SectionHead {...masterclass.head} />} steps={masterclass.steps} cta={masterclass.cta} />;
}
