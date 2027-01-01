import { Leaf, Lock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { systemsSection } from "@/content/approach";
import { SystemsShowcase } from "./SystemsShowcase";

const noteIcons = [Lock, Leaf];

/** «Unsere Systeme»: shows customers which technology we work with. */
export function SystemsSection() {
  return (
    <section id="systeme" className="fp-lines fp-lines-dark fp-slant relative scroll-mt-16 overflow-hidden bg-brand-ink text-white">
      <div className="pointer-events-none absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-brand-purple/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[24rem] w-[24rem] rounded-full bg-brand-gold/15 blur-3xl" />
      <div className="container-fp relative">
        <SectionHead {...systemsSection.head} light />
        <SystemsShowcase systems={systemsSection.systems} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {systemsSection.notes.map((note, i) => {
            const NoteIcon = noteIcons[i % noteIcons.length];
            return (
              <Reveal key={note.title} delay={i * 0.06}>
                <div className="flex gap-4 fp-block rounded-2xl bg-white/10 p-5">
                  <NoteIcon className="h-6 w-6 shrink-0 text-brand-gold" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">{note.title}</h3>
                    <p className="text-sm text-white/65">{note.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
