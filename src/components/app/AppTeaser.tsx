import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SmartLink } from "@/components/ui/SmartLink";
import { appChats, appSampleNote, appTeaser, portalStatusNote } from "@/content/customer-pages";
import { ChatCard } from "./ChatCard";

/** Home page section that introduces the app and links to /app. */
export function AppTeaser() {
  return (
    <section className="container-fp grid items-center gap-10 pb-24 lg:grid-cols-2">
      <div>
        <SectionHead {...appTeaser.head} />
        <SmartLink href={appTeaser.cta.href} className="btn-primary -mt-4">
          {appTeaser.cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </SmartLink>
      </div>
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] p-6 sm:p-12">
          <div className="fp-mesh absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-sm">
            <ChatCard chat={appChats[0]} />
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-brand-ink/65">
          {appSampleNote} {portalStatusNote}
        </p>
      </Reveal>
    </section>
  );
}
