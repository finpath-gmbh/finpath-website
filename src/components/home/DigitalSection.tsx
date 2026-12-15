import Image from "next/image";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { IconPoints } from "@/components/ui/IconPoints";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { digitalSection } from "@/content/approach";
import { systemImages } from "@/content/images";

export function DigitalSection() {
  return (
    <section className="container-fp py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] p-10">
            <div className="fp-mesh absolute inset-0 opacity-60" />
            <div className="card-s relative mx-auto max-w-md p-3">
              <Image {...systemImages.finly} alt={digitalSection.imageAlt} sizes="448px" className="w-full" />
            </div>
            <Pfaedi pose="hold" prop="laptop" mood="happy" hat="purple" className="absolute bottom-[-0.5rem] left-2 h-32 w-auto drop-shadow-xl" />
          </div>
        </Reveal>
        <div>
          <SectionHead {...digitalSection.head} />
          <IconPoints items={digitalSection.points} variant="solid" animate className="-mt-4 space-y-6" />
        </div>
      </div>
    </section>
  );
}
