import { Check } from "lucide-react";
import { ChatCard } from "@/components/app/ChatCard";
import { PhoneContracts } from "@/components/app/PhoneContracts";
import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Icon } from "@/components/ui/Icon";
import { IconPoints } from "@/components/ui/IconPoints";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import {
  appChats, appChatsHead, appFeatures, appOverviewHead, appRoles, appRolesHead, appSampleNote, portalCta, portalHero, portalMeta, portalStatusNote,
} from "@/content/customer-pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(portalMeta, "/app");

export default function PortalPage() {
  return (
    <>
      <PageHero {...portalHero} mascot={<Pfaedi pose="selfie" prop="phone" mood="grin" scarf="purple" className="h-56 w-auto drop-shadow-xl" />}>
        <p className="text-sm font-semibold">{portalStatusNote}</p>
      </PageHero>
      <section className="container-fp grid items-center gap-12 pb-24 lg:grid-cols-2">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] px-5 py-10">
            <div className="fp-mesh absolute inset-0 opacity-50" />
            <div className="relative">
              <PhoneContracts />
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-brand-ink/65">{appSampleNote}</p>
        </Reveal>
        <div>
          <SectionHead {...appOverviewHead} />
          <IconPoints items={appFeatures} variant="solid" animate />
        </div>
      </section>
      <section className="container-fp pb-24">
        <SectionHead {...appChatsHead} />
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-5">
          {appChats.map((chat, i) => (
            <Reveal key={chat.title} delay={i * 0.06} className="flex flex-col">
              <h3 className="text-xl font-semibold">{chat.title}</h3>
              <p className="mt-1 mb-4 text-brand-ink/65 lg:min-h-12">{chat.text}</p>
              <div className="flex-1">
                <ChatCard chat={chat} />
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-brand-ink/65">{appSampleNote}</p>
      </section>
      <section className="fp-lines fp-lines-dark fp-slant relative overflow-hidden bg-brand-purple text-white">
        <div className="fp-mesh pointer-events-none absolute inset-0 opacity-25 mix-blend-screen" />
        <div className="container-fp relative">
          <SectionHead {...appRolesHead} light />
          <div className="grid gap-5 md:grid-cols-2">
            {appRoles.map((role) => (
              <div key={role.title} className="fp-block rounded-3xl bg-white/10 p-7">
                <Icon name={role.icon} className="h-7 w-7 text-brand-gold" />
                <h3 className="mt-4 text-lg font-semibold">{role.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-white/85">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner {...portalCta} />
    </>
  );
}
